import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  CheckCircle2,
  MessageCircle,
  CalendarDays,
  Bell,
  User,
  Settings,
  LifeBuoy,
} from "lucide-react";
import Logo from "../common/Logo";
import LanguageSwitcher from "../common/LanguageSwitcher";
import { useLanguage } from "../../context/LanguageContext";

function NavItem({ icon: Icon, label, path, active, badge, onClick }) {
  return (
    <Link
      to={path}
      onClick={onClick}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
        active
          ? "bg-[#F33B7D] text-white shadow-lg shadow-[#F33B7D]/30"
          : "text-[#4A4A4A] hover:bg-[#FCE4EB] hover:text-[#F33B7D]"
      }`}
    >
      <Icon className={`h-5 w-5 flex-shrink-0 ${active ? "text-white" : "text-[#8F8C8C]"}`} />
      <span className="flex-1">{label}</span>
      {badge != null && badge > 0 && (
        <span
          className={`flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white ${
            active ? "bg-white/25" : "bg-[#F33B7D]"
          }`}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}

export default function DoctorSidebar({
  sidebarOpen,
  setSidebarOpen,
  user = { fullName: "Doctor", email: "" },
  counts = {},
}) {
  const location = useLocation();
  const { t } = useLanguage();
  const isActive = (path) => location.pathname.startsWith(path);

  const navItems = [
    { icon: LayoutDashboard, label: t("common.dashboard"), path: "/doctor/dashboard" },
    {
      icon: ClipboardList,
      label: t("doctor.consultationRequests"),
      path: "/doctor/consultation-requests",
      badge: counts.pendingRequests,
    },
    {
      icon: Users,
      label: t("doctor.activePatients"),
      path: "/doctor/active-patients",
      badge: counts.activePatients,
    },
    {
      icon: CheckCircle2,
      label: t("doctor.closedConsultations"),
      path: "/doctor/closed-consultations",
      badge: counts.closedConsultations,
    },
    {
      icon: MessageCircle,
      label: t("doctor.messages"),
      path: "/doctor/messages",
      badge: counts.unreadMessages,
    },
    { icon: CalendarDays, label: t("doctor.schedule"), path: "/doctor/schedule" },
    { icon: Bell, label: t("common.notifications"), path: "/doctor/notifications", badge: counts.notificationCount },
    { icon: User, label: t("common.profile"), path: "/doctor/profile" },
    { icon: Settings, label: t("common.settings"), path: "/doctor/settings" },
  ];

  const handleContactAdmin = () => {
    const to = "flora.app.project@gmail.com";
    const subject = "Support Request from Doctor";
    const body = 
      `Hello Admin,\n\n` +
      `I am writing to request assistance. Please find my details below:\n\n` +
      `Doctor Name: ${user?.fullName || "Doctor"}\n` +
      `Email: ${user?.email || "Not provided"}\n` +
      `Issue: \n\n` +
      `Please describe your issue here.\n\n` +
      `Thank you for your support.\n\n` +
      `Best regards,\n${user?.fullName || "Doctor"}`;

    // Method 1: Open Gmail compose in new tab (for Gmail users)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Method 2: Fallback - Open default email client
    const mailtoUrl = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Try to open Gmail first, if it fails, use mailto
    const gmailWindow = window.open(gmailUrl, '_blank');
    
    // If Gmail couldn't be opened (popup blocked), use mailto as fallback
    if (!gmailWindow || gmailWindow.closed || typeof gmailWindow.closed === 'undefined') {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <>
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside
        className={`fixed lg:sticky left-0 top-0 z-50 h-screen bg-[#FEE4EB] transition-all duration-300 ease-in-out flex flex-col border-r border-[#F0DCE4] ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 w-64`}
      >
        <div className="flex flex-col px-4 py-6 border-b border-[#F0DCE4] flex-shrink-0">
          <Logo />
          <span className="mt-1 inline-block rounded-full bg-[#F33B7D] px-2.5 py-0.5 text-[10px] font-semibold text-white w-fit">
            {t("doctor.portal")}
          </span>
        </div>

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
        </div>

        <div className="flex-shrink-0 p-4">
          <div className="mb-3 flex justify-end"><LanguageSwitcher /></div>
          <div className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-black/5">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FEE4EB]">
              <LifeBuoy className="h-5 w-5 text-[#F33B7D]" />
            </div>
            <p className="text-xs font-semibold text-[#0D0D0D]">{t("common.needHelp")}</p>
            <p className="mt-0.5 text-[11px] text-[#8F8C8C]">
              {t("common.supportText")}
            </p>
            <button
              onClick={handleContactAdmin}
              className="mt-3 inline-block w-full rounded-lg bg-[#F33B7D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#d92b6b] transition-colors"
            >
              {t("common.contactAdmin")}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}