import LocalizedText from "../../components/common/LocalizedText";
import { useMemo, useState } from "react";
import { Apple, ArrowRightLeft, Coffee, Moon, RefreshCw, Sun, Utensils } from "lucide-react";

const FOOD_IMAGES = {
  eggRoti: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85",
  oats: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=900&q=85",
  chilla: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
  paratha: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=900&q=85",
  daal: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
  chicken: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
  rice: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85",
  chana: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  fruit: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=85",
  yogurt: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
  nuts: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=900&q=85",
  fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85",
  khichri: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=85",
  vegetables: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85",
  smoothie: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=85",
};

const meal = (name, portion, kcal, image, ingredients = "") => ({ name, portion, kcal, image: FOOD_IMAGES[image] || FOOD_IMAGES.vegetables, ingredients });
const MENUS = {
  general: [
    { type: "Breakfast", icon: Coffee, options: [
      meal("Boiled egg, whole-wheat roti & guava", "1 egg + 1 medium roti + 1 small guava", 310, "eggRoti", "Egg, whole-wheat flour, guava"),
      meal("Milk daliya with almonds", "1 bowl daliya + 1 cup milk + 6 almonds", 360, "oats", "Daliya, milk, almonds"),
      meal("Besan chilla with mint yogurt", "2 small chillas + ½ cup plain yogurt", 340, "chilla", "Gram flour, onion, coriander, yogurt"),
      meal("Vegetable omelette with toast", "2 eggs + vegetables + 1 whole-wheat toast", 330, "eggRoti", "Egg, tomato, onion, spinach, bread"),
      meal("Banana yogurt oats bowl", "¾ cup yogurt + ⅓ cup oats + ½ banana", 320, "yogurt", "Plain yogurt, oats, banana"),
    ]},
    { type: "Lunch", icon: Sun, options: [
      meal("Masoor daal, roti, seasonal sabzi & raita", "1 cup daal + 1 roti + ½ cup sabzi + ½ cup raita", 520, "daal"),
      meal("Chicken salan, roti & kachumber", "1 palm-size chicken serving + 1 roti + salad", 490, "chicken"),
      meal("Chana pulao with cucumber raita", "1¼ cups pulao + ½ cup raita", 510, "rice"),
      meal("Rajma chawal with salad", "¾ cup rajma + ¾ cup rice + salad", 500, "daal"),
      meal("Grilled chicken rice bowl", "100 g chicken + ¾ cup rice + 1 cup vegetables", 480, "chicken"),
    ]},
    { type: "Snack", icon: Apple, options: [
      meal("Roasted chana & kinnow", "¼ cup chana + 1 kinnow", 190, "chana"),
      meal("Plain yogurt with seasonal fruit", "¾ cup yogurt + 1 small fruit", 180, "yogurt"),
      meal("Almonds and an apple", "15 g almonds + 1 small apple", 190, "nuts"),
      meal("Banana milk smoothie", "1 cup milk + ½ banana", 200, "smoothie"),
      meal("Guava with pumpkin seeds", "1 medium guava + 1 tbsp seeds", 160, "fruit"),
    ]},
    { type: "Dinner", icon: Moon, options: [
      meal("Moong daal khichri with raita", "1½ cups khichri + ½ cup raita", 450, "khichri"),
      meal("Grilled fish, roti & cooked vegetables", "100 g fish + 1 roti + 1 cup vegetables", 460, "fish"),
      meal("Chicken vegetable pulao with salad", "1¼ cups pulao + salad", 480, "rice"),
      meal("Lobia curry with roti", "1 cup lobia + 1 medium roti + salad", 440, "daal"),
      meal("Mixed vegetable and chicken stir-fry", "100 g chicken + 1½ cups vegetables + ½ cup rice", 430, "vegetables"),
    ]},
  ],
  pcos: [
    { type: "Breakfast", icon: Coffee, options: [
      meal("Vegetable omelette & whole-wheat roti", "2 eggs + 1 small roti + vegetables", 350, "eggRoti"),
      meal("Yogurt, oats, chia & guava", "¾ cup yogurt + ⅓ cup oats + 1 tsp chia + ½ guava", 330, "yogurt"),
      meal("Besan chilla with mint yogurt", "2 small chillas + ½ cup unsweetened yogurt", 340, "chilla"),
      meal("Boiled eggs with avocado-style vegetable toast", "2 eggs + 1 whole-wheat toast + cucumber", 320, "eggRoti"),
      meal("Savory oats with vegetables", "1 bowl oats + mixed vegetables + yogurt", 310, "oats"),
    ]},
    { type: "Lunch", icon: Sun, options: [
      meal("Chana daal, roti, salad & raita", "1 cup daal + 1 small roti + salad + ½ cup raita", 490, "daal"),
      meal("Chicken tikka, brown rice & vegetables", "100 g chicken + ¾ cup rice + 1 cup vegetables", 480, "chicken"),
      meal("Rajma with small rice serving & salad", "¾ cup rajma + ½ cup rice + salad", 470, "daal"),
      meal("Grilled fish with roti and salad", "100 g fish + 1 small roti + salad", 450, "fish"),
      meal("Mixed daal bowl with cucumber raita", "1 cup mixed daal + ½ cup raita + 1 small roti", 460, "daal"),
    ]},
    { type: "Snack", icon: Apple, options: [
      meal("Roasted chana", "⅓ cup", 170, "chana"),
      meal("Guava with 8 almonds", "1 medium guava + 8 almonds", 160, "fruit"),
      meal("Boiled egg and cucumber", "1 egg + cucumber", 100, "eggRoti"),
      meal("Plain yogurt with chia seeds", "¾ cup yogurt + 1 tsp chia", 150, "yogurt"),
      meal("Apple with a few walnuts", "1 small apple + 2 walnut halves", 170, "fruit"),
    ]},
    { type: "Dinner", icon: Moon, options: [
      meal("Grilled fish with roti and bhindi", "100 g fish + 1 small roti + 1 cup bhindi", 430, "fish"),
      meal("Chicken & vegetable salan with roti", "100 g chicken + 1 small roti + vegetables", 450, "chicken"),
      meal("Mixed bean salad with yogurt", "1 cup beans + vegetables + ½ cup yogurt", 420, "vegetables"),
      meal("Palak daal with roti and salad", "1 cup palak daal + 1 small roti + salad", 440, "daal"),
      meal("Chicken and vegetable soup with toast", "1 bowl soup + 1 whole-wheat toast", 400, "chicken"),
    ]},
  ],
  pregnancy: [
    { type: "Breakfast", icon: Coffee, options: [
      meal("Well-cooked egg, roti & pasteurized milk", "1 egg + 1 roti + 1 cup milk", 390, "eggRoti"),
      meal("Milk daliya with walnuts and banana", "1 bowl daliya + 1 cup milk + 2 walnuts + ½ banana", 420, "oats"),
      meal("Besan chilla with pasteurized yogurt", "2 small chillas + ¾ cup yogurt", 380, "chilla"),
      meal("Oats porridge with pasteurized milk", "1 bowl oats + 1 cup milk + fruit", 400, "oats"),
      meal("Egg bhurji with whole-wheat toast", "1–2 fully cooked eggs + 1 toast", 360, "eggRoti"),
    ]},
    { type: "Lunch", icon: Sun, options: [
      meal("Daal, roti, cooked spinach & raita", "1 cup daal + 1 roti + ½ cup cooked palak + ½ cup raita", 560, "daal"),
      meal("Fully cooked chicken pulao with vegetables", "1½ cups pulao with chicken + cooked vegetables", 570, "rice"),
      meal("Chana curry, roti & pasteurized yogurt", "1 cup chana + 1 roti + ½ cup yogurt", 550, "chana"),
      meal("Chicken yakhni rice with carrots", "1 bowl yakhni + ¾ cup rice + cooked carrots", 530, "chicken"),
      meal("Lobia curry with roti and cooked vegetables", "1 cup lobia + 1 roti + vegetables", 540, "daal"),
    ]},
    { type: "Snack", icon: Apple, options: [
      meal("Pasteurized yogurt and guava", "¾ cup yogurt + 1 guava", 210, "yogurt"),
      meal("Roasted chana and kinnow", "¼ cup chana + 1 kinnow", 190, "chana"),
      meal("Pasteurized milk and 2 dates", "1 cup milk + 2 dates", 220, "smoothie"),
      meal("Banana milk smoothie", "1 cup pasteurized milk + ½ banana", 230, "smoothie"),
      meal("Apple with a small handful of walnuts", "1 small apple + 2 walnut halves", 180, "fruit"),
    ]},
    { type: "Dinner", icon: Moon, options: [
      meal("Chicken khichri with pasteurized raita", "1½ cups khichri with chicken + ½ cup raita", 520, "khichri"),
      meal("Fully cooked low-mercury fish, rice & vegetables", "100 g fish + ¾ cup rice + vegetables", 500, "fish"),
      meal("Moong daal, roti & cooked mixed vegetables", "1 cup daal + 1 roti + 1 cup vegetables", 490, "daal"),
      meal("Chicken vegetable soup with rice", "1 bowl soup + ½–¾ cup rice", 480, "chicken"),
      meal("Chana pulao with pasteurized raita", "1¼ cups pulao + ½ cup raita", 510, "rice"),
    ]},
  ],
};

const PREGNANCY_STAGE_OPTIONS = {
  1: { Breakfast: [meal("Small bowl of daliya with pasteurized milk", "¾ bowl daliya + ¾ cup milk", 280, "oats"), meal("Well-cooked egg with toast and kinnow", "1 egg + 1 slice toast + 1 kinnow", 250, "eggRoti")], Lunch: [meal("Moong daal khichri with plain yogurt", "1¼ cups khichri + ½ cup yogurt", 430, "khichri")], Snack: [meal("Plain crackers with pasteurized yogurt", "2–3 crackers + ½ cup yogurt", 160, "yogurt")], Dinner: [meal("Chicken yakhni with rice and cooked carrots", "1 bowl yakhni + ¾ cup rice + carrots", 420, "chicken")] },
  2: { Breakfast: [meal("Egg bhurji, whole-wheat roti and milk", "1 egg + 1 roti + 1 cup milk", 410, "eggRoti")], Lunch: [meal("Palak daal, roti and raita", "1 cup palak daal + 1 roti + ½ cup raita", 560, "daal")], Snack: [meal("Milk smoothie with banana", "1 cup pasteurized milk + ½ banana", 240, "smoothie")], Dinner: [meal("Chicken and vegetable pulao with yogurt", "1½ cups pulao + ½ cup yogurt", 560, "rice")] },
  3: { Breakfast: [meal("Milk daliya with almonds", "¾ bowl daliya + ¾ cup milk + 4 almonds", 320, "oats")], Lunch: [meal("Small chicken roti roll with cooked vegetables", "1 small whole-wheat roll + ¾ cup vegetables", 440, "chicken")], Snack: [meal("Pasteurized yogurt with soft seasonal fruit", "¾ cup yogurt + ½ cup fruit", 180, "yogurt")], Dinner: [meal("Moong daal and vegetable khichri", "1¼ cups khichri + ½ cup raita", 440, "khichri")] },
};

const ALLERGY_TERMS = {
  milk: ["milk", "yogurt", "raita", "dairy"], dairy: ["milk", "yogurt", "raita", "dairy"], lactose: ["milk", "yogurt", "raita"],
  egg: ["egg", "omelette"], peanut: ["peanut"], nuts: ["almond", "walnut", "nuts"],
  wheat: ["roti", "wheat", "toast", "bread"], gluten: ["roti", "wheat", "toast", "bread"], fish: ["fish"], seafood: ["fish"],
};

const pickDifferent = (options, currentIndex) => {
  if (options.length < 2) return currentIndex || 0;
  const choices = options.map((_, index) => index).filter((index) => index !== currentIndex);
  return choices[Math.floor(Math.random() * choices.length)];
};

/* eslint-disable react-refresh/only-export-components */
export function estimateDailyCalories(profile, pregnancy) {
  const { age, heightCm, weightKg } = profile || {};
  if (!age || age < 18 || !heightCm || !weightKg) return null;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
  const pregnancyAddition = pregnancy?.trimester === 2 ? 340 : pregnancy?.trimester === 3 ? 450 : 0;
  return { low: Math.round((bmr * 1.2 + pregnancyAddition) / 50) * 50, high: Math.round((bmr * 1.2 + pregnancyAddition + 150) / 50) * 50, assumption: "Low activity estimate; actual needs vary with activity and clinical advice." };
}

export default function MealPlanSection({ category = "general", allergies = [], conditions = [], pregnancy }) {
  const basePlan = MENUS[category] || MENUS.general;
  const safePlan = useMemo(() => {
    const stageOptions = category === "pregnancy" ? (PREGNANCY_STAGE_OPTIONS[pregnancy?.trimester] || {}) : {};
    const terms = allergies.flatMap((allergy) => {
      const key = String(allergy).toLowerCase();
      const match = Object.keys(ALLERGY_TERMS).find((item) => key.includes(item));
      return match ? ALLERGY_TERMS[match] : [key];
    });
    const conditionText = conditions.join(" ").toLowerCase();
    const prioritizeIron = /anaemia|anemia|iron deficiency/.test(conditionText);
    const prioritizeGlucose = /diabetes|prediabetes|gestational diabetes/.test(conditionText);
    const prioritizeBloodPressure = /hypertension|high blood pressure/.test(conditionText);
    const score = (option) => {
      const value = `${option.name} ${option.ingredients}`.toLowerCase();
      return (prioritizeIron && /daal|chana|palak|spinach|meat|egg|beans/.test(value) ? 2 : 0)
        + (prioritizeGlucose && /whole-wheat|roti|oats|daal|chana|beans|vegetable|egg|chicken|fish|yogurt/.test(value) ? 2 : 0)
        + (prioritizeBloodPressure && /grilled|vegetable|daal|beans|fruit|yogurt/.test(value) ? 1 : 0);
    };
    return basePlan.map((item) => {
      const options = [...(stageOptions[item.type] || []), ...item.options]
        .filter((option) => !terms.some((term) => term && `${option.name} ${option.portion} ${option.ingredients}`.toLowerCase().includes(term)))
        .sort((a, b) => score(b) - score(a));
      return { ...item, options };
    });
  }, [basePlan, category, pregnancy?.trimester, allergies, conditions]);

  const [selection, setSelection] = useState({});
  const [planVersion, setPlanVersion] = useState(() => Math.floor(Math.random() * 1000));
  const selectedMeals = safePlan.map((item, index) => {
    const optionCount = Math.max(item.options.length, 1);
    const chosenIndex = Number.isInteger(selection[item.type]) ? selection[item.type] % optionCount : (index + planVersion) % optionCount;
    return { ...item, selectedIndex: chosenIndex, selected: item.options[chosenIndex] };
  });
  const totalCalories = selectedMeals.reduce((sum, item) => sum + (item.selected?.kcal || 0), 0);
  const hasMeals = selectedMeals.some((item) => item.selected);

  const changeMeal = (type, options, currentIndex) => {
    setSelection((current) => ({ ...current, [type]: pickDifferent(options, currentIndex) }));
  };
  const refreshPlan = () => {
    setPlanVersion(Math.floor(Math.random() * 1000));
    setSelection({});
  };

  return <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#F6C9DA] bg-gradient-to-br from-[#FFDDEA] via-[#FFD3E4] to-[#E9D9FF] p-4 shadow-[0_6px_18px_rgba(243,59,125,0.08)]">
      <div><h2 className="text-lg font-semibold text-[#493540]"><LocalizedText text={"Meals picked around your health profile"} leading={""} trailing={""} /></h2><p className="mt-1 text-xs text-[#7A5F6E]"><LocalizedText text={"Choose a different meal any time. Options are filtered for listed allergies and matched to your nutrition category."} leading={""} trailing={""} /></p></div>
      <div className="flex items-center gap-2">
        <div className="rounded-xl border border-white bg-white/95 px-3 py-2 shadow-sm"><p className="text-[11px] text-[#A8849A]"><LocalizedText text={"Selected meals · estimate"} leading={""} trailing={""} /></p><p className="text-lg font-bold text-[#D83D78]">{hasMeals ? `${totalCalories.toLocaleString()} kcal` : "—"}</p></div>
        <button type="button" onClick={refreshPlan} className="inline-flex items-center gap-1.5 rounded-xl bg-[#D83D78] px-3 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#BD3268]"><RefreshCw className="h-4 w-4" /><span className="hidden sm:inline"><LocalizedText text={"New plan"} leading={""} trailing={""} /></span></button>
      </div>
    </div>

    <div className="grid gap-4 md:grid-cols-2">
      {selectedMeals.map((item) => {
        const Icon = item.icon;
        const option = item.selected;
        return <section key={item.type} className="overflow-hidden rounded-2xl border border-[#F4E5EC] bg-white shadow-sm">
          <div className="flex items-center justify-between gap-2 px-4 pt-4"><div className="flex items-center gap-2"><span className="rounded-xl bg-[#FFF0F5] p-2 text-[#D94B83]"><Icon className="h-4 w-4" /></span><h3 className="text-sm font-semibold text-[#513C48]">{item.type}</h3></div><span className="rounded-full bg-[#F5F0FF] px-2.5 py-1 text-[10px] font-semibold text-[#7664A7]">{item.options.length} <LocalizedText text={"choices"} leading={""} trailing={""} /></span></div>
          {option ? <>
            <div className="relative mt-3 h-44 overflow-hidden bg-[#FFF6F9] sm:h-48"><img src={option.image} alt={option.name} loading="lazy" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.src = FOOD_IMAGES.vegetables; }} /><span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-[#D83D78] shadow-sm">~{option.kcal} <LocalizedText text={"kcal"} leading={""} trailing={""} /></span></div>
            <div className="p-4"><h4 className="text-sm font-semibold leading-5 text-[#513C48]">{option.name}</h4><p className="mt-1.5 text-xs leading-5 text-[#8F7482]">{option.portion}</p>
              <button type="button" onClick={() => changeMeal(item.type, item.options, item.selectedIndex)} disabled={item.options.length < 2} className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#F2C9DA] bg-[#FFF5F8] px-3 py-2 text-xs font-semibold text-[#C34D7B] transition hover:bg-[#FFE8F0] disabled:cursor-not-allowed disabled:opacity-50"><ArrowRightLeft className="h-3.5 w-3.5" /><LocalizedText text={"Change this meal"} leading={""} trailing={""} /></button>
            </div>
          </> : <div className="p-5 text-xs leading-5 text-[#A05B7A]"><LocalizedText text={"No suggestions match the allergies saved in your profile. Please review your allergy details or ask a dietitian for safe alternatives."} leading={""} trailing={""} /></div>}
        </section>;
      })}
    </div>

    <div className="rounded-2xl border border-[#F2E3EA] bg-white p-4"><div className="flex items-center gap-2"><Utensils className="h-4 w-4 text-[#D94B83]" /><h3 className="text-xs font-semibold text-[#513C48]"><LocalizedText text={"How meal suggestions are selected"} leading={""} trailing={""} /></h3></div><p className="mt-1.5 text-xs leading-5 text-[#8F7482]"><LocalizedText text={"Flora uses your nutrition category (general, PCOS or pregnancy), pregnancy trimester when applicable, and allergy/condition details available in your profile. The starting choices rotate, and you can replace each meal or generate another combination whenever you like."} leading={""} trailing={""} /></p></div>
    {category === "pregnancy" && <p className="rounded-xl bg-[#F7F4FF] p-3 text-[11px] leading-5 text-[#7664A7]">{pregnancy?.trimester === 1 ? "First trimester: smaller, more frequent meals may be easier if nausea affects appetite." : pregnancy?.trimester === 2 ? "Second trimester: include regular protein, iron- and calcium-rich foods as appetite and energy needs change." : "Third trimester: smaller meals may be more comfortable if you experience fullness or heartburn."} <LocalizedText text={"Pregnancy menu uses fully cooked foods and pasteurized dairy. Avoid raw/undercooked foods and high-mercury fish."} leading={""} trailing={""} /></p>}
    {category === "pcos" && <p className="rounded-xl bg-[#F7F4FF] p-3 text-[11px] leading-5 text-[#7664A7]"><LocalizedText text={"PCOS meals pair fibre-rich carbohydrates with protein. No single calorie target or restrictive diet is right for everyone with PCOS."} leading={""} trailing={""} /></p>}
    <p className="text-[10px] leading-4 text-[#A58D9A]"><LocalizedText text={"Calorie values are approximate estimates and vary by recipe, oil, portion and preparation. This sample menu is educational, not a prescribed diet. For pregnancy, diabetes, kidney disease or other medical needs, follow your clinician's individual advice."} leading={""} trailing={""} /></p>
  </div>;
}
