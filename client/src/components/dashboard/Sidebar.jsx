
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Repeat,
  Stethoscope,
  Baby,
  MessageCircle,
  HeartHandshake,
  Apple,
  FileText,
  BookOpen,
  Bell,
  User,
  Settings,
  ChevronDown,
  Dumbbell,
} from "lucide-react";

import { useState, useEffect } from "react";
import { getConversations } from "../../services/chat.service";
import { useSocket } from "../../context/SocketContext";
import Logo from "../../components/common/Logo";
import LanguageSwitcher from "../common/LanguageSwitcher";
import { useLanguage } from "../../context/LanguageContext";

function NavItem({ icon: Icon, label, active, badge, path, onClick }) {
  return (
    <Link
      to={path}
      onClick={onClick}
      className={`
        flex items-center gap-3 rounded-xl px-3 py-2.5
        text-sm font-medium transition-all duration-200
        ${
          active
            ? "bg-[#F33B7D] text-white shadow-lg shadow-[#F33B7D]/30"
            : "text-[#4A4A4A] hover:bg-[#FCE4EB] hover:text-[#F33B7D]"
        }
      `}
    >
      <Icon
        className={`h-5 w-5 flex-shrink-0 ${
          active ? "text-white" : "text-[#8F8C8C] group-hover:text-[#F33B7D]"
        }`}
      />

      <span className="flex-1">{label}</span>

      {Number(badge) > 0 && (
        <span
          className={`
            flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-bold
            ${active ? "bg-white/20 text-white" : "bg-[#F33B7D] text-white"}
          `}
        >
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  user = { name: "Sarah Khan" },
}) {
  const location = useLocation();
  const { t } = useLanguage();

  // Unread chat count
  const [unreadChatCount, setUnreadChatCount] = useState(0);

  // Unread notifications count
  const { unreadNotificationCount: unreadNotifCount } = useSocket();

  // Fetch unread chat count
  useEffect(() => {
    let cancelled = false;

    const fetchUnreadChats = async () => {
      try {
        const conversations = await getConversations();

        const totalUnread = conversations.reduce(
          (total, chat) => total + (chat?.unreadCount || 0),
          0
        );

        if (!cancelled) {
          setUnreadChatCount(totalUnread);
        }
      } catch (error) {
        console.error("Failed to fetch unread chat count:", error);
      }
    };

    fetchUnreadChats();

    return () => {
      cancelled = true;
    };
  }, []);

  // Sidebar navigation items
  const navItems = [
    { icon: Home, label: t("common.dashboard"), path: "/dashboard" },
    { icon: Repeat, label: t("patient.cycleTracker"), path: "/cycle-tracker" },
    { icon: Stethoscope, label: t("patient.pcosScreening"), path: "/pcos-detection" },
    { icon: Baby, label: t("patient.pregnancy"), path: "/pregnancy" },
    {
      icon: MessageCircle,
      label: t("patient.chat"),
      badge: unreadChatCount,
      path: "/chat/my-consultations",
    },
    {
      icon: HeartHandshake,
      label: t("patient.gynaeAssistant"),
      path: "/gynae-assistant",
    },
    {
      icon: Apple,
      label: t("patient.dietNutrition"),
      path: "/diet-nutrition",
    },
    { icon: Dumbbell, label: t("patient.exercise"), path: "/exercise" },
    {
      icon: FileText,
      label: t("patient.medicalReports"),
      path: "/medical-reports",
    },
    { icon: BookOpen, label: t("patient.education"), path: "/education" },
    {
      icon: Bell,
      label: t("common.notifications"),
      badge: unreadNotifCount,
      path: "/notifications",
    },
    { icon: User, label: t("common.profile"), path: "/profile" },
    { icon: Settings, label: t("common.settings"), path: "/settings" },
  ];

  // Check if a path is active
  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }

    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed lg:sticky left-0 top-0 z-50 h-screen
          bg-[#FEE4EB]
          transition-all duration-300 ease-in-out
          flex flex-col border-r border-[#F0DCE4]
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
          w-64
        `}
      >
        {/* Logo - Fixed at top */}
        <div className="flex items-center px-4 py-6 border-b border-[#F0DCE4] flex-shrink-0">
          <Logo />
        </div>

        {/* Navigation - Scrollable */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavItem
                key={item.label}
                {...item}
                active={isActive(item.path)}
                onClick={() => setSidebarOpen(false)}
              />
            ))}
          </div>

          {/* {t("common.talkToGynecologist")} */}
          <div className="mt-4 rounded-2xl bg-[#F33B7D] p-4 text-white shadow-lg shadow-[#F33B7D]/30">
            <p className="text-sm font-semibold">
              {t("common.talkToGynecologist")}
            </p>

            <p className="mt-1 text-xs text-white/85">
              {t("common.expertAdvice")}
            </p>

            <Link
              to="/chat/find-doctor"
              onClick={() => setSidebarOpen(false)}
              className="mt-3 block w-full rounded-full bg-white px-4 py-2 text-center text-xs font-semibold text-[#F33B7D] hover:bg-[#FEF4F4] transition-colors"
            >
              {t("common.startChat")}
            </Link>
          </div>
        </div>

        {/* Bottom Section - Fixed at bottom */}
        <div className="border-t border-[#F0DCE4] p-4 flex-shrink-0 bg-[#FEE4EB]">
          {/* User Profile */}
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#F33B7D] text-sm font-bold text-white">
              {(user?.fullName || user?.name || "U").charAt(0)}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#0D0D0D]">
                {user?.fullName || user?.name || "User"}
              </p>
            </div>

            <ChevronDown className="h-4 w-4 text-[#8F8C8C]" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#3D3939]">{t("common.lightMode")}</span>
            <LanguageSwitcher compact />
          </div>
        </div>
      </aside>
    </>
  );
}
