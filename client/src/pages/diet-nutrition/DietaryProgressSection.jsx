import LocalizedText from "../../components/common/LocalizedText";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Activity, CalendarDays, BarChart3, HeartPulse, Loader2, Save, Scale } from "lucide-react";
import { getGeneralDietaryProgress, getPregnancyDietaryProgress, saveGeneralDietaryProgress, savePregnancyDietaryProgress } from "../../services/dietary.service";

const todayInPakistan = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const mondayOf = (date) => {
  const d = new Date(`${date}T12:00:00+05:00`);
  const day = d.getDay();
  d.setDate(d.getDate() - ((day + 6) % 7));
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
};
const formatWeek = (recordOrDate) => {
  if (recordOrDate && typeof recordOrDate === "object" && recordOrDate.week) return `Pregnancy week ${recordOrDate.week}`;
  const value = typeof recordOrDate === "string" ? recordOrDate : recordOrDate?.weekStart;
  return value?.startsWith("pregnancy-week-") ? `Pregnancy week ${value.split("-").at(-1)}` : value ? `Week of ${new Date(`${value}T12:00:00+05:00`).toLocaleDateString("en-PK", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric" })} · Monday–Sunday` : "This week";
};

function TrendLine({ title, records, field, unit, normalizeGlucose = false }) {
  const values = [...records].reverse().filter((record) => record[field] != null && record[field] !== "" && Number.isFinite(Number(record[field]))).slice(-8);
  if (values.length < 2) return null;
  const numbers = values.map((record) => {
    const value = Number(record[field]);
    return normalizeGlucose && record.glucoseUnit === "mmol/L" ? value * 18 : value;
  });
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);
  const spread = max - min || 1;
  const points = numbers.map((value, index) => `${12 + index * (176 / Math.max(1, numbers.length - 1))},${68 - ((value - min) / spread) * 48}`).join(" ");
  return <div className="rounded-xl bg-[#FFFAFC] p-3"><div className="flex items-center justify-between gap-2"><p className="text-xs font-semibold text-[#6F5965]">{title}</p><p className="text-[10px] text-[#A8849A]">{min === max ? `${min} ${unit}` : `${min}–${max} ${unit}`}</p></div><svg viewBox="0 0 200 82" role="img" aria-label={`${title} trend over recent weekly records`} className="mt-2 h-20 w-full overflow-visible"><line x1="8" y1="70" x2="192" y2="70" stroke="#F0DCE4" strokeWidth="1" /><polyline points={points} fill="none" stroke="#E77AA0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />{numbers.map((value, index) => <circle key={index} cx={12 + index * (176 / Math.max(1, numbers.length - 1))} cy={68 - ((value - min) / spread) * 48} r="3" fill="#D94B83" />)}</svg><p className="text-[10px] text-[#A8849A]"><LocalizedText text={"Oldest → latest · no target range applied"} leading={""} trailing={""} /></p></div>;
}

export default function DietaryProgressSection({ pregnancy }) {
  const isPregnant = Boolean(pregnancy?.currentWeek);
  const [records, setRecords] = useState([]);
  const [currentWeek, setCurrentWeek] = useState(pregnancy?.currentWeek || 1);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({ weightKg: "", fastingGlucose: "", postMealGlucose: "", glucoseUnit: "mg/dL", notes: "" });

  const weekStart = useMemo(() => mondayOf(todayInPakistan()), []);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      if (isPregnant) {
        const data = await getPregnancyDietaryProgress();
        setRecords(data.progress || []);
        setCurrentWeek(data.currentWeek || pregnancy.currentWeek);
      } else {
        setRecords(await getGeneralDietaryProgress());
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Progress history could not be loaded.");
    } finally { setLoading(false); }
  }, [isPregnant, pregnancy?.currentWeek]);

  useEffect(() => { load(); }, [load]);

  const activeKey = isPregnant ? currentWeek : weekStart;
  const existing = records.find((item) => isPregnant ? item.week === activeKey : item.weekStart === activeKey);
  useEffect(() => {
    setForm({
      weightKg: existing?.weightKg ?? "",
      fastingGlucose: existing?.fastingGlucose ?? "",
      postMealGlucose: existing?.postMealGlucose ?? "",
      glucoseUnit: existing?.glucoseUnit || "mg/dL",
      notes: existing?.notes || "",
    });
  }, [activeKey, existing?._id]);

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const submit = async (event) => {
    event.preventDefault(); setError(""); setSuccess("");
    if ([form.weightKg, form.fastingGlucose, form.postMealGlucose].every((v) => v === "")) {
      setError("Add at least one measurement before saving."); return;
    }
    setSaving(true);
    const payload = {
      ...(form.weightKg !== "" ? { weightKg: Number(form.weightKg) } : {}),
      ...(form.fastingGlucose !== "" ? { fastingGlucose: Number(form.fastingGlucose) } : {}),
      ...(form.postMealGlucose !== "" ? { postMealGlucose: Number(form.postMealGlucose) } : {}),
      glucoseUnit: form.glucoseUnit,
      notes: form.notes,
      ...(isPregnant ? { week: currentWeek } : { weekStart }),
    };
    try {
      if (isPregnant) await savePregnancyDietaryProgress(payload);
      else await saveGeneralDietaryProgress(payload);
      setSuccess("Your weekly progress has been saved.");
      await load();
    } catch (err) {
      setError(err?.response?.data?.message || "Progress could not be saved. Please try again.");
    } finally { setSaving(false); }
  };

  return (
    <section className="rounded-3xl border border-[#F4DFE8] bg-white p-5 shadow-[0_4px_14px_rgba(243,59,125,0.045)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-[#C16A8B]"><LocalizedText text={"Weekly check-in"} leading={""} trailing={""} /></p><h2 className="mt-1 font-display text-xl font-semibold text-[#3D2A33]"><LocalizedText text={"Your health progress"} leading={""} trailing={""} /></h2><p className="mt-1 text-sm text-[#967D8B]"><LocalizedText text={"Record weight or glucose readings when you have them. All fields are optional."} leading={""} trailing={""} /></p></div>
        <span className="rounded-full bg-[#F1EEFF] px-3 py-1.5 text-xs font-semibold text-[#7664A7]">{isPregnant ? `Pregnancy · Week ${currentWeek}` : "General health"}</span>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <form onSubmit={submit} className="space-y-4 rounded-2xl bg-[#FFFAFC] p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#5E4653]"><CalendarDays className="h-4 w-4 text-[#D94B83]" /> {isPregnant ? "Pregnancy week" : formatWeek(weekStart)}</div>
          {isPregnant && <select aria-label="Pregnancy week" value={currentWeek} onChange={(e) => setCurrentWeek(Number(e.target.value))} className="w-full rounded-xl border border-[#F0DCE4] bg-white px-3 py-2.5 text-sm text-[#5E4653] outline-none focus:border-[#F33B7D]">{Array.from({ length: pregnancy.currentWeek || currentWeek }, (_, i) => i + 1).map((week) => <option key={week} value={week}><LocalizedText text={"Week"} leading={""} trailing={" "} />{week}{week === pregnancy.currentWeek ? " · Current" : ""}</option>)}</select>}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-semibold text-[#806B77]"><LocalizedText text={"Weight (kg)"} leading={""} trailing={""} /><input type="number" min="20" max="300" step="0.1" value={form.weightKg} onChange={(e) => update("weightKg", e.target.value)} placeholder="e.g. 62.5" className="mt-1.5 w-full rounded-xl border border-[#F0DCE4] bg-white px-3 py-2.5 text-sm font-normal text-[#4D3944] outline-none focus:border-[#F33B7D]" /></label>
            <div><label className="text-xs font-semibold text-[#806B77]"><LocalizedText text={"Glucose unit"} leading={""} trailing={""} /><select disabled={Boolean(existing && (existing.fastingGlucose != null || existing.postMealGlucose != null))} value={form.glucoseUnit} onChange={(e) => update("glucoseUnit", e.target.value)} className="mt-1.5 w-full rounded-xl border border-[#F0DCE4] bg-white px-3 py-2.5 text-sm font-normal text-[#4D3944] outline-none focus:border-[#F33B7D]"><option><LocalizedText text={"mg/dL"} leading={""} trailing={""} /></option><option><LocalizedText text={"mmol/L"} leading={""} trailing={""} /></option></select></label></div>
            <label className="text-xs font-semibold text-[#806B77]"><LocalizedText text={"Fasting glucose"} leading={""} trailing={""} /><input type="number" min="20" max="600" step="0.1" value={form.fastingGlucose} onChange={(e) => update("fastingGlucose", e.target.value)} placeholder="Optional" className="mt-1.5 w-full rounded-xl border border-[#F0DCE4] bg-white px-3 py-2.5 text-sm font-normal text-[#4D3944] outline-none focus:border-[#F33B7D]" /></label>
            <label className="text-xs font-semibold text-[#806B77]"><LocalizedText text={"After-meal glucose"} leading={""} trailing={""} /><input type="number" min="20" max="600" step="0.1" value={form.postMealGlucose} onChange={(e) => update("postMealGlucose", e.target.value)} placeholder="Optional" className="mt-1.5 w-full rounded-xl border border-[#F0DCE4] bg-white px-3 py-2.5 text-sm font-normal text-[#4D3944] outline-none focus:border-[#F33B7D]" /></label>
          </div>
          <label className="block text-xs font-semibold text-[#806B77]"><LocalizedText text={"Notes (optional)"} leading={""} trailing={""} /><textarea rows={2} maxLength={500} value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Add context, such as the date of a clinic reading." className="mt-1.5 w-full resize-none rounded-xl border border-[#F0DCE4] bg-white px-3 py-2.5 text-sm font-normal text-[#4D3944] outline-none focus:border-[#F33B7D]" /></label>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-2.5 text-xs text-red-700">{error}</p>}
          {success && <p role="status" className="rounded-lg bg-green-50 p-2.5 text-xs text-green-700">{success}</p>}
          <button disabled={saving} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F33B7D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#D92F70] disabled:opacity-60"><Save className="h-4 w-4" />{saving ? "Saving…" : existing ? "Update this week" : "Save this week"}</button>
        </form>
        <div className="space-y-3">
          <div className="flex gap-3 rounded-xl bg-[#F7F4FF] p-3 text-xs leading-5 text-[#7664A7]"><Activity className="mt-0.5 h-4 w-4 shrink-0" /><p><LocalizedText text={"Flora stores your readings and shows your history. It does not diagnose conditions or decide whether a reading is safe. Follow the targets and timing given by your healthcare professional."} leading={""} trailing={""} /></p></div>
          {isPregnant && <div className="flex gap-3 rounded-xl bg-[#FFF5F8] p-3 text-xs leading-5 text-[#A05B7A]"><HeartPulse className="mt-0.5 h-4 w-4 shrink-0" /><p><LocalizedText text={"Pregnancy weight-gain goals depend on pre-pregnancy BMI and clinical circumstances. Glucose targets also depend on your care plan; Flora intentionally does not apply one universal target."} leading={""} trailing={""} /></p></div>}
          <div className="rounded-2xl bg-[#FFE4EB] p-4">
            <div className="mb-3 flex items-center gap-2"><BarChart3 className="h-4 w-4 text-[#D94B83]" /><h3 className="text-sm font-semibold text-[#493640]"><LocalizedText text={"Recent weekly records"} leading={""} trailing={""} /></h3></div>
            {loading ? <div className="flex items-center gap-2 py-5 text-xs text-[#A8849A]"><Loader2 className="h-4 w-4 animate-spin" /> <LocalizedText text={"Loading history…"} leading={""} trailing={""} /></div> : records.length ? <><div className="mb-3 grid gap-2 sm:grid-cols-2"><TrendLine title="Weight" records={records} field="weightKg" unit="kg" /><TrendLine title="Fasting glucose" records={records} field="fastingGlucose" unit="mg/dL" normalizeGlucose /><TrendLine title="After-meal glucose" records={records} field="postMealGlucose" unit="mg/dL" normalizeGlucose /></div><div className="max-h-64 space-y-2 overflow-y-auto">{records.slice(0, 12).map((record) => <div key={record._id} className="rounded-xl bg-white/80 px-3 py-2.5"><p className="text-xs font-semibold text-[#6F5965]">{formatWeek(record)}</p><div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#967D8B]">{record.weightKg != null && <span><Scale className="mr-1 inline h-3 w-3" />{record.weightKg} <LocalizedText text={"kg"} leading={""} trailing={""} /></span>}{record.fastingGlucose != null && <span><LocalizedText text={"Fasting:"} leading={""} trailing={" "} />{record.fastingGlucose} {record.glucoseUnit}</span>}{record.postMealGlucose != null && <span><LocalizedText text={"After meal:"} leading={""} trailing={" "} />{record.postMealGlucose} {record.glucoseUnit}</span>}</div></div>)}</div></> : <p className="py-4 text-center text-xs text-[#A8849A]"><LocalizedText text={"No weekly records yet. Your saved check-ins will appear here."} leading={""} trailing={""} /></p>}
          </div>
        </div>
      </div>
    </section>
  );
}