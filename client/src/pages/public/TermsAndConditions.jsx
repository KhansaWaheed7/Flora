import LocalizedText from "../../components/common/LocalizedText";
import React from "react";
import { Link } from "react-router-dom";
import FloraLogo from "../../components/common/Logo";
import { ArrowLeft, Shield, Calendar, Heart, Activity, Baby, MessageCircle, Apple, BookOpen, FileText, Bot, Award } from "lucide-react";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen w-full bg-white font-sans text-[#2B1620] antialiased">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&display=swap"
      />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#ffcfdf] bg-[#FFF5F7]/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <FloraLogo />
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full bg-[#EB6991] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-4px_rgba(235,105,145,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-4px_rgba(235,105,145,0.6)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <LocalizedText text={"Back to Home"} leading={""} trailing={" "} /></Link>
        </div>
      </header>

      {/* Content */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EB6991]/10 text-[#EB6991] text-sm font-medium mb-4">
              <Shield className="h-3.5 w-3.5" />
              <span><LocalizedText text={"Legal"} leading={""} trailing={""} /></span>
            </div>
            <h1 
              className="text-4xl font-semibold text-[#2B1620] sm:text-5xl"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <LocalizedText text={"Terms & Conditions"} leading={""} trailing={" "} /></h1>
            <p className="mt-2 text-[#5B4650]">
              <strong><LocalizedText text={"Effective Date:"} leading={""} trailing={""} /></strong> <LocalizedText text={"August 12, 2026"} leading={""} trailing={" "} /></p>
            <p className="text-[#5B4650]">
              <strong><LocalizedText text={"Last Updated:"} leading={""} trailing={""} /></strong> <LocalizedText text={"August 12, 2026"} leading={""} trailing={" "} /></p>
          </div>

          {/* Content */}
          <div className="space-y-8 text-[#5B4650]">
            {/* Section 1 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"1. Acceptance of Terms"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Welcome to"} leading={""} trailing={" "} /><strong><LocalizedText text={"Flora"} leading={""} trailing={""} /></strong><LocalizedText text={", a women's gynecological health platform developed to provide health tracking, educational information, risk assessment, pregnancy guidance, medical report analysis, and communication features."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"These Terms and Conditions (\"Terms\") govern your access to and use of the Flora application, website, software, features, and related services (collectively, the \"Platform\")."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"By registering for, accessing, or using Flora, you acknowledge that you have read, understood, and agreed to be bound by these Terms and the Flora Privacy Policy. If you do not agree with any part of these Terms, you must discontinue use of the Platform."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 2 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"2. Nature and Purpose of the Platform"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora is designed as a digital health-support and educational platform intended to assist women in managing and understanding aspects of their gynecological and reproductive health."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4"><LocalizedText text={"The Platform may provide:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Menstrual cycle tracking and predictions;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"PCOS risk assessment using machine-learning techniques;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Medical report information extraction and summarization;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Pregnancy and antenatal follow-up guidance;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Dietary and pregnancy-safe exercise information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Gynecological health education;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"A symptom-based Gynae Health Assistant;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Doctor-patient communication features; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Health-related reminders and personalized information."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora is intended to support, and not replace, professional medical care."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 3 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"3. No Medical Diagnosis or Treatment"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Information, predictions, risk scores, recommendations, summaries, alerts, and other outputs generated by Flora are provided for"} leading={""} trailing={" "} /><strong><LocalizedText text={"informational and educational purposes only"} leading={""} trailing={""} /></strong>.
              </p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"The AI-based PCOS module does not provide a medical diagnosis. A PCOS risk classification or score indicates patterns that may warrant further medical evaluation and must not be interpreted as confirmation that a user has or does not have PCOS."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Similarly, medical report summaries generated through OCR, text processing, or other automated techniques may contain errors or omissions and must not be considered a substitute for interpretation by a qualified healthcare professional."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should consult a licensed and qualified healthcare professional before making decisions concerning diagnosis, treatment, medication, pregnancy, diet, exercise, or any other medical matter."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 4 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"4. Emergency Medical Situations"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora is"} leading={""} trailing={" "} /><strong><LocalizedText text={"not an emergency medical service"} leading={""} trailing={""} /></strong> <LocalizedText text={"and does not provide emergency response or continuous medical monitoring."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"If you experience a medical emergency, severe pain, heavy bleeding, difficulty breathing, loss of consciousness, severe pregnancy-related symptoms, or any other potentially life-threatening condition, you should immediately contact appropriate emergency medical services or seek care at the nearest suitable healthcare facility."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users must not rely on Flora, its AI systems, chat features, notifications, or any other Platform feature during a medical emergency."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 5 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"5. User Eligibility and Account Registration"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Users must provide accurate and complete information when creating an account."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4"><LocalizedText text={"You are responsible for:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Maintaining the accuracy of your information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Keeping your login credentials confidential;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Preventing unauthorized access to your account;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Informing Flora of suspected unauthorized access where applicable; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Ensuring that information submitted through the Platform belongs to you or that you have the necessary authorization to provide it."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users must not impersonate another person or create an account using false or misleading information."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 6 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"6. User-Provided Health Information"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may allow users to enter or upload sensitive information, including:"} leading={""} trailing={" "} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Menstrual history;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Symptoms;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Pregnancy information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Lifestyle information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Medical reports;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Laboratory results;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Health measurements;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Profile information; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Information exchanged during doctor-patient communication."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users are responsible for ensuring that information submitted to the Platform is accurate to the best of their knowledge."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Incorrect, incomplete, outdated, or misleading information may result in inaccurate predictions, recommendations, risk assessments, or summaries."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 7 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"7. AI-Based Features"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may use artificial intelligence and machine-learning technologies to support certain features."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4"><LocalizedText text={"AI-generated outputs may include:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"PCOS risk assessments;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Medical report summaries;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Symptom-based guidance;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Personalized educational information; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Other health-related insights."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"AI-generated information may not always be accurate, complete, or clinically appropriate for an individual user."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora does not guarantee that AI-generated outputs will identify every medical condition, symptom, abnormality, or health risk."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users must not rely solely on AI-generated information when making healthcare decisions."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 8 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"8. Menstrual Cycle Predictions"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Menstrual and ovulation predictions provided by Flora are estimates generated using information supplied by the user and applicable calculation methods."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Actual menstrual cycles and ovulation dates may vary due to numerous biological, hormonal, lifestyle, medical, and environmental factors."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora therefore does not guarantee the accuracy of predicted period dates, ovulation dates, fertile windows, or cycle irregularity assessments."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Cycle predictions must not be used as a sole method of contraception or for making critical medical decisions."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 9 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"9. Pregnancy and Antenatal Guidance"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Pregnancy-related information provided by Flora is intended for general educational and supportive purposes."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Pregnancy guidance, reminders, dietary information, exercise recommendations, and developmental information do not replace antenatal care provided by a qualified healthcare professional."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Pregnancy dates, trimester classifications, reminders, and recommendations may depend on information entered by the user and may therefore be inaccurate if the underlying information is incorrect."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should follow the advice of their healthcare provider regarding pregnancy care, testing, medication, nutrition, exercise, and treatment."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 10 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"10. Dietary and Exercise Information"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may provide general dietary recommendations, nutrient information, and pregnancy-safe exercise guidance."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Such information does not constitute individualized medical, nutritional, or physiotherapy advice."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users with medical conditions, pregnancy complications, physical limitations, or other health concerns should obtain professional advice before beginning a new diet or exercise routine."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 11 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"11. Doctor-Patient Communication"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Where available, Flora may provide communication functionality between users and registered healthcare professionals."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4"><LocalizedText text={"Flora does not guarantee:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"The immediate availability of a doctor;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"A response within a particular period;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"The accuracy or completeness of information provided by a healthcare professional; or"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"A particular medical outcome resulting from a consultation."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"The doctor or healthcare professional remains responsible for professional medical advice provided through the Platform."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should verify the identity and professional credentials of a healthcare provider where appropriate."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 12 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"12. Medical Reports"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Users may upload medical reports in supported formats."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Automated extraction and analysis may be affected by:"} leading={""} trailing={" "} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Poor image quality;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Handwritten information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Scanning errors;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Formatting;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Missing information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Unrecognized medical terminology; or"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Technical limitations of OCR and language-processing systems."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora does not guarantee that every value or medical finding will be accurately extracted or interpreted."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Original medical reports should always be reviewed by a qualified healthcare professional."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 13 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"13. Health Education and Third-Party Content"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may provide articles, educational resources, FAQs, videos, references, or links to third-party websites and services."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Such resources are provided for educational purposes. Flora does not necessarily endorse or guarantee the accuracy, availability, safety, or completeness of third-party content."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users access third-party websites or services at their own risk and are subject to the terms and policies of those third parties."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 14 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"14. Acceptable Use"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed"><LocalizedText text={"Users agree not to:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Use Flora for unlawful purposes;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Attempt to gain unauthorized access to accounts, systems, or data;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Interfere with the operation or security of the Platform;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Upload malicious software or harmful content;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Attempt to reverse engineer or exploit the Platform;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Impersonate another person;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Use another user's account without authorization;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Abuse, harass, threaten, or harm healthcare professionals or other users;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Misuse doctor-patient communication features; or"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Attempt to obtain confidential information belonging to another user."} leading={""} trailing={""} /></li>
              </ul>
            </section>

            {/* Section 15 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"15. Intellectual Property"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Unless otherwise stated, Flora and its associated software, interface, design, branding, graphics, text, databases, algorithms, and other original materials are protected by applicable intellectual property laws."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users are granted a limited, non-exclusive, non-transferable right to use the Platform for its intended purposes."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users may not copy, reproduce, modify, distribute, sell, reverse engineer, or commercially exploit Flora or its proprietary components without appropriate authorization."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 16 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"16. Privacy"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora takes the privacy and security of user information seriously."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"The collection, use, storage, processing, disclosure, and protection of personal and health-related information are governed by the"} leading={""} trailing={" "} /><strong><LocalizedText text={"Flora Privacy Policy"} leading={""} trailing={""} /></strong><LocalizedText text={", which forms part of these Terms."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"By using Flora, you acknowledge that your information may be processed in accordance with that Privacy Policy."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 17 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"17. Security"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora implements reasonable technical and organizational safeguards designed to protect user information from unauthorized access, alteration, disclosure, or destruction."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"However, no internet-based platform or electronic storage system can be guaranteed to be completely secure."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users acknowledge that transmission of information over the internet involves inherent security risks."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 18 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"18. Service Availability"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may occasionally be unavailable due to:"} leading={""} trailing={" "} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Maintenance;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Software updates;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Technical failures;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Internet or network problems;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Third-party service interruptions;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Security incidents; or"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Circumstances beyond reasonable control."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora does not guarantee uninterrupted or error-free operation of the Platform."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 19 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"19. Account Suspension and Termination"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora reserves the right, subject to applicable law and appropriate procedures, to suspend or terminate an account where there is reasonable evidence of:"} leading={""} trailing={" "} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Violation of these Terms;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Unauthorized or fraudulent use;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Abuse of other users or healthcare professionals;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Attempts to compromise Platform security; or"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Other conduct that may harm the Platform or its users."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users may discontinue use of Flora at any time."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 20 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"20. Limitation of Liability"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"To the maximum extent permitted by applicable law, Flora and its developers, project members, supervisors, and affiliated parties shall not be responsible for losses or damages arising from:"} leading={""} trailing={" "} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Reliance on AI-generated health information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Incorrect predictions or risk assessments;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Errors in automated medical report analysis;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Delayed or unavailable doctor responses;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"User-provided inaccurate information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Interruptions or technical failures;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Unauthorized access resulting from circumstances beyond reasonable control; or"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Decisions made solely on the basis of information provided by the Platform."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Nothing in these Terms is intended to exclude liability that cannot legally be excluded under applicable law."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 21 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"21. Changes to the Platform and Terms"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may modify, update, suspend, or discontinue features of the Platform as necessary for development, maintenance, security, or improvement."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"These Terms may also be updated from time to time. Updated Terms will be communicated through appropriate means where reasonably practicable."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Continued use of Flora after an update constitutes acceptance of the revised Terms."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 22 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"22. Governing Law"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"These Terms shall be interpreted and governed in accordance with the applicable laws of the"} leading={""} trailing={" "} /><strong><LocalizedText text={"Islamic Republic of Pakistan"} leading={""} trailing={""} /></strong><LocalizedText text={", subject to the jurisdiction of the competent courts where applicable."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 23 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"23. Severability"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"If any provision of these Terms is determined to be invalid or unenforceable, the remaining provisions shall continue to remain in full force and effect to the extent permitted by law."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 24 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"24. Entire Agreement"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"These Terms, together with the Flora Privacy Policy and any additional terms presented for specific Platform features, constitute the agreement governing the user's use of Flora."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 25 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"25. Contact"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"For questions, concerns, privacy requests, or complaints regarding Flora or these Terms, users may contact the Flora project team through the contact information provided within the Platform."} leading={""} trailing={" "} /></p>
              <div className="mt-4 space-y-2 text-sm">
                <p><strong><LocalizedText text={"Flora"} leading={""} trailing={""} /></strong></p>
                <p><LocalizedText text={"Women's Gynecological Health Platform"} leading={""} trailing={""} /></p>
                <p><LocalizedText text={"Air University Islamabad"} leading={""} trailing={""} /></p>
                <p><LocalizedText text={"Pakistan"} leading={""} trailing={""} /></p>
              </div>
            </section>

            {/* Important Notice */}
            <section className="bg-gradient-to-r from-[#EB6991]/10 to-[#F33B7D]/10 rounded-2xl p-8 ring-1 ring-[#FBE4EC] border-l-4 border-[#EB6991]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <span className="text-[#EB6991]"></span> <LocalizedText text={"Important Notice"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed text-[#5B4650]">
                <LocalizedText text={"Flora is an"} leading={""} trailing={" "} /><strong><LocalizedText text={"academic Final Year Project"} leading={""} trailing={""} /></strong> <LocalizedText text={"and is intended as a health-support and educational platform. \r\n                It is"} leading={""} trailing={" "} /><strong><LocalizedText text={"not a substitute"} leading={""} trailing={""} /></strong> <LocalizedText text={"for professional medical diagnosis, treatment, or emergency medical services."} leading={""} trailing={" "} /></p>
            </section>
          </div>

          {/* Back to Top */}
          <div className="mt-12 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#EB6991] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-4px_rgba(235,105,145,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-4px_rgba(235,105,145,0.6)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <LocalizedText text={"Back to Flora"} leading={""} trailing={" "} /></Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#F7DCE4] bg-gradient-to-b from-[#FFF5F7] to-[#FEF6F6]">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-[#8A7B8F] sm:flex-row">
            <p><LocalizedText text={"© 2026 Flora. All rights reserved."} leading={""} trailing={""} /></p>
            <p><LocalizedText text={"Made with ❤ for women everywhere."} leading={""} trailing={""} /></p>
          </div>
        </div>
      </footer>
    </div>
  );
}