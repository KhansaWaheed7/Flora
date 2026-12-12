import LocalizedText from "../../components/common/LocalizedText";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  Baby,
  Droplet,
  CalendarClock,
  ClipboardList,
  CalendarDays,
  Sprout,
  Milestone,
  Heart,
  Plus,
  XCircle,
} from "lucide-react";
import PageLayout from "../../layouts/PageLayout";
import {
  getPregnancyDashboard,
  endPregnancy,
  formatDate,
  trimesterLabel,
} from "../../services/pregnancy.service";
import babyImg from "../../assets/baby.png";
import motherImg from "../../assets/mother.png"; // Import mother image

const TIPS = [
  "Stay hydrated and eat iron-rich foods.",
  "Light walks can help ease pregnancy fatigue and improve mood.",
  "Don't skip your prenatal vitamins, especially folic acid and iron.",
  "Prioritize sleep — your body is working hard even at rest.",
  "Small, frequent meals can help with nausea and energy dips.",
];

export default function PregnancyDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [stopping, setStopping] = useState(false);
  const [showStopModal, setShowStopModal] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getPregnancyDashboard();
        setData(res || null);
      } catch (err) {
        setError("error");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Close stop-tracking modal on Escape key
  useEffect(() => {
    if (!showStopModal) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !stopping) setShowStopModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showStopModal, stopping]);

  if (loading) {
    return (
      <PageLayout title="Pregnancy" subtitle="Track your pregnancy journey and stay healthy.">
        <p className="text-sm text-[#8F8C8C]"><LocalizedText text={"Loading..."} leading={""} trailing={""} /></p>
      </PageLayout>
    );
  }

  if (error === "error") {
    return (
      <PageLayout title="Pregnancy" subtitle="Track your pregnancy journey and stay healthy.">
        <div className="rounded-2xl bg-white p-8 text-center shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <p className="text-sm font-semibold text-red-600"><LocalizedText text={"Couldn't load your pregnancy dashboard."} leading={""} trailing={""} /></p>
          <p className="mt-1 text-xs text-[#8F8C8C]"><LocalizedText text={"Try refreshing the page."} leading={""} trailing={""} /></p>
        </div>
      </PageLayout>
    );
  }

  // Check if active pregnancy exists
  const hasPregnancy = Boolean(data && data.pregnancy);

  const { pregnancy, progress, weeksRemaining, weekInfo, upcomingReminder } = data || {};
  const currentWeek = pregnancy?.currentWeek;
  const pct = Math.min(100, Math.max(0, progress ?? 0));

  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const tipIndex = new Date().getDate() % TIPS.length;
  const todaysTip = TIPS[tipIndex];

  const statCards = [
    {
      icon: Calendar,
      label: "Due Date",
      value: formatDate(pregnancy?.dueDate),
      sub: pregnancy?.dueDate
        ? new Date(pregnancy.dueDate).toLocaleDateString("en-US", { weekday: "long" })
        : "",
    },
    {
      icon: Baby,
      label: "Baby Size",
      value: weekInfo?.babySize || "-",
      sub: weekInfo?.babyLength || "",
    },
    {
      icon: Droplet,
      label: "Baby Weight",
      value: weekInfo?.babyWeight || "-",
      sub: "(approx.)",
    },
  ];

  const quickActions = [
    { label: "Weekly Guide", to: "/pregnancy/weekly-guide", icon: ClipboardList },
    { label: "Reminders", to: "/pregnancy/reminders", icon: CalendarDays },
    { label: "Update Pregnancy", to: "/pregnancy/register", icon: Sprout },
    { label: "View Timeline", to: "/pregnancy/timeline", icon: Milestone },
  ];

  const handleStopTracking = () => {
    setShowStopModal(true);
  };

  const confirmStopTracking = async () => {
    try {
      setStopping(true);
      setError("");
      await endPregnancy();
      setShowStopModal(false);
      // After stopping pregnancy, send the user to log a fresh period
      // so menstrual cycle tracking can resume.
      navigate("/cycle-tracker/log");
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Could not stop pregnancy tracking. Please try again."
      );
      setStopping(false);
      setShowStopModal(false);
    }
  };

  return (
    <PageLayout title="Pregnancy Dashboard" subtitle="Track your pregnancy journey and stay healthy.">
      {/* ------------------------------------------------------------- */}
      {/* CONDITION 1: NO LOGGED PREGNANCY -> SHOW START TRACKING CALLOUT */}
      {/* ------------------------------------------------------------- */}
      {!hasPregnancy ? (
        <div className="rounded-2xl bg-white p-8 text-center shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5 sm:p-10">
          <div className="mx-auto mb-4 flex h-30 w-30 items-center justify-center rounded-full bg-[#FEE4EB] overflow-hidden">
            <img
              src={motherImg}
              alt="Mother"
              className="h-full w-full object-cover"
            />
          </div>
          <h2 className="font-display text-xl font-semibold text-[#0D0D0D]">
            <LocalizedText text={"No Active Pregnancy Tracked"} leading={""} trailing={" "} /></h2>
          <p className="mx-auto mt-1 max-w-sm text-sm text-[#8F8C8C]">
            <LocalizedText text={"Start tracking your pregnancy journey to calculate your due date, receive weekly baby updates, and manage health reminders."} leading={""} trailing={" "} /></p>
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => navigate("/pregnancy/register")}
              className="inline-flex items-center gap-2 rounded-full bg-[#F33B7D] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-6px_rgba(243,59,125,0.5)] transition hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
              <LocalizedText text={"Register Pregnancy"} leading={""} trailing={" "} /></button>
          </div>
        </div>
      ) : (
        /* ------------------------------------------------------------- */
        /* CONDITION 2: ACTIVE PREGNANCY -> SHOW REGULAR DASHBOARD       */
        /* ------------------------------------------------------------- */
        <>
          {/* Quick Actions + Stop Tracking */}
          <div className="rounded-2xl bg-white p-5 shadow-[0_4px_14px_rgba(243,59,125,0.06)] ring-1 ring-[#F5E4EC]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {quickActions.map(({ label, to, icon: Icon }) => (
                <Link
                  key={label}
                  to={to}
                  className="group flex flex-col items-center gap-2 rounded-xl bg-[#FEE4EB] px-3 py-4 text-center ring-1 ring-[#FBCFE8] shadow-[0_2px_8px_rgba(243,59,125,0.08)] transition-all duration-200 hover:bg-[#FDD5E3] hover:ring-[#F9A8C7] hover:shadow-[0_6px_16px_rgba(243,59,125,0.18)] hover:-translate-y-0.5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-[0_2px_6px_rgba(243,59,125,0.15)] transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-4 w-4 text-[#F33B7D]" strokeWidth={1.5} />
                  </div>
                  <span className="text-sm font-semibold text-[#3D2A33] transition-colors group-hover:text-[#F33B7D]">
                    {label}
                  </span>
                </Link>
              ))}

              {/* Prominent Stop Tracking action */}
              <button
                type="button"
                onClick={handleStopTracking}
                disabled={stopping}
                className="flex flex-col items-center gap-2 rounded-xl bg-[#F33B7D] px-3 py-4 text-center shadow-[0_14px_28px_-6px_rgba(243,59,125,0.5)] transition hover:-translate-y-0.5 hover:bg-[#E02E6D] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                  <XCircle className="h-4 w-4 text-[#F33B7D]" strokeWidth={2} />
                </div>
                <span className="text-sm font-semibold text-white">
                  {stopping ? "Stopping..." : "Stop Tracking"}
                </span>
              </button>
            </div>
          </div>

          {/* Top summary card — Week box back to white */}
          <div className="mt-4 rounded-2xl bg-white p-5 shadow-[0_6px_20px_-6px_rgba(243,59,125,0.10)] ring-1 ring-[#F5E4EC]">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-[#F33B7D]"><LocalizedText text={"Current Week"} leading={""} trailing={""} /></p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#3D2A33]">
                  {currentWeek} <span className="text-sm font-normal text-[#A8849A]"><LocalizedText text={"of 40 Weeks"} leading={""} trailing={""} /></span>
                </p>
              </div>

              <div className="flex justify-center">
                <div className="relative h-32 w-32">
                  <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90">
                    <circle cx="60" cy="60" r={radius} fill="none" stroke="#FEE4EB" strokeWidth="9" />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="#F33B7D"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      style={{ transition: "stroke-dashoffset 0.6s ease" }}
                    />
                  </svg>
                  <div className="absolute inset-4 overflow-hidden rounded-full bg-white">
                    <img
                      src={babyImg}
                      alt=""
                      className="h-full w-full object-cover object-left"
                    />
                  </div>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs font-semibold text-[#F33B7D]"><LocalizedText text={"Trimester"} leading={""} trailing={""} /></p>
                <p className="mt-1 font-display text-xl font-semibold text-[#3D2A33]">
                  {trimesterLabel[pregnancy?.trimester] || "-"}
                </p>
                {pregnancy?.trimester && (
                  <p className="text-xs text-[#A8849A]">
                    {pregnancy.trimester === 1 ? "1 - 13" : pregnancy.trimester === 2 ? "14 - 27" : "28 - 40"} <LocalizedText text={"Weeks"} leading={""} trailing={" "} /></p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#FEE4EB]">
                <div className="h-full rounded-full bg-[#F33B7D]" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-1.5 flex justify-between text-xs text-[#A8849A]">
                <span>{pct}<LocalizedText text={"% complete"} leading={""} trailing={""} /></span>
                {weeksRemaining != null && <span>{weeksRemaining} <LocalizedText text={"Weeks to go"} leading={""} trailing={""} /></span>}
              </div>
            </div>
          </div>

          {/* Stat cards */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {statCards.map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="rounded-2xl bg-white p-4 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FEE4EB]">
                  <Icon className="h-4 w-4 text-[#F33B7D]" strokeWidth={1.5} />
                </div>
                <p className="mt-3 text-xs text-[#8F8C8C]">{label}</p>
                <p className="mt-0.5 font-display text-lg font-semibold text-[#0D0D0D]">{value}</p>
                {sub && <p className="text-xs text-[#B8AEB2]">{sub}</p>}
              </div>
            ))}
          </div>

          {/* Next Reminder + Today's Tip */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Next Reminder — made pink */}
            <div className="rounded-2xl bg-[#FEE4EB] p-4 shadow-[0_4px_14px_rgba(243,59,125,0.10)] ring-1 ring-[#FBCFE8]">
              <div className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-[#F33B7D]" />
                <p className="text-xs font-semibold text-[#F33B7D]"><LocalizedText text={"Next Reminder"} leading={""} trailing={""} /></p>
              </div>
              {upcomingReminder ? (
                <>
                  <p className="mt-2 font-display text-sm font-semibold text-[#3D2A33]">
                    <LocalizedText text={"Week"} leading={""} trailing={" "} />{upcomingReminder.week} – {upcomingReminder.title}
                  </p>
                  <div className="mt-1 flex items-center justify-between text-xs text-[#A8849A]">
                    <span>
                      {weeksRemaining != null && currentWeek != null
                        ? `${Math.max(0, upcomingReminder.week - currentWeek)} Weeks left`
                        : ""}
                    </span>
                    <Link to="/pregnancy/reminders" className="font-semibold text-[#F33B7D]">
                      <LocalizedText text={"View"} leading={""} trailing={" "} /></Link>
                  </div>
                </>
              ) : (
                <p className="mt-2 text-xs text-[#A8849A]"><LocalizedText text={"No upcoming reminders."} leading={""} trailing={""} /></p>
              )}
            </div>

            {/* Today's Tip — now matches Stop Tracking pink */}
            <div className="rounded-2xl bg-[#F33B7D] p-4 shadow-[0_14px_28px_-6px_rgba(243,59,125,0.5)] transition hover:-translate-y-0.5 hover:bg-[#E02E6D]">
              <p className="text-xs font-semibold text-white/90"><LocalizedText text={"Today's Tip"} leading={""} trailing={""} /></p>
              <p className="mt-1 text-xs text-white">{todaysTip}</p>
            </div>
          </div>
        </>
      )}

      {/* ------------------------------------------------------------- */}
      {/* STOP TRACKING CONFIRMATION MODAL                              */}
      {/* ------------------------------------------------------------- */}
      {showStopModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => !stopping && setShowStopModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FEE4EB]">
              <Heart className="h-6 w-6 text-[#F33B7D]" strokeWidth={2} />
            </div>

            <h3 className="text-center font-display text-lg font-semibold text-[#0D0D0D]">
              <LocalizedText text={"Stop Pregnancy Tracking?"} leading={""} trailing={" "} /></h3>

            <p className="mt-2 text-center text-sm leading-6 text-[#8F8C8C]">
              <LocalizedText text={"This will end your active pregnancy tracker. Your pregnancy record will\n              be preserved. You will need to enter your latest period details before\n              menstrual cycle tracking can resume."} leading={""} trailing={" "} /></p>

            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowStopModal(false)}
                disabled={stopping}
                className="rounded-full border border-[#E5E5E5] px-5 py-2.5 text-sm font-semibold text-[#3D3939] transition hover:bg-[#F7F7F7] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <LocalizedText text={"Cancel"} leading={""} trailing={" "} /></button>
              <button
                type="button"
                onClick={confirmStopTracking}
                disabled={stopping}
                className="rounded-full bg-[#F33B7D] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(243,59,125,0.5)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {stopping ? "Stopping..." : "Yes, Stop Tracking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}