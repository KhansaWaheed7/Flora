import LocalizedText from "../../components/common/LocalizedText";
import React from "react";
import { Link } from "react-router-dom";
import FloraLogo from "../../components/common/Logo";
import { ArrowLeft, Shield, Lock, Eye, Database, UserCheck, Globe, Mail, Phone, MapPin, FileText, Heart, Activity, Baby, MessageCircle, Apple, BookOpen, Sparkles } from "lucide-react";

export default function PrivacyPolicy() {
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
              <Lock className="h-3.5 w-3.5" />
              <span><LocalizedText text={"Privacy"} leading={""} trailing={""} /></span>
            </div>
            <h1 
              className="text-4xl font-semibold text-[#2B1620] sm:text-5xl"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              <LocalizedText text={"Privacy Policy"} leading={""} trailing={" "} /></h1>
            <p className="mt-2 text-[#5B4650]">
              <strong><LocalizedText text={"Effective Date:"} leading={""} trailing={""} /></strong> <LocalizedText text={"August 12, 2026"} leading={""} trailing={" "} /></p>
            <p className="text-[#5B4650]">
              <strong><LocalizedText text={"Last Updated:"} leading={""} trailing={""} /></strong> <LocalizedText text={"August 12, 2026"} leading={""} trailing={" "} /></p>
          </div>

          {/* Content */}
          <div className="space-y-8 text-[#5B4650]">
            {/* Section 1 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"1. Introduction"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora (\"Flora,\" \"we,\" \"us,\" or \"our\") is a women's gynecological health platform developed as an academic Final Year Project at Air University Islamabad."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"This Privacy Policy explains how Flora collects, uses, stores, processes, protects, and may disclose information when users access or use the Flora application, website, and related services (collectively, the \"Platform\")."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Because Flora may process sensitive health and reproductive information, privacy and security are fundamental considerations in the design and operation of the Platform."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"By using Flora, you acknowledge the practices described in this Privacy Policy."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 2 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Database className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"2. Information We Collect"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Depending on the features used, Flora may collect the following categories of information."} leading={""} trailing={" "} /></p>
              
              <p className="leading-relaxed font-medium text-[#2B1620] mt-4"><LocalizedText text={"2.1 Account and Identity Information"} leading={""} trailing={""} /></p>
              <p className="leading-relaxed"><LocalizedText text={"This may include:"} leading={""} trailing={""} /></p>
              <ul className="space-y-1 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Name;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Email address;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Password in protected form;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Date of birth;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Gender;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Contact information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Location or general demographic information; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Account role."} leading={""} trailing={""} /></li>
              </ul>

              <p className="leading-relaxed font-medium text-[#2B1620] mt-4"><LocalizedText text={"2.2 Health and Gynecological Information"} leading={""} trailing={""} /></p>
              <p className="leading-relaxed"><LocalizedText text={"Users may voluntarily provide information including:"} leading={""} trailing={""} /></p>
              <ul className="space-y-1 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Menstrual cycle history;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Period duration;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Cycle symptoms;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Pregnancy information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Pregnancy dates and gestational information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"PCOS-related symptoms;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Lifestyle information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Height and weight;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"BMI-related information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Dietary information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Exercise information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Blood group; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Other health information entered through relevant Platform features."} leading={""} trailing={""} /></li>
              </ul>

              <p className="leading-relaxed font-medium text-[#2B1620] mt-4"><LocalizedText text={"2.3 Medical Reports"} leading={""} trailing={""} /></p>
              <p className="leading-relaxed"><LocalizedText text={"Where the Medical Report Analyzer is used, users may upload:"} leading={""} trailing={""} /></p>
              <ul className="space-y-1 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Medical reports;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Laboratory reports;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Images of medical documents;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"PDF documents; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Other supported medical information."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-2"><LocalizedText text={"Such information may contain highly sensitive personal and health data."} leading={""} trailing={""} /></p>

              <p className="leading-relaxed font-medium text-[#2B1620] mt-4"><LocalizedText text={"2.4 Doctor-Patient Communications"} leading={""} trailing={""} /></p>
              <p className="leading-relaxed"><LocalizedText text={"Where applicable, Flora may process information contained within doctor-patient communications, including:"} leading={""} trailing={""} /></p>
              <ul className="space-y-1 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Messages;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Consultation requests;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Conversation history;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Relevant timestamps; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Information exchanged during consultations."} leading={""} trailing={""} /></li>
              </ul>

              <p className="leading-relaxed font-medium text-[#2B1620] mt-4"><LocalizedText text={"2.5 Technical Information"} leading={""} trailing={""} /></p>
              <p className="leading-relaxed"><LocalizedText text={"The Platform may collect limited technical information necessary for operation, security, and troubleshooting, such as:"} leading={""} trailing={""} /></p>
              <ul className="space-y-1 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Device information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Browser or application information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"IP address;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Login information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Authentication information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"System logs; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Technical error information."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-2 text-sm italic">
                <LocalizedText text={"The exact technical information collected depends on the Platform's implementation and configuration."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 3 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Eye className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"3. How We Use Information"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed"><LocalizedText text={"Flora may use collected information to:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Create and manage user accounts;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Authenticate users;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Apply role-based access controls;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Provide menstrual cycle tracking and predictions;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Perform PCOS risk assessments;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Analyze uploaded medical reports;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Provide pregnancy and antenatal guidance;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Generate reminders;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Provide dietary and exercise information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Facilitate doctor-patient communication;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Provide symptom-based health guidance;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Deliver health education;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Provide English and Urdu localization;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Improve Platform functionality and security;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Detect unauthorized or potentially harmful activity;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Maintain technical logs; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Fulfill legitimate operational and academic project requirements."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora will not intentionally use sensitive health information for purposes unrelated to the operation and documented objectives of the Platform without appropriate authorization or consent, where required."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 4 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"4. AI and Automated Processing"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Certain Flora features may process information using machine-learning, OCR, NLP, or other automated technologies."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4"><LocalizedText text={"This may include:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"PCOS risk assessment;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Medical report information extraction;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Medical report summarization;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Symptom classification;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Personalized health information; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Other automated health-related outputs."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Automated processing may produce inaccurate, incomplete, or inappropriate results."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"AI-generated results are therefore treated as"} leading={""} trailing={" "} /><strong><LocalizedText text={"decision-support and educational information rather than medical diagnoses"} leading={""} trailing={""} /></strong>.
              </p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should not make significant healthcare decisions solely on the basis of automated results."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 5 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"5. Medical Report Processing"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"When a user uploads a medical report, Flora may process the document to extract relevant information and provide a simplified summary."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"The processing may involve OCR and natural language processing technologies."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora takes reasonable measures to restrict access to uploaded medical information to authorized users and systems."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"However, automated processing may fail to identify information correctly. Users should retain their original reports and consult qualified healthcare professionals for clinical interpretation."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 6 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"6. Doctor-Patient Information Sharing"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may facilitate sharing of relevant user health information with an authorized healthcare professional when the Platform's functionality and the user's permissions or consent allow such access."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Access should be limited according to applicable role-based permissions and consent mechanisms."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Doctors should only access information necessary for legitimate healthcare-related interaction through the Platform."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should not share information belonging to another person without appropriate authorization."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 7 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"7. Consent"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Where appropriate, Flora may request user consent before collecting, processing, or sharing sensitive information."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users may choose not to provide optional information. However, certain features may not function properly without the information required for those features."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should understand the purpose of a feature and the information required before submitting sensitive health data."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 8 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Database className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"8. Data Storage"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may store account information, health information, medical reports, chat records, and other necessary information in databases or storage systems used by the Platform."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Reasonable safeguards are implemented to protect stored information against unauthorized access, modification, disclosure, or destruction."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"The retention period for information depends on the type of information, the purpose for which it was collected, technical requirements, and applicable obligations."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 9 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"9. Data Security"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora is designed using security practices appropriate to an academic health-technology project, including where applicable:"} leading={""} trailing={" "} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Authentication;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Password hashing;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"JWT-based authorization;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Role-Based Access Control;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Protected API endpoints;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Secure communication through HTTPS where deployed;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Restricted access to sensitive information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Secure environment-variable management;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Audit and security logging where implemented; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Database security controls."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"No electronic system can guarantee absolute security. Users acknowledge that security risks exist whenever information is transmitted or stored electronically."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 10 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"10. Password and Account Security"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"User passwords should be stored using secure password-hashing mechanisms and should not be stored in plain text."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users are responsible for maintaining the confidentiality of their passwords and authentication credentials."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"If a user believes that their account has been compromised, they should change their credentials and notify the Platform administrators where appropriate."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 11 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Globe className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"11. Data Sharing and Disclosure"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora does not intend to sell users' personal or health information."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4"><LocalizedText text={"Information may be disclosed where necessary:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"To provide requested Platform functionality;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"To authorized doctors or healthcare professionals where permitted;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"To authorized administrators for legitimate administrative purposes;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"To service providers necessary for Platform operation;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"To maintain Platform security and integrity;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"When required by applicable law or lawful legal process; or"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"With the user's authorization or consent."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Access to sensitive information should be limited to individuals or systems with a legitimate need for access."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 12 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Globe className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"12. Third-Party Services"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora may rely on third-party technologies or services for certain functions, such as hosting, authentication, email delivery, storage, analytics, communication, or other technical services."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Where third-party services process information, their handling of data may also be subject to their own privacy policies and terms."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora aims to use third-party services in a manner consistent with the security and privacy objectives of the Platform."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 13 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"13. Cookies and Similar Technologies"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"The Platform may use cookies, tokens, local storage, or similar technologies to maintain authentication sessions, remember user preferences, support security, and provide essential functionality."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Authentication tokens and similar technical information should be handled securely and should not be intentionally exposed to unauthorized parties."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 14 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Database className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"14. Data Retention"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora retains information only for as long as reasonably necessary to provide the relevant service, maintain security, fulfill legitimate project or operational requirements, or comply with applicable legal obligations."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"When information is no longer required, reasonable measures may be taken to delete, anonymize, or securely dispose of it."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Because Flora is an academic project, retention periods may also depend on project-development, testing, evaluation, and demonstration requirements."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 15 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"15. User Rights and Choices"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Subject to applicable law and the technical capabilities of the Platform, users may have the right to:"} leading={""} trailing={" "} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Access information associated with their account;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Request correction of inaccurate information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Request deletion of their account or information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Withdraw consent where processing is based on consent;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Request information regarding how their data is processed; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Raise concerns regarding privacy or unauthorized use of their information."} leading={""} trailing={""} /></li>
              </ul>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Some information may need to be retained where technically necessary, required for legitimate purposes, or required by applicable law."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 16 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Baby className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"16. Children's Privacy"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora is intended for users who are legally permitted to use the Platform."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora is not specifically designed to knowingly collect sensitive health information from children without appropriate authorization or safeguards."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"If information belonging to a child has been submitted without appropriate authorization, a parent or legal guardian may contact the Platform team to request appropriate action."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 17 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Globe className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"17. International and Local Privacy Considerations"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora is designed primarily for the Pakistani context and adopts privacy and security principles appropriate to a digital health platform."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Although Flora follows"} leading={""} trailing={" "} /><strong><LocalizedText text={"HIPAA-inspired privacy and security practices"} leading={""} trailing={""} /></strong><LocalizedText text={", Flora is an academic project and should"} leading={""} trailing={" "} /><strong><LocalizedText text={"not be represented as HIPAA-certified or HIPAA-compliant"} leading={""} trailing={""} /></strong> <LocalizedText text={"unless it has independently undergone the legal, administrative, technical, and contractual requirements necessary for such compliance."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Where applicable, Flora will seek to operate in accordance with relevant laws and regulations governing personal information and electronic services."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 18 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"18. Data Breach and Security Incidents"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"If Flora becomes aware of a security incident affecting user information, reasonable measures will be taken to investigate, contain, and address the incident."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Where notification is required by applicable law or institutional policy, appropriate affected parties may be notified."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should understand that no online service can guarantee that a security incident will never occur."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 19 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"19. Privacy of Doctor-Patient Communication"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Doctor-patient communications are intended to be private and accessible only to authorized participants and systems."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users should nevertheless avoid unnecessarily sharing passwords, financial information, authentication credentials, or other information unrelated to their healthcare discussion."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Flora does not guarantee that communication will be continuously available or that every message will be delivered immediately."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 20 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"20. User Responsibility"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed"><LocalizedText text={"Users are responsible for:"} leading={""} trailing={""} /></p>
              <ul className="space-y-2 list-disc pl-5 mt-2 leading-relaxed">
                <li><LocalizedText text={"Providing accurate information;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Using the Platform lawfully;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Protecting their account credentials;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Reviewing information before relying upon it;"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Seeking professional medical care where necessary; and"} leading={""} trailing={""} /></li>
                <li><LocalizedText text={"Not uploading information belonging to another person without appropriate authorization."} leading={""} trailing={""} /></li>
              </ul>
            </section>

            {/* Section 21 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4"><LocalizedText text={"21. Changes to This Privacy Policy"} leading={""} trailing={""} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"This Privacy Policy may be updated periodically to reflect changes in Platform functionality, security practices, legal requirements, or project development."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"The updated version will include a revised \"Last Updated\" date."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Users are encouraged to review the Privacy Policy periodically."} leading={""} trailing={" "} /></p>
            </section>

            {/* Section 22 */}
            <section className="bg-white rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Mail className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"22. Contact Us"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Questions, concerns, requests, or complaints regarding privacy and personal information may be directed to the Flora project team through the contact information provided within the Platform."} leading={""} trailing={" "} /></p>
              <div className="mt-4 space-y-2 text-sm bg-white/50 p-4 rounded-xl ring-1 ring-[#FBE4EC]">
                <p><strong><LocalizedText text={"Flora"} leading={""} trailing={""} /></strong></p>
                <p><LocalizedText text={"Women's Gynecological Health Platform"} leading={""} trailing={""} /></p>
                <p><LocalizedText text={"Air University Islamabad"} leading={""} trailing={""} /></p>
                <p><LocalizedText text={"Pakistan"} leading={""} trailing={""} /></p>
              </div>
            </section>

            {/* Section 23 */}
            <section className="bg-[#FFF5F7] rounded-2xl p-8 ring-1 ring-[#FBE4EC]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#EB6991]" />
                <LocalizedText text={"23. Academic Project Disclaimer"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed">
                <LocalizedText text={"Flora is developed as a"} leading={""} trailing={" "} /><strong><LocalizedText text={"Final Year Project for academic purposes at Air University Islamabad"} leading={""} trailing={""} /></strong>.
              </p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"The Platform demonstrates the practical application of software engineering, artificial intelligence, machine learning, health informatics, and secure system design concepts."} leading={""} trailing={" "} /></p>
              <p className="leading-relaxed mt-4">
                <LocalizedText text={"Unless expressly stated otherwise, Flora should not be interpreted as a licensed medical service, hospital, clinical diagnostic system, emergency healthcare provider, or replacement for professional medical care."} leading={""} trailing={" "} /></p>
            </section>

            {/* Important Notice */}
            <section className="bg-gradient-to-r from-[#EB6991]/10 to-[#F33B7D]/10 rounded-2xl p-8 ring-1 ring-[#FBE4EC] border-l-4 border-[#EB6991]">
              <h2 className="text-xl font-semibold text-[#2B1620] mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-[#EB6991] fill-current" />
                <LocalizedText text={"Acknowledgment"} leading={""} trailing={" "} /></h2>
              <p className="leading-relaxed text-[#5B4650]">
                <strong><LocalizedText text={"By using Flora, users acknowledge and accept the practices and limitations described in this Privacy Policy."} leading={""} trailing={""} /></strong>
              </p>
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

      
    </div>
  );
}