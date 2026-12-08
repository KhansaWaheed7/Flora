import LocalizedText from "../../components/common/LocalizedText";
import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowRight, Baby, CheckCircle2, Clock3, Dumbbell,
  Heart, Loader2, Play, Search, ShieldCheck, Sparkles, X,
} from "lucide-react";
import PageLayout from "../../layouts/PageLayout";
import {
  getExerciseLibrary, getExerciseSessions, saveExerciseSession,
} from "../../services/exercise.service";
import ExerciseIllustration from "./ExerciseIllustration";

const categoryIcons = {
  cardio: Activity,
  strength: Dumbbell,
  yoga: Sparkles,
  pilates: Heart,
  "pelvic-floor": ShieldCheck,
  pregnancy: Baby,
  postpartum: Heart,
};
const formatDate = (value) => new Date(value).toLocaleDateString("en-PK", {
  day: "numeric", month: "short",
});

function Panel({ children, className = "" }) {
  return <section className={`rounded-2xl border border-[#F2E3EA] bg-white p-4 shadow-[0_3px_12px_rgba(243,59,125,0.04)] sm:p-5 ${className}`}>{children}</section>;
}

function ExerciseCard({ exercise, onSelect, recommended = false }) {
  return (
    <button onClick={() => onSelect(exercise)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#F1E2E9] bg-white text-left transition hover:-translate-y-0.5 hover:border-[#F4B5CB] hover:shadow-[0_8px_24px_rgba(243,59,125,0.09)] focus:outline-none focus:ring-2 focus:ring-[#F33B7D]/30">
      <div className="relative p-2">
        <ExerciseIllustration type={exercise.illustration} title={exercise.title} />
        {recommended && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#D94C83] shadow-sm"><LocalizedText text={"For you"} leading={""} trailing={""} /></span>}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-1">
        <div className="mb-1 flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[#B06D89]">{exercise.category.replace("-", " ")}</span>
          <span className="inline-flex items-center gap-1 text-[10px] text-[#927E88]"><Clock3 className="h-3 w-3" />{exercise.duration} <LocalizedText text={"min"} leading={""} trailing={""} /></span>
        </div>
        <h3 className="text-sm font-semibold text-[#3D2A33]">{exercise.title}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#8B7882]">{exercise.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-[10px] text-[#A18B95]">{exercise.level}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E0447D]"><LocalizedText text={"View"} leading={""} trailing={" "} /><ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" /></span>
        </div>
      </div>
    </button>
  );
}
function ExerciseDetail({ exercise, onClose, onSave, saving }) {
  const [minutes, setMinutes] = useState(exercise.duration || 10);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const handleSave = async () => {
    setSaveError("");
    try {
      await onSave(exercise, minutes);
      setSaved(true);
    } catch (error) {
      setSaveError(error?.response?.data?.message || error?.message || "Could not save this session. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-[#2D1722]/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={exercise.title}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-[#FFFCFD] shadow-2xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#F3E4EA] bg-[#FFFCFD]/95 px-5 py-3 backdrop-blur">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C16A8B]"><LocalizedText text={"Exercise details"} leading={""} trailing={""} /></p><h2 className="text-base font-semibold text-[#3D2A33]">{exercise.title}</h2></div>
          <button onClick={onClose} aria-label="Close exercise details" className="rounded-full p-2 text-[#8D7782] hover:bg-[#FFF0F5]"><X className="h-5 w-5" /></button>
        </div>
        <div className="space-y-4 p-4 sm:p-5">
          <ExerciseIllustration type={exercise.illustration} title={exercise.title} large />
          <div className="flex flex-wrap gap-2">
            {[`${exercise.duration} min`, exercise.level, exercise.equipment].map((tag) => <span key={tag} className="rounded-full bg-[#FFF0F5] px-3 py-1.5 text-[11px] font-medium text-[#B34E78]">{tag}</span>)}
            {(exercise.tags || []).map((tag) => <span key={tag} className="rounded-full bg-[#F5F1FA] px-3 py-1.5 text-[11px] text-[#766A87]">{tag}</span>)}
          </div>
          <p className="text-sm leading-6 text-[#786773]">{exercise.summary}</p>

          <section className="space-y-2 rounded-2xl border border-[#F1E2E9] bg-white p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#493640]"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF0F5]"><Play className="h-4 w-4 text-[#F33B7D]" /></span> <LocalizedText text={"Watch the exercise"} leading={""} trailing={""} /></div>
              <span className="rounded-full bg-[#F7F3FB] px-2.5 py-1 text-[10px] font-medium text-[#766A87]"><LocalizedText text={"Video guide"} leading={""} trailing={""} /></span>
            </div>
            {exercise.video?.id ? (
              <>
                <div className="aspect-video overflow-hidden rounded-xl bg-[#24151D] shadow-inner">
                  <iframe
                    title={exercise.video.title || `${exercise.title} demonstration`}
                    src={`https://www.youtube-nocookie.com/embed/${exercise.video.id}?rel=0`}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <a href={exercise.video.sourceUrl || `https://www.youtube.com/watch?v=${exercise.video.id}`} target="_blank" rel="noreferrer" className="inline-flex text-[11px] font-medium text-[#D94C83] underline underline-offset-2"><LocalizedText text={"Open original video"} leading={""} trailing={""} /></a>
              </>
            ) : (
              <div className="rounded-xl bg-[#FFF7FA] p-4">
                <p className="text-xs leading-5 text-[#786773]"><LocalizedText text={"A video for this movement is not available right now."} leading={""} trailing={""} /></p>
                <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${exercise.title} exercise demonstration`)}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-[11px] font-semibold text-[#D94C83] underline underline-offset-2"><LocalizedText text={"Find a demonstration video"} leading={""} trailing={""} /></a>
              </div>
            )}
          </section>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 ring-1 ring-[#F1E4E9]">
              <h3 className="mb-2 text-xs font-semibold text-[#493640]"><LocalizedText text={"How to do it"} leading={""} trailing={""} /></h3>
              <ol className="space-y-2">{exercise.steps.map((step, index) => <li key={step} className="flex gap-2 text-xs leading-5 text-[#786773]"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FDE8EF] text-[10px] font-bold text-[#D94C83]">{index + 1}</span>{step}</li>)}</ol>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl bg-[#F7F3FB] p-4"><h3 className="mb-1 text-xs font-semibold text-[#625477]"><LocalizedText text={"Make it easier"} leading={""} trailing={""} /></h3><p className="text-xs leading-5 text-[#786F86]">{exercise.modifications}</p></div>
              <div className="rounded-2xl bg-[#FFF4F1] p-4"><h3 className="mb-1 text-xs font-semibold text-[#A65C50]"><LocalizedText text={"Keep in mind"} leading={""} trailing={""} /></h3><p className="text-xs leading-5 text-[#896F6A]">{exercise.caution}</p></div>
            </div>
          </div>
          {exercise.source && <p className="text-[10px] text-[#9A8791]"><LocalizedText text={"Guidance:"} leading={""} trailing={" "} /><a className="text-[#D94C83] underline" href={exercise.source.url} target="_blank" rel="noreferrer">{exercise.source.name}</a></p>}
          <div className="rounded-2xl border border-[#F1E2E9] bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><h3 className="text-sm font-semibold text-[#493640]"><LocalizedText text={"Log this session"} leading={""} trailing={""} /></h3><p className="text-[11px] text-[#9A8791]"><LocalizedText text={"Record it after you finish."} leading={""} trailing={""} /></p></div>
              <div className="flex items-center gap-2">
                <input type="number" min="1" max="240" value={minutes} onChange={(event) => setMinutes(event.target.value)} aria-label="Minutes completed" className="w-20 rounded-xl border border-[#EADAE2] px-3 py-2 text-sm text-[#493640] outline-none focus:border-[#F33B7D]" />
                <span className="text-xs text-[#8B7882]"><LocalizedText text={"min"} leading={""} trailing={""} /></span>
              </div>
            </div>
            {saveError && <p role="alert" className="mt-2 text-[11px] text-red-600">{saveError}</p>}
            <button disabled={saving || saved} onClick={handleSave} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F33B7D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#DB2E6C] disabled:cursor-not-allowed disabled:opacity-60">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <CheckCircle2 className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
              {saved ? "Session saved" : saving ? "Saving…" : "Save completed session"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function ExercisePage() {
  const [view, setView] = useState("explore");
  const [data, setData] = useState(null);
  const [sessionsData, setSessionsData] = useState({ sessions: [], totalMinutes: 0 });
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadLibrary = async (selectedCategory = category) => {
    try {
      setLoading(true);
      setError("");
      const result = await getExerciseLibrary(selectedCategory);
      setData(result);
    } catch (err) {
      setError(err?.response?.data?.message || "Exercise library could not be loaded.");
    } finally {
      setLoading(false);
    }
  };

  const loadSessions = async () => {
    try {
      const result = await getExerciseSessions();
      setSessionsData(result || { sessions: [], totalMinutes: 0 });
    } catch (err) {
      setError(err?.response?.data?.message || "Activity history could not be loaded.");
    }
  };

  useEffect(() => { loadLibrary("all"); loadSessions(); }, []);

  const exercises = data?.exercises || [];
  const visibleExercises = useMemo(() => exercises.filter((item) => {
    const term = search.trim().toLowerCase();
    return !term || `${item.title} ${item.category} ${item.summary} ${(item.tags || []).join(" ")}`.toLowerCase().includes(term);
  }), [exercises, search]);

  const handleCategory = (next) => {
    setCategory(next);
    setSearch("");
    loadLibrary(next);
  };
  const handleSave = async (exercise, minutes) => {
    const value = Number(minutes);
    if (!Number.isFinite(value) || value < 1 || value > 240) throw new Error("Enter a duration between 1 and 240 minutes.");
    try {
      setSaving(true);
      await saveExerciseSession({ exerciseId: exercise.id, minutes: value });
      await loadSessions();
    } finally {
      setSaving(false);
    }
  };

  const context = data?.context || {};
  const activePregnancy = Boolean(context.pregnancy);
  const trimesterLabel = context.pregnancy?.trimester ? `${context.pregnancy.trimester}${context.pregnancy.trimester === 1 ? "st" : context.pregnancy.trimester === 2 ? "nd" : "rd"} trimester` : "";

  return (
    <PageLayout title="Exercise" subtitle="Simple movement ideas for your body and your day.">
      <div className="mx-auto w-full min-w-0 max-w-6xl space-y-5 pb-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C16A8B]"><LocalizedText text={"Flora movement"} leading={""} trailing={""} /></p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-[#3D2A33]"><LocalizedText text={"Move in a way that feels good"} leading={""} trailing={""} /></h1>
            <p className="mt-1 max-w-xl text-xs leading-5 text-[#8F7A85]"><LocalizedText text={"Browse short routines, learn each movement and keep a simple activity record."} leading={""} trailing={""} /></p>
          </div>
          <div className="flex rounded-xl border border-[#F1E2E9] bg-white p-1">
            <button onClick={() => setView("explore")} className={`rounded-lg px-3 py-2 text-xs font-semibold ${view === "explore" ? "bg-[#F33B7D] text-white" : "text-[#8A7480] hover:bg-[#FFF0F5]"}`}><LocalizedText text={"Explore"} leading={""} trailing={""} /></button>
            <button onClick={() => { setView("activity"); loadSessions(); }} className={`rounded-lg px-3 py-2 text-xs font-semibold ${view === "activity" ? "bg-[#F33B7D] text-white" : "text-[#8A7480] hover:bg-[#FFF0F5]"}`}><LocalizedText text={"My activity"} leading={""} trailing={""} /></button>
          </div>
        </div>

        {activePregnancy && (
          <div className="flex items-start gap-3 rounded-2xl border border-[#F2DCE7] bg-[#FFF3F7] p-3.5">
            <Baby className="mt-0.5 h-5 w-5 shrink-0 text-[#D94C83]" />
            <div><p className="text-xs font-semibold text-[#87415F]"><LocalizedText text={"Pregnancy mode · Week"} leading={""} trailing={" "} />{context.pregnancy.currentWeek || "—"} · {trimesterLabel}</p><p className="mt-1 text-[11px] leading-5 text-[#936D7D]">{context.clinicalReviewNeeded ? "Your profile includes a condition that needs individual exercise advice. Flora has paused exercise suggestions until you discuss activity with your maternity clinician." : "Flora prioritizes gentle, pregnancy-aware options. Please confirm your activity plan with your maternity clinician before starting."}</p></div>
          </div>
        )}
{view === "explore" ? (
          <>
            {!activePregnancy && context.category === "pcos" && <div className="rounded-xl bg-[#F7F3FB] px-3.5 py-3 text-[11px] leading-5 text-[#746987]"><LocalizedText text={"PCOS-friendly movement ideas are prioritized from your profile. Exercise can support general health but is not a treatment by itself."} leading={""} trailing={""} /></div>}
            {error && <Panel><p role="alert" className="text-xs text-red-600">{error}</p><button onClick={() => loadLibrary(category)} className="mt-2 text-xs font-semibold text-[#D94C83]"><LocalizedText text={"Try again"} leading={""} trailing={""} /></button></Panel>}
            {!loading && data?.recommended?.length > 0 && category === "all" && (
              <section className="space-y-3">
                <div><h2 className="text-sm font-semibold text-[#493640]"><LocalizedText text={"Recommended for you"} leading={""} trailing={""} /></h2><p className="mt-0.5 text-[11px] text-[#9A8791]"><LocalizedText text={"A few easy options selected from your profile."} leading={""} trailing={""} /></p></div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {data.recommended.slice(0, 4).map((item) => <ExerciseCard key={item.id} exercise={item} recommended onSelect={setSelected} />)}
                </div>
              </section>
            )}

            <Panel className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div><h2 className="text-sm font-semibold text-[#493640]"><LocalizedText text={"Explore exercises"} leading={""} trailing={""} /></h2><p className="mt-0.5 text-[11px] text-[#9A8791]"><LocalizedText text={"Choose a category or search for a movement."} leading={""} trailing={""} /></p></div>
                <div className="relative w-full sm:w-56"><Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#B69BA8]" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search exercises" className="w-full rounded-xl border border-[#EFE0E7] bg-[#FFFCFD] py-2 pl-9 pr-3 text-xs text-[#493640] outline-none focus:border-[#F33B7D]" /></div>
              </div>
              <div className="flex min-w-0 gap-2 overflow-x-auto pb-1">
                {[{id:"all",label:"All"} , ...(data?.categories || [])].map((item) => {
                  const Icon = categoryIcons[item.id] || Activity;
                  return <button key={item.id} onClick={() => handleCategory(item.id)} className={`shrink-0 rounded-full px-3 py-2 text-[11px] font-semibold transition ${category === item.id ? "bg-[#F33B7D] text-white" : "bg-[#FFF2F6] text-[#936C7E] hover:bg-[#FCE2EB]"}`}>{item.id !== "all" && <Icon className="mr-1 inline h-3.5 w-3.5" />}{item.label}</button>;
                })}
              </div>
              {context.clinicalReviewNeeded ? <div className="rounded-xl bg-[#FFF8F5] px-4 py-8 text-center"><ShieldCheck className="mx-auto h-7 w-7 text-[#D98A78]" /><p className="mt-2 text-sm font-semibold text-[#76534E]"><LocalizedText text={"Personal guidance needed"} leading={""} trailing={""} /></p><p className="mx-auto mt-1 max-w-md text-xs leading-5 text-[#9A7770]"><LocalizedText text={"Please ask your maternity clinician which activities are appropriate for you. Flora will not suggest a routine based on this profile until you have individualized guidance."} leading={""} trailing={""} /></p></div> : loading ? <div className="flex items-center justify-center gap-2 py-12 text-xs text-[#9A8791]"><Loader2 className="h-4 w-4 animate-spin text-[#F33B7D]" /><LocalizedText text={"Loading exercises…"} leading={""} trailing={""} /></div> : visibleExercises.length ? (
                <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleExercises.map((item) => <ExerciseCard key={item.id} exercise={item} onSelect={setSelected} />)}
                </div>
              ) : <div className="rounded-xl bg-[#FFFAFC] py-10 text-center"><p className="text-sm font-semibold text-[#6D5964]"><LocalizedText text={"No exercises found"} leading={""} trailing={""} /></p><p className="mt-1 text-xs text-[#A18B95]"><LocalizedText text={"Try another category or search term."} leading={""} trailing={""} /></p></div>}
            </Panel>

            <div className="flex items-start gap-2 rounded-xl bg-[#F8F5FA] px-3.5 py-3 text-[10px] leading-5 text-[#82778D]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A83B1]" /><p><LocalizedText text={"Exercise suggestions are educational, not medical advice. If you are pregnant, recently gave birth, have a health condition or injury, check with your healthcare professional before starting. Stop if you feel pain, dizzy or unwell."} leading={""} trailing={" "} /><a className="font-semibold text-[#D94C83] underline" href="https://www.who.int/initiatives/behealthy/physical-activity/" target="_blank" rel="noreferrer"><LocalizedText text={"WHO activity guidance"} leading={""} trailing={""} /></a> · <a className="font-semibold text-[#D94C83] underline" href="https://www.acog.org/womens-health/faqs/exercise-during-pregnancy" target="_blank" rel="noreferrer"><LocalizedText text={"Pregnancy exercise guidance"} leading={""} trailing={""} /></a>.</p></div>
          </>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Panel><p className="text-[11px] font-medium text-[#967E8A]"><LocalizedText text={"Minutes logged · last 7 days"} leading={""} trailing={""} /></p><div className="mt-1 flex items-end gap-2"><span className="text-3xl font-semibold text-[#3D2A33]">{sessionsData.totalMinutes || 0}</span><span className="pb-1 text-xs text-[#A18B95]"><LocalizedText text={"minutes"} leading={""} trailing={""} /></span></div></Panel>
              <Panel><p className="text-[11px] font-medium text-[#967E8A]"><LocalizedText text={"Sessions completed"} leading={""} trailing={""} /></p><div className="mt-1 flex items-end gap-2"><span className="text-3xl font-semibold text-[#3D2A33]">{sessionsData.sessionCount || sessionsData.sessions?.length || 0}</span><span className="pb-1 text-xs text-[#A18B95]"><LocalizedText text={"sessions"} leading={""} trailing={""} /></span></div></Panel>
            </div>
            <Panel>
              <div className="mb-3 flex items-center justify-between"><div><h2 className="text-sm font-semibold text-[#493640]"><LocalizedText text={"Recent activity"} leading={""} trailing={""} /></h2><p className="mt-0.5 text-[11px] text-[#9A8791]"><LocalizedText text={"Your last 7 days"} leading={""} trailing={""} /></p></div><button onClick={loadSessions} className="text-[11px] font-semibold text-[#D94C83]"><LocalizedText text={"Refresh"} leading={""} trailing={""} /></button></div>
              {sessionsData.sessions?.length ? <div className="divide-y divide-[#F3E7EC]">{sessionsData.sessions.map((session) => <div key={session._id} className="flex items-center justify-between gap-3 py-3"><div><p className="text-xs font-semibold text-[#55414C]">{session.exerciseTitle}</p><p className="mt-0.5 text-[10px] capitalize text-[#9A8791]">{session.category.replace("-", " ")} · {formatDate(session.completedAt)}</p></div><span className="rounded-full bg-[#FFF0F5] px-3 py-1.5 text-[11px] font-semibold text-[#C24C7A]">{session.minutes} <LocalizedText text={"min"} leading={""} trailing={""} /></span></div>)}</div> : <div className="rounded-xl bg-[#FFFAFC] py-10 text-center"><Activity className="mx-auto h-7 w-7 text-[#E5A6BE]" /><p className="mt-2 text-sm font-semibold text-[#6D5964]"><LocalizedText text={"No activity logged yet"} leading={""} trailing={""} /></p><p className="mt-1 text-xs text-[#A18B95]"><LocalizedText text={"Complete an exercise and save it to see your activity here."} leading={""} trailing={""} /></p><button onClick={() => setView("explore")} className="mt-3 text-xs font-semibold text-[#D94C83]"><LocalizedText text={"Explore exercises"} leading={""} trailing={" "} /><ArrowRight className="inline h-3 w-3" /></button></div>}
            </Panel>
          </div>
        )}
      </div>
      {selected && <ExerciseDetail exercise={selected} onClose={() => setSelected(null)} onSave={handleSave} saving={saving} />}
    </PageLayout>
  );
}
