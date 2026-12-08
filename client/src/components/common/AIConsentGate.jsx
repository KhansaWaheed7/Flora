import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldAlert, Sparkles } from "lucide-react";
import { getAIConsent, saveAIConsent } from "../../services/profile.service";
import { useLanguage } from "../../context/LanguageContext";

// Bump this version whenever the consent wording or AI data use changes materially.
const CONSENT_VERSION = "1.0";

const COPY = {
  en: {
    title: "Before you use AI features",
    subtitle: "Your consent is required to continue",
    intro: "Flora uses artificial intelligence (AI) in this module to generate information, analysis and suggestions based on the details you provide.",
    pointsTitle: "Please understand that:",
    points: [
      "The information you enter or upload may be processed by AI to provide the requested result.",
      "All AI-generated results are estimates or suggestions. They may be incorrect, incomplete or unsuitable for your situation and are not guaranteed to be 100% accurate.",
      "AI output is not a medical diagnosis or a substitute for advice, examination or treatment from a qualified healthcare professional.",
      "Do not make medical, medication, diet or treatment decisions based only on an AI-generated result. Verify important information with a qualified professional.",
      "Flora does not guarantee the accuracy or suitability of AI results and, to the extent permitted by applicable law, is not responsible for decisions made solely in reliance on them.",
    ],
    consent: "By selecting “I Agree & Continue”, you confirm that you have read and understood this notice, consent to the AI processing described above, and agree to use the results with appropriate caution.",
    agree: "I Agree & Continue",
    decline: "Decline and Go Back",
    required: "You must agree to this notice before using this AI feature.",
    privacy: "Please avoid submitting information that is not necessary for the feature.",
  },
  ur: {
    title: "AI فیچرز استعمال کرنے سے پہلے",
    subtitle: "جاری رکھنے کے لیے آپ کی رضامندی ضروری ہے",
    intro: "Flora اس ماڈیول میں آپ کی فراہم کردہ معلومات کی بنیاد پر جواب، تجزیہ اور تجاویز تیار کرنے کے لیے مصنوعی ذہانت (AI) استعمال کرتا ہے۔",
    pointsTitle: "براہِ کرم یہ باتیں سمجھ لیں:",
    points: [
      "آپ کی فراہم کردہ یا اپ لوڈ کردہ معلومات مطلوبہ نتیجہ تیار کرنے کے لیے AI کے ذریعے پراسیس کی جا سکتی ہیں۔",
      "AI سے تیار کردہ نتائج اندازے یا تجاویز ہوتے ہیں۔ یہ غلط، نامکمل یا آپ کی صورتحال کے لیے غیر موزوں ہو سکتے ہیں اور ان کی سو فیصد درستگی کی ضمانت نہیں ہے۔",
      "AI کا نتیجہ طبی تشخیص نہیں ہے اور نہ ہی کسی مستند طبی ماہر کے مشورے، معائنے یا علاج کا متبادل ہے۔",
      "صرف AI کے نتیجے کی بنیاد پر علاج، دوا، غذا یا صحت سے متعلق فیصلے نہ کریں۔ اہم معلومات کی تصدیق کسی مستند طبی ماہر سے کریں۔",
      "Flora، قابلِ اطلاق قانون کی اجازت کی حد تک، AI کے نتائج کی درستگی یا موزونیت کی ضمانت نہیں دیتا اور صرف ان نتائج پر انحصار کرتے ہوئے کیے گئے فیصلوں کی ذمہ داری قبول نہیں کرتا۔",
    ],
    consent: "“میں متفق ہوں اور جاری رکھیں” منتخب کر کے آپ تصدیق کرتے ہیں کہ آپ نے یہ اطلاع پڑھ اور سمجھ لی ہے، اوپر بیان کردہ AI پراسیسنگ کی رضامندی دیتے ہیں، اور نتائج کو احتیاط کے ساتھ استعمال کرنے سے اتفاق کرتے ہیں۔",
    agree: "میں متفق ہوں اور جاری رکھیں",
    decline: "متفق نہیں، واپس جائیں",
    required: "AI فیچر استعمال کرنے سے پہلے اس اطلاع سے اتفاق کرنا ضروری ہے۔",
    privacy: "براہِ کرم ایسی معلومات فراہم نہ کریں جو اس فیچر کے لیے ضروری نہیں ہیں۔",
  },
};

export default function AIConsentGate({ children, moduleKey }) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const isUrdu = language === "ur";
  const copy = isUrdu ? COPY.ur : COPY.en;
  const [accepted, setAccepted] = useState(false);
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    let active = true;
    getAIConsent()
      .then((consent) => {
        if (active) {
          const moduleConsent = consent.find((item) => item.module === moduleKey);
          setAccepted(moduleConsent?.version === CONSENT_VERSION);
        }
      })
      .catch((error) => {
        console.error("Unable to verify AI consent:", error);
        if (active) setAccepted(false);
      })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [moduleKey]);

  const handleAccept = async () => {
    setSaving(true);
    setSaveError("");
    try {
      await saveAIConsent(moduleKey, CONSENT_VERSION);
      setAccepted(true);
    } catch (error) {
      console.error("Unable to save AI consent:", error);
      setSaveError(isUrdu
        ? "آپ کی رضامندی محفوظ نہیں ہو سکی۔ براہِ کرم دوبارہ کوشش کریں۔"
        : "Your consent could not be saved. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (checking) return <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-white/80" aria-label="Loading consent status"><div className="h-9 w-9 animate-spin rounded-full border-4 border-[#F2DCE7] border-t-[#C94F83]" /></div>;
  if (accepted) return children;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center overflow-y-auto bg-[#241522]/65 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="flora-ai-consent-title"
      dir={isUrdu ? "rtl" : "ltr"}
    >
      <section className="my-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[#F2DCE7] bg-white shadow-2xl">
        <header className="relative bg-gradient-to-br from-[#FFF1F6] via-[#FFF8FB] to-[#F5F0FF] px-5 py-6 sm:px-8">
          <div className={`flex items-start gap-3 ${isUrdu ? "flex-row-reverse text-right" : "text-left"}`}>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#C64F83] shadow-sm">
              <ShieldAlert size={25} />
            </div>
            <div className="min-w-0 flex-1">
              <div className={`mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C64F83] ${isUrdu ? "flex-row-reverse" : ""}`}>
                <Sparkles size={14} /> Flora AI
              </div>
              <h2 id="flora-ai-consent-title" className="text-xl font-bold leading-snug text-[#493342] sm:text-2xl">
                {copy.title}
              </h2>
              <p className="mt-1 text-sm text-[#8B7181]">{copy.subtitle}</p>
            </div>
          </div>
        </header>

        <div className={`max-h-[58vh] overflow-y-auto px-5 py-5 sm:px-8 ${isUrdu ? "text-right" : "text-left"}`}>
          <p className="text-sm leading-7 text-[#594653]">{copy.intro}</p>
          <h3 className="mt-5 mb-3 text-sm font-bold text-[#493342]">{copy.pointsTitle}</h3>
          <ul className="space-y-3">
            {copy.points.map((point, index) => (
              <li key={index} className={`flex items-start gap-3 text-sm leading-6 text-[#675565] ${isUrdu ? "flex-row-reverse" : ""}`}>
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCEAF1] text-[11px] font-bold text-[#C64F83]">{index + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-2xl border border-[#F1DCE6] bg-[#FFF8FB] p-4">
            <p className="text-sm leading-7 text-[#654B5B]">{copy.consent}</p>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#987F8E]">{copy.privacy}</p>
          {saveError && <p role="alert" className="mt-3 text-sm font-medium text-red-600">{saveError}</p>}
        </div>

        <footer className={`flex flex-col-reverse gap-3 border-t border-[#F4E8EE] bg-[#FFFCFD] px-5 py-5 sm:flex-row sm:justify-end sm:px-8 ${isUrdu ? "sm:flex-row-reverse" : ""}`}>
          <button
            type="button"
            onClick={() => navigate("/dashboard", { replace: true })}
            className="rounded-xl border border-[#E9D9E2] px-5 py-3 text-sm font-semibold text-[#765F6D] transition hover:bg-[#FAF2F6]"
          >
            {copy.decline}
          </button>
          <button
            type="button"
            onClick={handleAccept}
            disabled={saving}
            className="rounded-xl bg-[#C94F83] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#C94F83]/20 transition hover:bg-[#B94376] focus:outline-none focus:ring-4 focus:ring-[#C94F83]/20"
          >
            {saving ? (isUrdu ? "محفوظ ہو رہا ہے..." : "Saving...") : copy.agree}
          </button>
        </footer>
      </section>
    </div>
  );
}
