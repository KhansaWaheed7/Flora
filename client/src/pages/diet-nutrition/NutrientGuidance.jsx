import LocalizedText from "../../components/common/LocalizedText";
import { Apple, Egg, Bone, HeartPulse, ShieldCheck, Sun } from "lucide-react";

const SOURCES = {
  iron: "Daal, chana, beans, meat, spinach; pair plant sources with guava, citrus or tomatoes.",
  calcium: "Milk, plain yogurt, cheese, calcium-fortified alternatives and small fish eaten with bones.",
  folate: "Palak and other leafy greens, lentils, beans, citrus fruit and fortified grains.",
  protein: "Eggs, daal, chana, beans, chicken, fish, milk and yogurt.",
  vitaminD: "Sunlight exposure, fortified milk and oily fish; food sources are limited.",
  vitaminB12: "Eggs, milk, yogurt, meat, chicken, fish and B12-fortified foods.",
};

export default function NutrientGuidance({ pregnant, age }) {
  const ageGroup = age != null && age < 19 ? "14–18" : age != null && age >= 51 ? "51+" : "19–50";
  const iron = pregnant ? "27 mg/day" : ageGroup === "14–18" ? "15 mg/day" : ageGroup === "51+" ? "8 mg/day" : "18 mg/day";
  const calcium = ageGroup === "14–18" ? "1,300 mg/day" : ageGroup === "51+" ? "1,200 mg/day" : "1,000 mg/day";
  const protein = pregnant ? "1.1 g/kg body weight/day" : ageGroup === "14–18" ? "0.85 g/kg body weight/day" : "0.8 g/kg body weight/day";
  const nutrients = [
    { key: "iron", name: "Iron", amount: iron, icon: HeartPulse, note: "Supports haemoglobin and oxygen transport." },
    { key: "calcium", name: "Calcium", amount: calcium, icon: Bone, note: "Supports bones, teeth, muscles and nerves." },
    { key: "folate", name: "Folate", amount: pregnant ? "600 mcg DFE/day" : "400 mcg DFE/day", icon: Apple, note: "Supports cell growth. Anyone who could become pregnant should discuss the separate 400 mcg/day folic-acid recommendation with their clinician." },
    { key: "protein", name: "Protein", amount: protein, icon: Egg, note: "Supports muscle and tissue maintenance; needs vary by body size and health." },
    { key: "vitaminD", name: "Vitamin D", amount: ageGroup === "51+" ? "800 IU/day" : "600 IU/day", icon: Sun, note: "Supports calcium absorption and bone health. Low vitamin D is a common concern in Pakistan; testing can confirm deficiency." },
    { key: "vitaminB12", name: "Vitamin B12", amount: pregnant ? "2.6 mcg/day" : "2.4 mcg/day", icon: Apple, note: "Supports nerve function and red blood cell formation. Intake can be low when animal or fortified foods are limited." },
  ];

  return (
    <section className="rounded-3xl border border-[#F4DFE8] bg-white p-5 shadow-[0_4px_14px_rgba(243,59,125,0.045)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#C16A8B]"><LocalizedText text={"Daily reference guide"} leading={""} trailing={""} /></p>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#3D2A33]"><LocalizedText text={"Four nutrients to keep in mind"} leading={""} trailing={""} /></h2>
          <p className="mt-1 text-sm text-[#967D8B]">{pregnant ? `Pregnancy reference values · age group ${ageGroup}.` : `General reference values · age group ${ageGroup}.`}</p>
        </div>
        <span className="rounded-full bg-[#FFF0F5] px-3 py-1.5 text-xs font-semibold text-[#C34D7B]">{pregnant ? "Pregnancy" : "General health"}</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {nutrients.map((item) => {
          const Icon = item.icon;
          return <article key={item.key} className="rounded-2xl bg-[#FFE4EB] p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#D94B83]"><Icon className="h-5 w-5" /></span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-semibold text-[#493640]">{item.name}</h3><span className="rounded-full bg-white/80 px-2.5 py-1 text-xs font-semibold text-[#7664A7]">{item.amount}</span></div>
                <p className="mt-1 text-xs leading-5 text-[#786773]">{item.note}</p>
                <p className="mt-2 text-xs leading-5 text-[#6F5965]"><span className="font-semibold text-[#D94C83]"><LocalizedText text={"Food sources:"} leading={""} trailing={""} /></span> {SOURCES[item.key]}</p>
              </div>
            </div>
          </article>;
        })}
      </div>
      <div className="mt-4 flex gap-2 rounded-xl bg-[#F7F4FF] p-3 text-xs leading-5 text-[#7664A7]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p><LocalizedText text={"Iron and vitamin D deficiency are important nutrition concerns in Pakistan; B12 and folate can also be low in some groups. These reference values do not diagnose a deficiency. Needs vary with age, lab results, medical conditions and pregnancy. Folate (DFE) is not the same unit as folic-acid supplement dose. Ask your clinician which prenatal supplement and dose are right for you; do not start high-dose supplements on your own."} leading={""} trailing={" "} /><span className="font-semibold"><LocalizedText text={"Reference sources:"} leading={""} trailing={""} /></span> <a className="underline" href="https://ods.od.nih.gov/factsheets/Pregnancy-HealthProfessional/" target="_blank" rel="noreferrer"><LocalizedText text={"NIH pregnancy nutrient guide"} leading={""} trailing={""} /></a>, <a className="underline" href="https://ods.od.nih.gov/factsheets/Iron-HealthProfessional/" target="_blank" rel="noreferrer"><LocalizedText text={"NIH iron guide"} leading={""} trailing={""} /></a> <LocalizedText text={"and"} leading={""} trailing={" "} /><a className="underline" href="https://www.ncbi.nlm.nih.gov/books/NBK562630/" target="_blank" rel="noreferrer"><LocalizedText text={"National Academies protein reference"} leading={""} trailing={""} /></a>.</p>
      </div>
    </section>
  );
}