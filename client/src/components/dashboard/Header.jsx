// Header.jsx
import LocalizedText from "../common/LocalizedText";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";
import Avatar from "../common/Avatar";
import {
  Bell,
  User,
  Settings,
  LogOut,
  Search,
  Menu,
  Calendar,
  MessageCircle,
  FileText,
  ClipboardList,
  BellRing,
  Info,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useSocket } from "../../context/SocketContext";
import { useLanguage } from "../../context/LanguageContext";
import {
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../../services/notification.service";

// Notifications are loaded from the Flora notification API.
const headerService = {
  getNotifications: () => getNotifications({ limit: 50 }),
  markNotificationAsRead,
  markAllNotificationsAsRead,
};

// Map notification types -> { icon component, accent color }
// Keeps the dropdown consistent with the rest of the Flora design system.
function getNotificationMeta(type) {
  switch (type) {
    case "reminder":
      return { Icon: BellRing, color: "#F33B7D" };
    case "appointment":
      return { Icon: Calendar, color: "#F59E0B" };
    case "message":
      return { Icon: MessageCircle, color: "#3B82F6" };
    case "report":
      return { Icon: FileText, color: "#A855F7" };
    case "assessment":
      return { Icon: ClipboardList, color: "#22C55E" };
    default:
      return { Icon: Info, color: "#8F8C8C" };
  }
}

// Notification Item Component
function NotificationItem({ notification, onRead, onClose }) {
  const { Icon, color } = getNotificationMeta(notification.type);
  const navigate = useNavigate();
  const isUnread = !notification.read;

  const handleClick = () => {
    // Mark as read if it's unread
    if (isUnread) {
      onRead(notification._id);
    }

    // Navigate to the linked page (fallback to notifications page)
    const target = notification.link || "/notifications";
    navigate(target);

    // Close the dropdown
    onClose?.();
  };

  return (
    <button
      type="button"
      className={`w-full text-left rounded-xl px-3 py-2 transition-colors hover:bg-[#FEF4F4] ${
        isUnread ? "bg-[#FEF4F4]" : ""
      }`}
      onClick={handleClick}
    >
      <div className="flex items-start gap-3">
        <span
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: `${color}1A`, color }}
        >
          <Icon className="h-4 w-4" strokeWidth={1.75} />
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[#0D0D0D] truncate">
            {notification.title}
          </p>
          <p className="text-xs text-[#8F8C8C] line-clamp-2">
            {notification.message}
          </p>
          <p className="mt-0.5 text-[10px] text-[#B8AEB2]">
            {notification.createdAt
              ? new Date(notification.createdAt).toLocaleString()
              : ""}
          </p>
        </div>
        {isUnread && (
          <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-[#EB6991]" />
        )}
      </div>
    </button>
  );
}

// Search Results Component
function SearchResults({ results, onSelect }) {
  if (results.length === 0) {
    return (
      <div className="px-4 py-3 text-sm text-[#8F8C8C] text-center">
        <LocalizedText text={"No results found"} leading={""} trailing={" "} /></div>
    );
  }

  return (
    <div className="max-h-60 overflow-y-auto">
      {results.map((result) => (
        <button
          key={result.id}
          onClick={() => onSelect(result)}
          className="w-full text-left px-3 py-2 hover:bg-[#FEF4F4] transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-sm">{result.icon || "📄"}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-[#0D0D0D]">{result.title}</p>
              <p className="text-xs text-[#8F8C8C] truncate">
                {result.description}
              </p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

export default function Header({
  title,
  subtitle,
  notifOpen,
  setNotifOpen,
  profileOpen,
  setProfileOpen,
  setSidebarOpen,
  onSearch,
  user,
}) {
  const { language, t } = useLanguage();
  const isUrdu = language === "ur";
  const navigate = useNavigate();
  const { socket, unreadNotificationCount, setUnreadNotificationCount } = useSocket();

  const [notifications, setNotifications] = useState([]);
  const unreadCount = unreadNotificationCount;
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);

  // Fetch once, then keep the dropdown synchronized over Socket.IO
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const data = await headerService.getNotifications();
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.data)
          ? data.data
          : Array.isArray(data?.notifications)
          ? data.notifications
          : [];
        setNotifications(list);
        setUnreadNotificationCount(list.filter((n) => !n.read).length);
      } catch (error) {
        console.error("Error fetching notifications:", error);
        setNotifications([]);
        setUnreadNotificationCount(0);
      }
    };

    fetchNotifications();
  }, [user?._id]);

  useEffect(() => {
    if (!socket) return;
    const onCreated = ({ notification }) => {
      if (!notification?._id) return;
      setNotifications((items) => [notification, ...items.filter((item) => item._id !== notification._id)].slice(0, 50));
    };
    const onUpdated = (payload) => {
      if (payload?.markAllRead) setNotifications((items) => items.map((item) => ({ ...item, read: true })));
      else if (payload?._id) setNotifications((items) => items.map((item) => item._id === payload._id ? payload : item));
    };
    const onDeleted = ({ id }) => setNotifications((items) => items.filter((item) => item._id !== id));
    socket.on("notification:created", onCreated);
    socket.on("notification:updated", onUpdated);
    socket.on("notification:deleted", onDeleted);
    return () => { socket.off("notification:created", onCreated); socket.off("notification:updated", onUpdated); socket.off("notification:deleted", onDeleted); };
  }, [socket]);

  // Handle click outside search
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleNotificationRead = async (notificationId) => {
    try {
      await headerService.markNotificationAsRead(notificationId);
      setNotifications((prev) =>
        prev.map((n) => (n._id === notificationId ? { ...n, read: true } : n))
      );
      setUnreadNotificationCount((prev) => Math.max(0, prev - 1));
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await headerService.markAllNotificationsAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadNotificationCount(0);
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query.trim().length < 2) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    const q = query.toLowerCase().trim();

    const searchableItems = [
      {
        id: "dashboard",
        title: "Dashboard",
        description: "Your health overview",
        icon: "🏠",
        path: "/dashboard",
      },
      {
        id: "cycle",
        title: "Cycle Tracker",
        description: "Track your menstrual cycle",
        icon: "📅",
        path: "/cycle-tracker",
      },
      {
        id: "cycle-log",
        title: "Log Period",
        description: "Log your period",
        icon: "🩸",
        path: "/cycle-tracker/log",
      },
      {
        id: "cycle-history",
        title: "Cycle History",
        description: "View your cycle history",
        icon: "📊",
        path: "/cycle-tracker/history",
      },
      {
        id: "pcos",
        title: "PCOS Assessment",
        description: "Check your PCOS risk",
        icon: "🩺",
        path: "/pcos-detection",
      },
      {
        id: "pregnancy",
        title: "Pregnancy",
        description: "Track your pregnancy",
        icon: "👶",
        path: "/pregnancy",
      },
      {
        id: "doctor",
        title: "Talk to Doctor",
        description: "Connect with a doctor",
        icon: "👩‍⚕️",
        path: "/doctors",
      },
      {
        id: "chat",
        title: "Messages",
        description: "Chat with your doctor",
        icon: "💬",
        path: "/chat",
      },
      {
        id: "reports",
        title: "Medical Reports",
        description: "Upload and view medical reports",
        icon: "📄",
        path: "/medical-reports",
      },
      {
        id: "gynae",
        title: "Gynae Assistant",
        description: "Get AI health guidance",
        icon: "🤖",
        path: "/gynae-assistant",
      },
      {
        id: "diet",
        title: "Diet & Nutrition",
        description: "Healthy eating guidance",
        icon: "🍎",
        path: "/diet-nutrition",
      },
      {
        id: "exercise",
        title: "Exercise",
        description: "Exercise and fitness",
        icon: "🏃",
        path: "/exercise",
      },
      {
        id: "education",
        title: "Health Education",
        description: "Learn about women's health",
        icon: "📚",
        path: "/health-education",
      },
      {
        id: "profile",
        title: "Profile",
        description: "Manage your profile",
        icon: "👤",
        path: "/profile",
      },
      {
        id: "settings",
        title: "Settings",
        description: "Manage your account settings",
        icon: "⚙️",
        path: "/settings",
      },
      {
        id: "notifications",
        title: "Notifications",
        description: "View your notifications",
        icon: "🔔",
        path: "/notifications",
      },
    ];

    const results = searchableItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );

    setSearchResults(results);
    setShowSearchResults(true);
  };

  const handleSearchSelect = (result) => {
    setShowSearchResults(false);
    setSearchQuery("");
    if (onSearch) {
      onSearch(result);
    }
    if (result.path) {
      navigate(result.path);
    }
  };

  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow ring-1 ring-black/5 lg:hidden"
        >
          <Menu className="h-5 w-5 text-[#3D3939]" />
        </button>

        <div>
          <h1 className="font-display text-xl font-semibold text-[#0D0D0D] sm:text-2xl">
            {title || "Dashboard"}
          </h1>
          <p className="mt-0.5 text-sm text-[#8F8C8C]">
            {subtitle || "Welcome back!"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden sm:block" ref={searchContainerRef}>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F8C8C]" />
          <input
            ref={searchInputRef}
            placeholder={isUrdu ? "کچھ بھی تلاش کریں..." : "Search anything..."}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() =>
              searchQuery.length >= 2 && setShowSearchResults(true)
            }
            className="w-56 rounded-xl border border-[#F0DCE4] bg-white py-2 pl-9 pr-3 text-sm outline-none placeholder:text-[#B8AEB2] focus:border-[#F33B7D]"
          />

          {/* Search Results Dropdown */}
          {showSearchResults && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-lg ring-1 ring-black/5 z-30 overflow-hidden">
              <SearchResults
                results={searchResults}
                onSelect={handleSearchSelect}
              />
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative z-20">
          <button
            onClick={() => {
              setNotifOpen((v) => !v);
              setProfileOpen(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_4px_10px_rgba(0,0,0,0.06)] ring-1 ring-black/5 transition hover:-translate-y-0.5"
          >
            <Bell className="h-4 w-4 text-[#3D3939]" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F33B7D] text-[9px] font-semibold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div className="absolute right-0 top-12 w-80 max-h-[400px] overflow-y-auto rounded-2xl bg-white p-2 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
                <div className="flex items-center justify-between px-3 py-2 border-b border-[#F0DCE4]">
                  <p className="text-xs font-semibold text-[#8F8C8C]">
                    {t("common.notifications")}
                  </p>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-xs text-[#F33B7D] hover:underline"
                    >
                      {isUrdu ? "تمام کو پڑھا ہوا نشان زد کریں" : "Mark all as read"}
                    </button>
                  )}
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map((notification) => (
                      <NotificationItem
                        key={notification._id}
                        notification={notification}
                        onRead={handleNotificationRead}
                        onClose={() => setNotifOpen(false)}
                      />
                    ))
                  ) : (
                    <div className="px-3 py-4 text-center text-sm text-[#8F8C8C]">
                      {t("common.noNotifications")}
                    </div>
                  )}
                </div>
                <div className="px-3 py-2 border-t border-[#F0DCE4]">
                  <Link
                    to="/notifications"
                    className="block text-center text-xs font-semibold text-[#F33B7D]"
                    onClick={() => setNotifOpen(false)}
                  >
                    {isUrdu ? "تمام اطلاعات دیکھیں" : "View All Notifications"}
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative z-20">
          <button
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2"
          >
            <Avatar
              name={user?.fullName || user?.name || "User"}
              image={user?.avatar}
            />
            <span className="hidden text-sm font-medium text-[#0D0D0D] sm:inline">
              {user?.fullName || user?.name || "User"}
            </span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-12 w-56 rounded-2xl bg-white p-2 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] ring-1 ring-black/5">
              <div className="px-3 py-2 border-b border-[#F0DCE4]">
                <p className="text-sm font-semibold text-[#0D0D0D]">
                  {user?.fullName || "User"}
                </p>
                <p className="text-xs text-[#8F8C8C]">
                  {user?.email || "user@example.com"}
                </p>
              </div>

              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-[#3D3939] hover:bg-[#FEF4F4] transition-colors"
                onClick={() => setProfileOpen(false)}
              >
                <User className="h-4 w-4" />
                <LocalizedText text={"Profile"} leading={""} trailing={" "} /></Link>

              <Link
                to="/settings"
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-[#3D3939] hover:bg-[#FEF4F4] transition-colors"
                onClick={() => setProfileOpen(false)}
              >
                <Settings className="h-4 w-4" />
                <LocalizedText text={"Settings"} leading={""} trailing={" "} /></Link>

              <div className="border-t border-[#F0DCE4] mt-1 pt-1">
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-[#F33B7D] hover:bg-[#FEF4F4]"
                >
                  <LogOut className="h-4 w-4" />
                  <LocalizedText text={"Logout"} leading={""} trailing={" "} /></button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}