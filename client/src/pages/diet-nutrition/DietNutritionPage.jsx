import LocalizedText from "../../components/common/LocalizedText";
import { useEffect, useMemo, useState } from "react";
import { Activity, Apple, ArrowRight, Baby, BookOpen, CheckCircle2, HeartPulse, Loader2, Salad, ShieldCheck, Sparkles, Utensils } from "lucide-react";
import PageLayout from "../../layouts/PageLayout";
import { getPersonalizedDietaryRecommendations, getDietaryRecommendations } from "../../services/dietary.service";
import NutrientGuidance from "./NutrientGuidance";
import DietaryProgressSection from "./DietaryProgressSection";
import MealPlanSection, { estimateDailyCalories } from "./MealPlanSection";

const TABS = [
  { id: "overview", label: "Overview", icon: HeartPulse },
  { id: "meals", label: "Meal plan", icon: Utensils },
  { id: "nutrients", label: "Nutrients", icon: Apple },
  { id: "progress", label: "Progress", icon: Activity },
];

const shortCategory = (category) => category === "pcos" ? "PCOS nutrition" : category === "pregnancy" ? "Pregnancy nutrition" : "General women's nutrition";

function Panel({ children, className = "" }) {
  return <section className={`rounded-2xl border border-[#F3E3EA] bg-white p-4 shadow-[0_3px_12px_rgba(243,59,125,0.04)] sm:p-5 ${className}`}>{children}</section>;
}

export default function DietNutritionPage() {
  const [tab, setTab] = useState("overview");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [trimester, setTrimester] = useState(1);
  const [trimesterRecommendations, setTrimesterRecommendations] = useState([]);

  useEffect(() => {
    let active = true;
    getPersonalizedDietaryRecommendations()
      .then((result) => { if (active) { setData(result); setTrimester(result?.pregnancy?.trimester || 1); } })
      .catch((err) => { if (active) setError(err?.response?.data?.message || "Your nutrition plan could not be loaded."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (data?.category !== "pregnancy") return;
    let active = true;
    getDietaryRecommendations("pregnancy", trimester)
      .then((items) => { if (active) setTrimesterRecommendations(items); })
      .catch(() => { if (active) setTrimesterRecommendations([]); });
    return () => { active = false; };
  }, [data?.category, trimester]);

  const category = data?.category || "general";
  const pregnancy = data?.pregnancy || null;
  const profile = data?.profileContext || {};
  const calorieEstimate = useMemo(() => estimateDailyCalories(profile, pregnancy), [profile, pregnancy]);
  const recommendation = trimesterRecommendations[0] || data?.recommendations?.[0] || null;
  const topFoods = (recommendation?.foodsToInclude || []).slice(0, 3);
  const nutrientNames = (recommendation?.nutrients || []).slice(0, 4).map((item) => item.name);

  return (
    <PageLayout title="Diet & Nutrition" subtitle="Pakistani food guidance shaped around your health needs.">
      <div className="mx-auto w-full min-w-0 max-w-6xl space-y-5 pb-8">
        {!loading && (
          <div className="flex justify-end">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF0F5] px-3 py-2 text-xs font-semibold capitalize text-[#C34D7B]"><span className="h-2 w-2 rounded-full bg-[#E65A91]" />{shortCategory(category)}</span>
          </div>
        )}

        <nav aria-label="Diet and nutrition sections" className="flex w-full min-w-0 gap-1 overflow-x-auto rounded-2xl border border-[#F2E3EA] bg-white p-1.5">
          {TABS.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setTab(id)} className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${tab === id ? "bg-[#F33B7D] text-white shadow-sm" : "text-[#806B77] hover:bg-[#FFF3F7] hover:text-[#D83D78]"}`}><Icon className="h-4 w-4" />{label}</button>)}
        </nav>

        {loading ? <Panel><div className="flex items-center gap-2 py-8 text-sm text-[#A8849A]"><Loader2 className="h-5 w-5 animate-spin text-[#F33B7D]" /><LocalizedText text={"Preparing your nutrition plan…"} leading={""} trailing={""} /></div></Panel> : error ? <Panel><p role="alert" className="text-sm text-red-600">{error}</p><button onClick={() => window.location.reload()} className="mt-3 text-xs font-semibold text-[#D83D78]"><LocalizedText text={"Try again"} leading={""} trailing={""} /></button></Panel> : <>
          {tab === "overview" && <div className="space-y-4">
            <Panel className="overflow-hidden border-0 bg-gradient-to-br from-[#FFE1EC] via-[#FFD8E8] to-[#ECDEFF]">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="max-w-xl"><h2 className="font-display text-xl font-semibold text-[#4D3944]">{pregnancy ? `Pregnancy · Week ${pregnancy.currentWeek || "—"}` : category === "pcos" ? "Balanced nutrition for PCOS" : "Everyday nutrition for women"}</h2><p className="mt-1 text-xs leading-5 text-[#8F7482]">{recommendation?.overview || "Balanced meals with local foods can support your everyday health."}</p></div>
                <div className="min-w-[180px] rounded-2xl border border-white bg-white/90 p-3 shadow-sm"><p className="text-[11px] text-[#A8849A]"><LocalizedText text={"Estimated daily energy"} leading={""} trailing={""} /></p>{calorieEstimate ? <><p className="mt-1 text-2xl font-bold text-[#D83D78]">{calorieEstimate.low.toLocaleString()}–{calorieEstimate.high.toLocaleString()}</p><p className="text-[11px] font-medium text-[#806B77]"><LocalizedText text={"kcal / day"} leading={""} trailing={""} /></p><p className="mt-1 text-[10px] text-[#A08493]">{calorieEstimate.assumption}</p></> : <><p className="mt-1 text-sm font-semibold text-[#5E4653]"><LocalizedText text={"Complete your profile"} leading={""} trailing={""} /></p><a href="/profile/edit" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#D83D78]"><LocalizedText text={"Add age, height & weight"} leading={""} trailing={" "} /><ArrowRight className="h-3 w-3" /></a></>}</div>
              </div>
            </Panel>

            {profile.profileNeedsCompletion && <Panel className="flex flex-wrap items-center justify-between gap-3 bg-[#FFFAF2]"><div><p className="text-xs font-semibold text-[#8C6839]"><LocalizedText text={"Make your plan more personal"} leading={""} trailing={""} /></p><p className="mt-1 text-xs text-[#9A7B52]"><LocalizedText text={"Add your height, weight, allergies and health conditions to your profile."} leading={""} trailing={""} /></p></div><a href="/profile/edit" className="rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#A06C3B] shadow-sm"><LocalizedText text={"Update profile"} leading={""} trailing={""} /></a></Panel>}

            <div className="grid gap-3 sm:grid-cols-2">
              <Panel><div className="flex items-center gap-2"><Salad className="h-4 w-4 text-[#D94B83]" /><h3 className="text-sm font-semibold text-[#513C48]"><LocalizedText text={"Foods to include"} leading={""} trailing={""} /></h3></div><ul className="mt-3 space-y-2">{topFoods.length ? topFoods.map((food, i) => <li key={i} className="flex gap-2 text-xs leading-5 text-[#806B77]"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#69A77E]" />{food}</li>) : <li className="text-xs text-[#806B77]"><LocalizedText text={"Balanced meals with pulses, vegetables, fruit and protein."} leading={""} trailing={""} /></li>}</ul></Panel>
              <Panel><div className="flex items-center gap-2"><Apple className="h-4 w-4 text-[#7664A7]" /><h3 className="text-sm font-semibold text-[#513C48]"><LocalizedText text={"Nutrients to focus on"} leading={""} trailing={""} /></h3></div><div className="mt-3 flex flex-wrap gap-2">{(nutrientNames.length ? nutrientNames : ["Iron", "Calcium", "Folate", "Protein"]).map((name) => <span key={name} className="rounded-full bg-[#F5F0FF] px-3 py-1.5 text-[11px] font-medium text-[#7664A7]">{name}</span>)}</div><button onClick={() => setTab("nutrients")} className="mt-3 text-xs font-semibold text-[#D83D78]"><LocalizedText text={"View daily guidance →"} leading={""} trailing={""} /></button></Panel>
            </div>

            {pregnancy && <Panel className="flex items-center gap-3"><span className="rounded-xl bg-[#EEF8F0] p-2 text-[#43865A]"><Baby className="h-5 w-5" /></span><div className="min-w-0 flex-1"><p className="text-sm font-semibold text-[#513C48]"><LocalizedText text={"Trimester"} leading={""} trailing={" "} />{pregnancy.trimester} <LocalizedText text={"recommendations"} leading={""} trailing={""} /></p><p className="mt-0.5 text-xs text-[#8F7482]"><LocalizedText text={"Your meal plan and nutrient guide follow your current pregnancy stage."} leading={""} trailing={""} /></p></div><button onClick={() => setTab("meals")} className="text-xs font-semibold text-[#D83D78]"><LocalizedText text={"View plan"} leading={""} trailing={""} /></button></Panel>}
            <Panel><div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold text-[#513C48]"><LocalizedText text={"Your meal plan is ready"} leading={""} trailing={""} /></p><p className="mt-1 text-xs text-[#8F7482]"><LocalizedText text={"See portions and estimated calories for familiar Pakistani meals."} leading={""} trailing={""} /></p></div><button onClick={() => setTab("meals")} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F33B7D] px-3 py-2 text-xs font-semibold text-white"><LocalizedText text={"Meal plan"} leading={""} trailing={" "} /><ArrowRight className="h-3 w-3" /></button></div></Panel>
            <p className="text-[10px] leading-4 text-[#A58D9A]"><LocalizedText text={"Flora provides educational food guidance. It does not diagnose deficiencies or replace a dietitian or clinician. Common concerns in Pakistan include iron-deficiency anaemia and low vitamin D; testing is needed to confirm an individual deficiency."} leading={""} trailing={""} /></p>
          </div>}

          {tab === "meals" && <div className="space-y-4">
            {pregnancy && <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#EEF8F0] px-3 py-2.5 text-xs text-[#43865A]"><span className="font-semibold"><LocalizedText text={"Current stage: trimester"} leading={""} trailing={" "} />{pregnancy.trimester} <LocalizedText text={"· week"} leading={""} trailing={" "} />{pregnancy.currentWeek}</span><span><LocalizedText text={"Pregnancy-safe preparation guidance included"} leading={""} trailing={""} /></span></div>}
            <MealPlanSection category={category} allergies={profile.allergies || []} conditions={profile.medicalConditions || []} pregnancy={pregnancy} />
            <Panel><p className="text-xs font-semibold text-[#513C48]"><LocalizedText text={"Why these meals?"} leading={""} trailing={""} /></p><p className="mt-1 text-xs leading-5 text-[#8F7482]">{(data?.personalizationNotes || []).slice(0, 2).join(" ") || "Meal suggestions use your health category and foods commonly available in Pakistan."}</p>{profile.allergies?.length > 0 && <p className="mt-2 text-[11px] text-[#A05B7A]"><LocalizedText text={"Allergies considered:"} leading={""} trailing={" "} />{profile.allergies.join(", ")}<LocalizedText text={". Always check ingredient labels and preparation."} leading={""} trailing={""} /></p>}</Panel>
          </div>}

          {tab === "nutrients" && <div className="space-y-3"><div><h2 className="text-lg font-semibold text-[#3D2A33]"><LocalizedText text={"Daily nutrient guide"} leading={""} trailing={""} /></h2><p className="mt-1 text-xs text-[#A8849A]"><LocalizedText text={"Recommended intake and local food sources for your life stage."} leading={""} trailing={""} /></p></div><NutrientGuidance pregnant={Boolean(pregnancy)} age={profile.age} /></div>}

          {tab === "progress" && <div className="space-y-3"><div><h2 className="text-lg font-semibold text-[#3D2A33]"><LocalizedText text={"Weekly health check-in"} leading={""} trailing={""} /></h2><p className="mt-1 text-xs text-[#A8849A]"><LocalizedText text={"A supporting feature to record weight and glucose trends."} leading={""} trailing={""} /></p></div><DietaryProgressSection pregnancy={pregnancy} /></div>}
        </>}
        <div className="flex items-start gap-2 rounded-xl bg-[#F33B7D] p-3 text-[10px] leading-4 text-white/90">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white" />
          <p><LocalizedText text={"Calories are estimates, not a prescribed target. Individual needs vary with activity, body composition, pregnancy and health conditions. Follow your healthcare professional's advice for medical nutrition and glucose targets."} leading={""} trailing={""} /></p>
        </div>
      </div>
    </PageLayout>
  );
}