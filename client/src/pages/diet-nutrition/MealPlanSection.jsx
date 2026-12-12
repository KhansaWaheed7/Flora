import LocalizedText from "../../components/common/LocalizedText";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Apple, ArrowRightLeft, Coffee, Loader2, Moon, RefreshCw, Sun, Utensils } from "lucide-react";
import { getPersonalizedMealPlan } from "../../services/dietary.service";

export function estimateDailyCalories(profile, pregnancy) {
  const { age, heightCm, weightKg } = profile || {};
  if (!age || age < 18 || !heightCm || !weightKg) return null;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  const pregnancyAddition = pregnancy?.trimester === 2 ? 340 : pregnancy?.trimester === 3 ? 450 : 0;
  return { low: Math.round((bmr * 1.2 + pregnancyAddition) / 50) * 50, high: Math.round((bmr * 1.2 + pregnancyAddition + 150) / 50) * 50, assumption: "Low activity estimate; actual needs vary with activity and clinical advice." };
}

const ICONS = { Breakfast: Coffee, Lunch: Sun, Snack: Apple, Dinner: Moon };
const nutritionLine = (nutrition = {}) => `${Math.round(nutrition.calories || 0)} kcal · ${Number(nutrition.protein || 0).toFixed(1)} g protein`;

export default function MealPlanSection() {
  const [mealPlan, setMealPlan] = useState(null);
  const [selection, setSelection] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (refresh = false) => {
    refresh ? setRefreshing(true) : setLoading(true);
    setError("");
    try {
      const result = await getPersonalizedMealPlan({ refresh });
      setMealPlan(result);
      setSelection({});
    } catch (err) { setError(err?.response?.data?.message || "Meal suggestions could not be loaded."); }
    finally { setLoading(false); setRefreshing(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const chosen = useMemo(() => (mealPlan?.plan || []).map((slot) => {
    const index = selection[slot.type] ?? 0;
    return { ...slot, selected: slot.options?.[index] || null, selectedIndex: index };
  }), [mealPlan, selection]);
  const totalCalories = chosen.reduce((sum, slot) => sum + Number(slot.selected?.nutrition?.calories || 0), 0);

  if (loading) return <div className="rounded-2xl border border-[#F4DFE8] bg-white p-8 text-center text-xs text-[#A8849A]"><Loader2 className="mx-auto mb-2 h-5 w-5 animate-spin text-[#D94B83]" />Preparing meal suggestions…</div>;
  if (error) return <div className="rounded-2xl border border-[#F4DFE8] bg-white p-5 text-xs text-[#A05B7A]">{error}<button onClick={() => load()} className="ml-2 font-semibold text-[#D83D78]">Try again</button></div>;

  return <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F6C9DA] bg-gradient-to-br from-[#FFDDEA] via-[#FFD3E4] to-[#E9D9FF] p-4 shadow-[0_6px_18px_rgba(243,59,125,0.08)]">
      <div><h2 className="text-lg font-semibold text-[#493540]"><LocalizedText text={"Meal ideas from your food profile"} leading={""} trailing={""} /></h2><p className="mt-1 text-xs text-[#7A5F6E]"><LocalizedText text={"Choose a different option for each meal or refresh the suggestions."} leading={""} trailing={""} /></p></div>
      <div className="flex items-center gap-2"><div className="rounded-xl border border-white bg-white/95 px-3 py-2 shadow-sm"><p className="text-[11px] text-[#A8849A]">Selected options · estimate</p><p className="text-lg font-bold text-[#D83D78]">{totalCalories.toLocaleString()} kcal</p></div><button type="button" onClick={() => load(true)} disabled={refreshing} className="inline-flex items-center gap-1.5 rounded-xl bg-[#D83D78] px-3 py-3 text-xs font-semibold text-white shadow-sm disabled:opacity-60"><RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} /><span className="hidden sm:inline">New ideas</span></button></div>
    </div>

    <div className="grid gap-4 md:grid-cols-2">
      {chosen.map((slot) => {
        const Icon = ICONS[slot.type] || Utensils;
        const item = slot.selected;
        return <section key={slot.type} className="rounded-2xl border border-[#F4E5EC] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2"><div className="flex items-center gap-2"><span className="rounded-xl bg-[#FFF0F5] p-2 text-[#D94B83]"><Icon className="h-4 w-4" /></span><h3 className="text-sm font-semibold text-[#513C48]">{slot.type}</h3></div><span className="rounded-full bg-[#F5F0FF] px-2.5 py-1 text-[10px] font-semibold text-[#7664A7]">{slot.options?.length || 0} options</span></div>
          {item ? <div className="mt-4">
            <div className="mb-3 overflow-hidden rounded-xl bg-[#FFF2F6]">
              {item.imageUrl ? <img src={item.imageUrl} alt={item.name} loading="lazy" decoding="async" className="h-60 w-full object-cover" onError={(event) => { if (!event.currentTarget.dataset.fallback) { event.currentTarget.dataset.fallback = "1"; event.currentTarget.src = "/food-placeholder.svg"; } else { event.currentTarget.style.display = "none"; } }} /> : <div className="flex h-40 items-center justify-center gap-2 text-xs text-[#C18AA2]"><Utensils className="h-5 w-5" />Photo coming soon</div>}
            </div>
            <h4 className="text-sm font-semibold text-[#513C48]">{item.name}</h4>
            {item.nameUr && <p dir="rtl" className="mt-0.5 text-xs text-[#A08493]">{item.nameUr}</p>}
            <p className="mt-1 text-xs text-[#8F7482]">{item.portion}</p>
            <p className="mt-2 text-[11px] font-semibold text-[#C34D7B]">{nutritionLine(item.nutrition)}</p>
            {(slot.options || []).length > 1 && <div className="mt-3 space-y-2"><label className="block text-[11px] font-semibold text-[#806B77]">Choose another option<select value={slot.selectedIndex} onChange={(event) => setSelection((current) => ({ ...current, [slot.type]: Number(event.target.value) }))} className="mt-1 w-full rounded-xl border border-[#F2C9DA] bg-[#FFF5F8] px-3 py-2.5 text-xs font-medium text-[#C34D7B] outline-none focus:border-[#D94B83]">{slot.options.map((option, index) => <option key={option._id || `${option.name}-${index}`} value={index}>{option.name} · {Math.round(option.nutrition?.calories || 0)} kcal</option>)}</select></label><button type="button" onClick={() => setSelection((current) => ({ ...current, [slot.type]: (slot.selectedIndex + 1) % slot.options.length }))} className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2C9DA] bg-white px-3 py-2 text-[11px] font-semibold text-[#C34D7B] hover:bg-[#FFF5F8]"><ArrowRightLeft className="h-3.5 w-3.5" /> Change this meal</button></div>}
          </div> : <p className="mt-4 text-xs text-[#A05B7A]">No catalog foods currently match this meal slot and the allergies saved in your profile.</p>}
        </section>;
      })}
    </div>
    <div className="rounded-2xl border border-[#F2E3EA] bg-white p-4"><div className="flex items-center gap-2"><Utensils className="h-4 w-4 text-[#D94B83]" /><h3 className="text-xs font-semibold text-[#513C48]">How suggestions are selected</h3></div><ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-5 text-[#8F7482]">{(mealPlan?.notes || []).map((note, index) => <li key={index}>{note}</li>)}</ul></div>
    <p className="text-[10px] leading-4 text-[#A58D9A]">Food choices are suggestions, not a prescribed diet. Calorie and nutrient values are approximate standard-serving estimates. Pregnancy and medical conditions may require individualized advice from your clinician or dietitian.</p>
  </div>;
}