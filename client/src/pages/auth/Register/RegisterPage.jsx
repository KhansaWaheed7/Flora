import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Activity,
  Sparkles,
  Stethoscope,
  ShieldCheck,
  AlertCircle,
  CheckCircle,
  Info,
  Building2,
  IdCard,
  BriefcaseMedical,
} from "lucide-react";

import { registerWithFiles } from "../../../services/auth.service";
import { AuthSplitLayout } from "../../../layouts/AuthLayout";
import Label from "../../../components/ui/Label";
import TextField from "../../../components/ui/TextField";
import PasswordField from "../../../components/ui/PasswordField";
import Button from "../../../components/ui/Button";
import DoctorDocumentUpload from "../../../components/auth/DoctorDocumentUpload";



// Registration-page copy. Keep these translations local to this page so the
// registration form is fully bilingual without changing user-entered values.
const REGISTER_URDU = {
  "Create Your": "اپنا",
  "Account": "اکاؤنٹ بنائیں",
  "Join Flora and take the first step towards a healthier you.": "Flora میں شامل ہوں اور بہتر صحت کی جانب پہلا قدم اٹھائیں۔",
  "Track your cycle and symptoms": "اپنی ماہواری اور علامات کا ریکارڈ رکھیں",
  "Get AI-powered health insights": "مصنوعی ذہانت سے صحت سے متعلق معلومات حاصل کریں",
  "Connect with expert doctors": "ماہر ڈاکٹروں سے رابطہ کریں",
  "100% Secure and private": "سو فیصد محفوظ اور نجی",
  "Register": "رجسٹریشن",
  "Create your account to get started.": "آغاز کرنے کے لیے اپنا اکاؤنٹ بنائیں۔",
  "Full Name": "پورا نام",
  "Enter your full name": "اپنا پورا نام درج کریں",
  "Email": "ای میل",
  "Enter your email": "اپنا ای میل پتہ درج کریں",
  "Valid email format": "ای میل کا درست فارمیٹ",
  "Password": "پاس ورڈ",
  "Create a password": "پاس ورڈ بنائیں",
  "Strong password": "مضبوط پاس ورڈ",
  "Password needs:": "پاس ورڈ میں یہ شامل ہونا چاہیے:",
  "Confirm Password": "پاس ورڈ کی تصدیق کریں",
  "Confirm your password": "اپنا پاس ورڈ دوبارہ درج کریں",
  "Passwords match": "پاس ورڈ یکساں ہیں",
  "I am a": "میں ہوں",
  "Patient / User": "مریض / صارف",
  "Doctor": "ڈاکٹر",
  "Doctor details (required for approval)": "ڈاکٹر کی تفصیلات (منظوری کے لیے ضروری)",
  "Specialization": "شعبۂ تخصص",
  "e.g. Gynecology": "مثلاً امراضِ نسواں",
  "PMDC Registration Number": "پی ایم ڈی سی رجسٹریشن نمبر",
  "Enter PMDC registration number": "پی ایم ڈی سی رجسٹریشن نمبر درج کریں",
  "Registration Type": "رجسٹریشن کی قسم",
  "Select registration type": "رجسٹریشن کی قسم منتخب کریں",
  "Permanent": "مستقل",
  "Provisional": "عارضی",
  "Specialist": "ماہر",
  "Medical Qualification": "طبی قابلیت",
  "Degree (e.g. MBBS)": "ڈگری (مثلاً ایم بی بی ایس)",
  "Institution": "ادارہ",
  "Completion year": "تکمیل کا سال",
  "Hospital / Clinic": "ہسپتال / کلینک",
  "e.g. Lahore General Hospital": "مثلاً لاہور جنرل ہسپتال",
  "Years of Experience": "تجربے کے سال",
  "I agree to": "میں اتفاق کرتی/کرتا ہوں",
  "Terms & Conditions": "شرائط و ضوابط",
  "and": "اور",
  "Privacy Policy": "رازداری کی پالیسی",
  "Creating Account...": "اکاؤنٹ بنایا جا رہا ہے...",
  "Create Account": "اکاؤنٹ بنائیں",
  "Already have an account?": "کیا آپ کا پہلے سے اکاؤنٹ موجود ہے؟",
  "Login →": "لاگ اِن کریں ←",
  "Registration Successful!": "رجسٹریشن کامیاب ہو گئی!",
  "Welcome to Flora! You can now log in to your account.": "Flora میں خوش آمدید! اب آپ اپنے اکاؤنٹ میں لاگ اِن کر سکتی/سکتے ہیں۔",
  "Your doctor registration has been submitted for admin approval.": "ڈاکٹر کے طور پر آپ کی رجسٹریشن منتظم کی منظوری کے لیے جمع کرا دی گئی ہے۔",
  "You will be able to login once your account is verified by an admin.": "منتظم کی جانب سے اکاؤنٹ کی تصدیق کے بعد آپ لاگ اِن کر سکیں گی/گے۔",
  "Please check your email to verify your account.": "اپنے اکاؤنٹ کی تصدیق کے لیے اپنی ای میل چیک کریں۔",
  "Creating your account...": "آپ کا اکاؤنٹ بنایا جا رہا ہے...",
  "Full name is required": "پورا نام درج کرنا ضروری ہے",
  "Full name must be at least 2 characters": "پورے نام میں کم از کم 2 حروف ہونے چاہییں",
  "Full name must be less than 50 characters": "پورا نام 50 حروف سے کم ہونا چاہیے",
  "Full name can only contain letters, spaces, hyphens, and apostrophes": "پورے نام میں صرف حروف، خالی جگہ، ہائفن اور اپاسٹرافی استعمال کیے جا سکتے ہیں",
  "Email is required": "ای میل درج کرنا ضروری ہے",
  "Please enter a valid email address": "براہِ کرم درست ای میل پتہ درج کریں",
  "Password is required": "پاس ورڈ درج کرنا ضروری ہے",
  "Password must be less than 128 characters": "پاس ورڈ 128 حروف سے کم ہونا چاہیے",
  "Please confirm your password": "براہِ کرم اپنے پاس ورڈ کی تصدیق کریں",
  "Passwords do not match": "دونوں پاس ورڈ یکساں نہیں ہیں",
  "You must accept the Terms & Conditions": "آپ کے لیے شرائط و ضوابط قبول کرنا ضروری ہے",
  "Specialization is required": "شعبۂ تخصص درج کرنا ضروری ہے",
  "Hospital or clinic is required": "ہسپتال یا کلینک کا نام درج کرنا ضروری ہے",
  "Years of experience is required": "تجربے کے سال درج کرنا ضروری ہے",
  "Years of experience must be a whole number": "تجربے کے سال مکمل عدد میں درج کریں",
  "PMDC registration number is required": "پی ایم ڈی سی رجسٹریشن نمبر درج کرنا ضروری ہے",
  "Registration type is required": "رجسٹریشن کی قسم منتخب کرنا ضروری ہے",
  "At least one medical qualification is required": "کم از کم ایک طبی قابلیت درج کرنا ضروری ہے",
  "Degree is required": "ڈگری درج کرنا ضروری ہے",
  "Institution is required": "ادارے کا نام درج کرنا ضروری ہے",
  "Completion year is required": "تکمیل کا سال درج کرنا ضروری ہے",
  "Please enter a valid completion year": "براہِ کرم تکمیل کا درست سال درج کریں",
  "PMDC Certificate is required": "پی ایم ڈی سی سرٹیفکیٹ فراہم کرنا ضروری ہے",
  "Medical Degree is required": "طبی ڈگری فراہم کرنا ضروری ہے",
  "Identity Document / CNIC is required": "شناختی دستاویز / قومی شناختی کارڈ فراہم کرنا ضروری ہے",
  "Invalid value": "درج کردہ معلومات درست نہیں",
  "Email already exists": "یہ ای میل پہلے سے رجسٹرڈ ہے",
  "Invalid registration details. Please check your input.": "رجسٹریشن کی معلومات درست نہیں۔ براہِ کرم درج کردہ معلومات چیک کریں۔",
  "Please check all fields and try again.": "براہِ کرم تمام خانے چیک کرکے دوبارہ کوشش کریں۔",
  "Too many attempts. Please wait a moment before trying again.": "بہت زیادہ کوششیں کی گئی ہیں۔ دوبارہ کوشش کرنے سے پہلے کچھ دیر انتظار کریں۔",
  "Server error. Please try again later.": "سرور میں خرابی ہے۔ براہِ کرم بعد میں دوبارہ کوشش کریں۔",
  "Registration failed. Please try again.": "رجسٹریشن مکمل نہیں ہو سکی۔ براہِ کرم دوبارہ کوشش کریں۔",
  "No internet connection. Please check your network.": "انٹرنیٹ کنکشن موجود نہیں۔ براہِ کرم اپنا نیٹ ورک چیک کریں۔",
  "Connection error. Please check your internet and try again.": "کنکشن میں خرابی ہے۔ براہِ کرم انٹرنیٹ چیک کرکے دوبارہ کوشش کریں۔",
};

function LocalizedText({ text, leading = "", trailing = "" }) {
  const { t, i18n } = useTranslation();
  const key = String(text ?? "").replace(/\s+/g, " ").trim();
  let translated = i18n.resolvedLanguage?.startsWith("ur")
    ? (REGISTER_URDU[key] || t(key, { defaultValue: key }))
    : t(key, { defaultValue: key });
  if (i18n.resolvedLanguage?.startsWith("ur") && key.startsWith("Password must contain ")) {
    const criteria = key.replace("Password must contain ", "").split(", ");
    const criteriaUrdu = {
      "at least 8 characters": "کم از کم 8 حروف",
      "one uppercase letter": "ایک بڑا انگریزی حرف",
      "one lowercase letter": "ایک چھوٹا انگریزی حرف",
      "one number": "ایک عدد",
      "one special character": "ایک خاص علامت",
    };
    translated = `پاس ورڈ میں یہ شامل ہونا ضروری ہے: ${criteria.map((item) => criteriaUrdu[item] || item).join("، ")}`;
  }
  return <>{leading}{translated}{trailing}</>;
}

const perks = [
  { icon: Activity, text: "Track your cycle and symptoms" },
  { icon: Sparkles, text: "Get AI-powered health insights" },
  { icon: Stethoscope, text: "Connect with expert doctors" },
  { icon: ShieldCheck, text: "100% Secure and private" },
];

// =========================================
// Validation Helpers
// =========================================

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  const errors = [];

  if (password.length < 8) {
    errors.push("at least 8 characters");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("one uppercase letter");
  }

  if (!/[a-z]/.test(password)) {
    errors.push("one lowercase letter");
  }

  if (!/[0-9]/.test(password)) {
    errors.push("one number");
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("one special character");
  }

  return errors;
};

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "user",

  // Doctor fields
  specialization: "",
  hospital: "",
  yearsOfExperience: "",
  pmdcRegistrationNumber: "",
  registrationType: "",

  qualifications: [
    {
      degree: "",
      institution: "",
      completionYear: "",
    },
  ],

  terms: false,
};


export default function RegisterPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const translate = (value) => i18n.resolvedLanguage?.startsWith("ur")
    ? (REGISTER_URDU[value] || t(value, { defaultValue: value }))
    : t(value, { defaultValue: value });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [documents, setDocuments] = useState({});

  const [form, setForm] = useState(initialForm);


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));


    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const handleDocumentsChange = (newDocuments) => {
    setDocuments(newDocuments);

  
    const documentTypes = Object.keys(newDocuments);
    if (documentTypes.length > 0) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        documentTypes.forEach((type) => {
          delete next[type];
        });
        return next;
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;


    if (!form.name.trim()) {
      errors.name = "Full name is required";
      isValid = false;
    } else if (form.name.trim().length < 2) {
      errors.name = "Full name must be at least 2 characters";
      isValid = false;
    } else if (form.name.trim().length > 50) {
      errors.name = "Full name must be less than 50 characters";
      isValid = false;
    } else if (!/^[\p{L}\p{M}\s\-']+$/u.test(form.name.trim())) {
      errors.name =
        "Full name can only contain letters, spaces, hyphens, and apostrophes";
      isValid = false;
    }

    if (!form.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!validateEmail(form.email.trim())) {
      errors.email = "Please enter a valid email address";
      isValid = false;
    }

  
    const passwordErrors = validatePassword(form.password);

    if (!form.password) {
      errors.password = "Password is required";
      isValid = false;
    } else if (passwordErrors.length > 0) {
      errors.password = `Password must contain ${passwordErrors.join(", ")}`;
      isValid = false;
    } else if (form.password.length > 128) {
      errors.password = "Password must be less than 128 characters";
      isValid = false;
    }

    if (!form.confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
      isValid = false;
    } else if (form.password !== form.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    if (!form.terms) {
      errors.terms = "You must accept the Terms & Conditions";
      isValid = false;
    }

  
    if (form.role === "doctor") {
      // Specialization
      if (!form.specialization.trim()) {
        errors.specialization = "Specialization is required";
        isValid = false;
      }

      // Hospital
      if (!form.hospital.trim()) {
        errors.hospital = "Hospital or clinic is required";
        isValid = false;
      }

      // Years of Experience
      if (form.yearsOfExperience === "") {
        errors.yearsOfExperience = "Years of experience is required";
        isValid = false;
      } else {
        const experience = Number(form.yearsOfExperience);

        if (!Number.isInteger(experience) || experience < 0) {
          errors.yearsOfExperience =
            "Years of experience must be a whole number";
          isValid = false;
        }
      }

      // PMDC Registration Number
      if (!form.pmdcRegistrationNumber.trim()) {
        errors.pmdcRegistrationNumber =
          "PMDC registration number is required";
        isValid = false;
      }

      // Registration Type
      if (!form.registrationType) {
        errors.registrationType = "Registration type is required";
        isValid = false;
      }

      // Qualifications
      if (!form.qualifications.length) {
        errors.qualifications =
          "At least one medical qualification is required";
        isValid = false;
      }

      form.qualifications.forEach((qualification, index) => {
        if (!qualification.degree.trim()) {
          errors[`qualification_degree_${index}`] = "Degree is required";
          isValid = false;
        }

        if (!qualification.institution.trim()) {
          errors[`qualification_institution_${index}`] =
            "Institution is required";
          isValid = false;
        }

        if (!qualification.completionYear) {
          errors[`qualification_year_${index}`] =
            "Completion year is required";
          isValid = false;
        } else {
          const year = Number(qualification.completionYear);
          const currentYear = new Date().getFullYear();

          if (
            !Number.isInteger(year) ||
            year < 1950 ||
            year > currentYear
          ) {
            errors[`qualification_year_${index}`] =
              "Please enter a valid completion year";
            isValid = false;
          }
        }
      });

      // Verification Documents
      // PMDC Certificate, Medical Degree, and ID/CNIC are compulsory.
      if (!documents.pmdc_certificate) {
        errors.pmdc_certificate = "PMDC Certificate is required";
        isValid = false;
      }

      if (!documents.medical_degree) {
        errors.medical_degree = "Medical Degree is required";
        isValid = false;
      }

      if (!documents.identity_document) {
        errors.identity_document = "Identity Document / CNIC is required";
        isValid = false;
      }
      
    }

    setFieldErrors(errors);

    return isValid;
  };


  const showErrorToast = (message, icon = "") => {
    toast.error(<LocalizedText text={message} />, {
      style: {
        background: "rgba(254, 226, 226, 0.7)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(252, 165, 165, 0.4)",
        boxShadow:
          "0 8px 32px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(252, 165, 165, 0.15)",
        color: "#991B1B",
        borderRadius: "16px",
        padding: "16px 24px",
      },
      icon,
    });
  };

 
  const handleBackendValidationErrors = (backendErrors) => {
    console.log("Backend validation errors:", backendErrors);

    const mappedErrors = {};

   
    if (Array.isArray(backendErrors)) {
      backendErrors.forEach((err) => {
        const path = err?.path?.[0];
        const message = err?.message || "Invalid value";

        if (path === "fullName") {
          mappedErrors.name = message;
        } else if (path === "email") {
          mappedErrors.email = message;
        } else if (path === "password") {
          mappedErrors.password = message;
        } else if (path === "specialization") {
          mappedErrors.specialization = message;
        } else if (path === "hospital") {
          mappedErrors.hospital = message;
        } else if (path === "yearsOfExperience") {
          mappedErrors.yearsOfExperience = message;
        } else if (path === "pmdcRegistrationNumber") {
          mappedErrors.pmdcRegistrationNumber = message;
        } else if (path === "registrationType") {
          mappedErrors.registrationType = message;
        } else if (path === "qualifications") {
          mappedErrors.qualifications = message;
        } else if (path === "terms") {
          mappedErrors.terms = message;
        } else {
          showErrorToast(message);
        }
      });

      setFieldErrors((prev) => ({
        ...prev,
        ...mappedErrors,
      }));

      return true;
    }

    if (
      backendErrors &&
      typeof backendErrors === "object" &&
      !Array.isArray(backendErrors)
    ) {
      Object.entries(backendErrors).forEach(([field, value]) => {
        let message = "Invalid value";

        if (Array.isArray(value)) {
          message = value[0] || "Invalid value";
        } else if (typeof value === "string") {
          message = value;
        } else if (value?.message) {
          message = value.message;
        }

        // Backend -> Frontend field mapping
        if (field === "fullName") {
          mappedErrors.name = message;
        } else if (field.startsWith("qualification")) {
          mappedErrors[field] = message;
        } else {
          mappedErrors[field] = message;
        }
      });

      setFieldErrors((prev) => ({
        ...prev,
        ...mappedErrors,
      }));

      return true;
    }

    return false;
  };

  // Submit Registration

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFieldErrors({});

   
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    toast.loading(translate("Creating your account..."), {
      id: "register-loading",
      style: {
        background: "rgba(243, 244, 246, 0.7)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255, 255, 255, 0.3)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
        color: "#1F2937",
        borderRadius: "16px",
        padding: "16px 24px",
      },
    });

    try {

      const formData = new FormData();

      formData.append("fullName", form.name.trim());
      formData.append("email", form.email.trim().toLowerCase());
      formData.append("password", form.password);
      formData.append("role", form.role);

      if (form.role === "doctor") {
        formData.append(
          "specialization",
          form.specialization.trim()
        );

        formData.append("hospital", form.hospital.trim());

        formData.append(
          "yearsOfExperience",
          String(Number(form.yearsOfExperience))
        );

        formData.append(
          "pmdcRegistrationNumber",
          form.pmdcRegistrationNumber.trim()
        );

        formData.append(
          "registrationType",
          form.registrationType
        );

        // Qualifications
        const qualifications = form.qualifications.map(
          (qualification) => ({
            degree: qualification.degree.trim(),
            institution: qualification.institution.trim(),
            completionYear: Number(
              qualification.completionYear
            ),
          })
        );

        formData.append(
          "qualifications",
          JSON.stringify(qualifications)
        );

        // Verification Documents
      
        if (documents.pmdc_certificate) {
          formData.append(
            "pmdcCertificate",
            documents.pmdc_certificate.file
          );
        }

        if (documents.medical_degree) {
          formData.append(
            "medicalDegree",
            documents.medical_degree.file
          );
        }

        if (documents.identity_document) {
          formData.append(
            "identityDocument",
            documents.identity_document.file
          );
        }

        if (documents.specialist_certificate) {
          formData.append(
            "specialistCertificate",
            documents.specialist_certificate.file
          );
        }
      }

   
      const response = await registerWithFiles(formData);

      toast.dismiss("register-loading");

      const isDoctor = form.role === "doctor";

      toast.success(
        (t) => (
          <div className="flex flex-col gap-1">
            <span className="font-semibold">
              <LocalizedText text={"Registration Successful!"} leading={""} trailing={" "} /></span>

            <span className="text-sm">
              <LocalizedText text={"Welcome to Flora! You can now log in to your account."} leading={""} trailing={" "} /></span>

            {isDoctor && (
              <>
                <span className="text-sm font-medium text-amber-600 mt-1">
                  <LocalizedText text={"Your doctor registration has been submitted\n                  for admin approval."} leading={""} trailing={" "} /></span>

                <span className="text-xs text-gray-500 mt-0.5">
                  <LocalizedText text={"You will be able to login once your account is\n                  verified by an admin."} leading={""} trailing={" "} /></span>
              </>
            )}

            {response?.data?.requiresEmailVerification && (
              <span className="text-xs text-gray-600 mt-1">
                <LocalizedText text={"Please check your email to verify your account."} leading={""} trailing={" "} /></span>
            )}
          </div>
        ),
        {
          duration: isDoctor ? 10000 : 5000,

          style: {
            background: "#FEE4EB",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(244, 114, 182, 0.4)",
            boxShadow:
              "0 8px 32px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(244, 114, 182, 0.15)",
            color: "#831843",
            borderRadius: "16px",
            padding: "16px 24px",
            maxWidth: "420px",
          },

          icon: "",
        }
      );


      setForm(initialForm);
      setDocuments({});
      setFieldErrors({});

   
      const navigationDelay = isDoctor ? 4000 : 2000;

      setTimeout(() => {
        navigate("/login");
      }, navigationDelay);
    } catch (error) {
      console.error("Registration error:", error);

      toast.dismiss("register-loading");

  
      if (error.response) {
        const status = error.response.status;
        const data = error.response.data || {};

        console.log("Registration backend response:", data);

       
        if (data.errors) {
          const handled = handleBackendValidationErrors(
            data.errors
          );

          if (handled) {
            return;
          }
        }

        const message =
          data.message ||
          data.error ||
          "";

     
        if (
          status === 400 ||
          status === 409
        ) {
          const lowerMessage = message.toLowerCase();

          if (
            lowerMessage.includes("email already") ||
            lowerMessage.includes("already exists") ||
            lowerMessage.includes("already registered")
          ) {
            setFieldErrors((prev) => ({
              ...prev,
              email: "Email already exists",
            }));

            return;
          }
        }

    
        if (status === 400) {
          showErrorToast(
            message ||
              "Invalid registration details. Please check your input."
          );

          return;
        }

      
        if (status === 409) {
          setFieldErrors((prev) => ({
            ...prev,
            email: "Email already exists",
          }));

          return;
        }

  
        if (status === 422) {
          showErrorToast(
            "Please check all fields and try again."
          );

          return;
        }

      
        if (status === 429) {
          showErrorToast(
            "Too many attempts. Please wait a moment before trying again."
          );

          return;
        }

    
        if (status >= 500) {
          showErrorToast(
            "Server error. Please try again later."
          );

          return;
        }

  
        showErrorToast(
          message ||
            "Registration failed. Please try again."
        );

        return;
      }

    
      if (error.request) {
        if (!navigator.onLine) {
          showErrorToast(
            "No internet connection. Please check your network.",
            ""
          );
        } else {
          showErrorToast(
            "Connection error. Please check your internet and try again.",
            ""
          );
        }

        return;
      }

     
      showErrorToast(
        "Registration failed. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      heading={<LocalizedText text="Create Your" />}
      headingAccent={<LocalizedText text="Account" />}
      subtitle={<LocalizedText text="Join Flora and take the first step towards a healthier you." />}
      leftExtra={
        <ul className="mt-6 w-full space-y-3 text-left">
          {perks.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-3"
            >
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white text-[#EB6991] shadow-sm">
                <Icon className="h-3.5 w-3.5" />
              </span>

              <span className="text-sm text-[#3D3939]">
                <LocalizedText text={text} />
              </span>
            </li>
          ))}
        </ul>
      }
    >
      {/* Heading */}

      <div className="flex flex-col items-center justify-center mb-6">
        <h2 className="font-display text-lg font-semibold text-[#0D0D0D] text-center">
          <LocalizedText text={"Register"} leading={""} trailing={" "} /></h2>

        <p className="mt-0.5 text-sm text-[#8F8C8C] text-center">
          <LocalizedText text={"Create your account to get started."} leading={""} trailing={" "} /></p>
      </div>

      {/* Form */}

      <form
        className="mt-4 space-y-3"
        onSubmit={handleSubmit}
        noValidate
      >
        {/* =========================================
            Full Name
        ========================================= */}

        <div>
          <Label className="text-xs">
            <LocalizedText text={"Full Name"} leading={""} trailing={" "} /></Label>

          <TextField
            icon={User}
            type="text"
            placeholder={translate("Enter your full name")}
            name="name"
            value={form.name}
            onChange={handleChange}
            className={`py-2 text-sm ${
              fieldErrors.name
                ? "border-red-500"
                : ""
            }`}
            disabled={isLoading}
            autoComplete="name"
          />

          {fieldErrors.name && (
            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {<LocalizedText text={fieldErrors.name} />}
            </p>
          )}
        </div>

        {/* =========================================
            Email
        ========================================= */}

        <div>
          <Label className="text-xs">
            <LocalizedText text={"Email"} leading={""} trailing={" "} /></Label>

          <TextField
            icon={Mail}
            type="email"
            placeholder={translate("Enter your email")}
            name="email"
            value={form.email}
            onChange={handleChange}
            className={`py-2 text-sm ${
              fieldErrors.email
                ? "border-red-500"
                : ""
            }`}
            disabled={isLoading}
            autoComplete="email"
          />

          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {<LocalizedText text={fieldErrors.email} />}
            </p>
          )}

          {form.email &&
            !fieldErrors.email &&
            validateEmail(form.email) && (
              <p className="mt-1 text-xs text-green-500 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <LocalizedText text={"Valid email format"} leading={""} trailing={" "} /></p>
            )}
        </div>

        {/* =========================================
            Password
        ========================================= */}

        <div>
          <Label className="text-xs">
            <LocalizedText text={"Password"} leading={""} trailing={" "} /></Label>

          <PasswordField
            icon={Lock}
            show={showPassword}
            onToggle={() =>
              setShowPassword((v) => !v)
            }
            placeholder={translate("Create a password")}
            name="password"
            value={form.password}
            onChange={handleChange}
            className={`py-2 text-sm ${
              fieldErrors.password
                ? "border-red-500"
                : ""
            }`}
            disabled={isLoading}
            autoComplete="new-password"
          />

          {fieldErrors.password && (
            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {<LocalizedText text={fieldErrors.password} />}
            </p>
          )}

          {form.password &&
            !fieldErrors.password &&
            validatePassword(form.password).length ===
              0 && (
              <p className="mt-1 text-xs text-green-500 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <LocalizedText text={"Strong password"} leading={""} trailing={" "} /></p>
            )}

          {form.password &&
            validatePassword(form.password).length > 0 && (
              <p className="mt-1 text-xs text-amber-500 flex items-center gap-1">
                <Info className="w-3 h-3" />
                <LocalizedText text={"Password needs:"} leading={""} trailing={""} />{" "}
                {validatePassword(form.password).join(
                  ", "
                )}
              </p>
            )}
        </div>

        {/* =========================================
            Confirm Password
        ========================================= */}

        <div>
          <Label className="text-xs">
            <LocalizedText text={"Confirm Password"} leading={""} trailing={" "} /></Label>

          <PasswordField
            icon={Lock}
            show={showConfirm}
            onToggle={() =>
              setShowConfirm((v) => !v)
            }
            placeholder={translate("Confirm your password")}
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            className={`py-2 text-sm ${
              fieldErrors.confirmPassword
                ? "border-red-500"
                : ""
            }`}
            disabled={isLoading}
            autoComplete="new-password"
          />

          {fieldErrors.confirmPassword && (
            <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {<LocalizedText text={fieldErrors.confirmPassword} />}
            </p>
          )}

          {form.confirmPassword &&
            !fieldErrors.confirmPassword &&
            form.password ===
              form.confirmPassword && (
              <p className="mt-1 text-xs text-green-500 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                <LocalizedText text={"Passwords match"} leading={""} trailing={" "} /></p>
            )}
        </div>

     

        <div>
          <Label className="text-xs">
            <LocalizedText text={"I am a"} leading={""} trailing={" "} /></Label>

          <div className="grid grid-cols-2 gap-2">
            {/* User */}

            <button
              type="button"
              onClick={() => {
                setForm((prev) => ({
                  ...prev,
                  role: "user",
                }));

                setFieldErrors((prev) => ({
                  ...prev,
                  role: null,
                }));
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                form.role === "user"
                  ? "border-[#EB6991] bg-[#FEE4EB] text-[#EB6991]"
                  : "border-[#F0DCE4] bg-white text-[#3D3939]"
              }`}
              disabled={isLoading}
            >
              <LocalizedText text={"Patient / User"} leading={""} trailing={" "} /></button>

            {/* Doctor */}

            <button
              type="button"
              onClick={() => {
                setForm((prev) => ({
                  ...prev,
                  role: "doctor",
                }));

                setFieldErrors((prev) => ({
                  ...prev,
                  role: null,
                }));
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                form.role === "doctor"
                  ? "border-[#EB6991] bg-[#FEE4EB] text-[#EB6991]"
                  : "border-[#F0DCE4] bg-white text-[#3D3939]"
              }`}
              disabled={isLoading}
            >
              <LocalizedText text={"Doctor"} leading={""} trailing={" "} /></button>
          </div>
        </div>

        {/* =========================================
            Doctor Details
        ========================================= */}

        {form.role === "doctor" && (
          <div className="space-y-3 rounded-xl border border-[#F0DCE4] bg-[#FEFAFB] p-4">
            <p className="text-[11px] font-semibold text-[#8F8C8C] mb-2">
              <LocalizedText text={"Doctor details (required for approval)"} leading={""} trailing={" "} /></p>

            {/* Specialization */}

            <div>
              <Label className="text-xs">
                <LocalizedText text={"Specialization"} leading={""} trailing={" "} /></Label>

              <TextField
                icon={Stethoscope}
                name="specialization"
                placeholder={translate("e.g. Gynecology")}
                value={form.specialization}
                onChange={handleChange}
                className={`py-2 text-sm ${
                  fieldErrors.specialization
                    ? "border-red-500"
                    : ""
                }`}
                disabled={isLoading}
              />

              {fieldErrors.specialization && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {<LocalizedText text={fieldErrors.specialization} />}
                </p>
              )}
            </div>

            {/* PMDC Registration Number */}

            <div>
              <Label className="text-xs">
                <LocalizedText text={"PMDC Registration Number"} leading={""} trailing={" "} /></Label>

              <TextField
                icon={IdCard}
                name="pmdcRegistrationNumber"
                placeholder={translate("Enter PMDC registration number")}
                value={
                  form.pmdcRegistrationNumber
                }
                onChange={handleChange}
                className={`py-2 text-sm ${
                  fieldErrors.pmdcRegistrationNumber
                    ? "border-red-500"
                    : ""
                }`}
                disabled={isLoading}
              />

              {fieldErrors.pmdcRegistrationNumber && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {<LocalizedText text={fieldErrors.pmdcRegistrationNumber} />}
                </p>
              )}
            </div>

            {/* Registration Type */}

            <div>
              <Label className="text-xs">
                <LocalizedText text={"Registration Type"} leading={""} trailing={" "} /></Label>

              <select
                name="registrationType"
                value={form.registrationType}
                onChange={handleChange}
                className={`w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none transition ${
                  fieldErrors.registrationType
                    ? "border-red-500 focus:border-red-500"
                    : "border-[#F0DCE4] focus:border-[#EB6991]"
                }`}
                disabled={isLoading}
              >
                <option value="">
                  <LocalizedText text={"Select registration type"} leading={""} trailing={" "} /></option>

                <option value="permanent">
                  <LocalizedText text={"Permanent"} leading={""} trailing={" "} /></option>

                <option value="provisional">
                  <LocalizedText text={"Provisional"} leading={""} trailing={" "} /></option>

                <option value="specialist">
                  <LocalizedText text={"Specialist"} leading={""} trailing={" "} /></option>
              </select>

              {fieldErrors.registrationType && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {<LocalizedText text={fieldErrors.registrationType} />}
                </p>
              )}
            </div>

            {/* Medical Qualification */}

            <div>
              <Label className="text-xs">
                <LocalizedText text={"Medical Qualification"} leading={""} trailing={" "} /></Label>

              <div className="space-y-2">
                {/* Degree */}

                <TextField
                  type="text"
                  placeholder={translate("Degree (e.g. MBBS)")}
                  value={
                    form.qualifications[0].degree
                  }
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      qualifications: [
                        {
                          ...prev.qualifications[0],
                          degree: e.target.value,
                        },
                      ],
                    }));

                    setFieldErrors((prev) => ({
                      ...prev,
                      qualification_degree_0:
                        null,
                    }));
                  }}
                  className={`py-2 text-sm ${
                    fieldErrors
                      .qualification_degree_0
                      ? "border-red-500"
                      : ""
                  }`}
                  disabled={isLoading}
                />

                {fieldErrors.qualification_degree_0 && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {<LocalizedText text={fieldErrors.qualification_degree_0} />}
                  </p>
                )}

                {/* Institution */}

                <TextField
                  type="text"
                  placeholder={translate("Institution")}
                  value={
                    form.qualifications[0]
                      .institution
                  }
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      qualifications: [
                        {
                          ...prev.qualifications[0],
                          institution:
                            e.target.value,
                        },
                      ],
                    }));

                    setFieldErrors((prev) => ({
                      ...prev,
                      qualification_institution_0:
                        null,
                    }));
                  }}
                  className={`py-2 text-sm ${
                    fieldErrors
                      .qualification_institution_0
                      ? "border-red-500"
                      : ""
                  }`}
                  disabled={isLoading}
                />

                {fieldErrors.qualification_institution_0 && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {<LocalizedText text={fieldErrors.qualification_institution_0} />}
                  </p>
                )}

                {/* Completion Year */}

                <TextField
                  type="number"
                  placeholder={translate("Completion year")}
                  value={
                    form.qualifications[0]
                      .completionYear
                  }
                  onChange={(e) => {
                    setForm((prev) => ({
                      ...prev,
                      qualifications: [
                        {
                          ...prev.qualifications[0],
                          completionYear:
                            e.target.value,
                        },
                      ],
                    }));

                    setFieldErrors((prev) => ({
                      ...prev,
                      qualification_year_0: null,
                    }));
                  }}
                  className={`py-2 text-sm ${
                    fieldErrors
                      .qualification_year_0
                      ? "border-red-500"
                      : ""
                  }`}
                  disabled={isLoading}
                />

                {fieldErrors.qualification_year_0 && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {<LocalizedText text={fieldErrors.qualification_year_0} />}
                  </p>
                )}

                {fieldErrors.qualifications && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {<LocalizedText text={fieldErrors.qualifications} />}
                  </p>
                )}
              </div>
            </div>

            {/* Hospital */}

            <div>
              <Label className="text-xs">
                <LocalizedText text={"Hospital / Clinic"} leading={""} trailing={" "} /></Label>

              <TextField
                icon={Building2}
                name="hospital"
                placeholder={translate("e.g. Lahore General Hospital")}
                value={form.hospital}
                onChange={handleChange}
                className={`py-2 text-sm ${
                  fieldErrors.hospital
                    ? "border-red-500"
                    : ""
                }`}
                disabled={isLoading}
              />

              {fieldErrors.hospital && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {<LocalizedText text={fieldErrors.hospital} />}
                </p>
              )}
            </div>

            {/* Years of Experience */}

            <div>
              <Label className="text-xs">
                <LocalizedText text={"Years of Experience"} leading={""} trailing={" "} /></Label>

              <TextField
                icon={BriefcaseMedical}
                type="number"
                min="0"
                name="yearsOfExperience"
                placeholder="e.g. 8"
                value={form.yearsOfExperience}
                onChange={handleChange}
                className={`py-2 text-sm ${
                  fieldErrors.yearsOfExperience
                    ? "border-red-500"
                    : ""
                }`}
                disabled={isLoading}
              />

              {fieldErrors.yearsOfExperience && (
                <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {<LocalizedText text={fieldErrors.yearsOfExperience} />}
                </p>
              )}
            </div>

            {/* Doctor Documents */}

            <DoctorDocumentUpload
              onDocumentsChange={
                handleDocumentsChange
              }
              errors={fieldErrors}
            />
          </div>
        )}

        {/* =========================================
            Terms & Conditions
        ========================================= */}

        <label className="flex items-start gap-1.5 text-xs text-[#3D3939]">
          <input
            type="checkbox"
            name="terms"
            checked={form.terms}
            onChange={handleChange}
            className={`mt-0.5 h-3 w-3 rounded border-[#F0DCE4] text-[#EB6991] focus:ring-[#F33B7D]/30 ${
              fieldErrors.terms
                ? "border-red-500"
                : ""
            }`}
            disabled={isLoading}
          />

          <span>
            <LocalizedText text={"I agree to"} leading={""} trailing={""} />{" "}
            <Link
              to="/terms"
              className="font-semibold text-[#EB6991] hover:underline"
            >
              <LocalizedText text={"Terms & Conditions"} leading={""} trailing={" "} /></Link>{" "}
            <LocalizedText text={"and"} leading={""} trailing={""} />{" "}
            <Link
              to="/privacy"
              className="font-semibold text-[#EB6991] hover:underline"
            >
              <LocalizedText text={"Privacy Policy"} leading={""} trailing={" "} /></Link>
          </span>
        </label>

        {fieldErrors.terms && (
          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {<LocalizedText text={fieldErrors.terms} />}
          </p>
        )}

        {/* =========================================
            Submit
        ========================================= */}

        <Button
          type="submit"
          className="mt-1 py-2 text-sm"
          disabled={isLoading}
        >
          {isLoading
            ? translate("Creating Account...")
            : translate("Create Account")}
        </Button>
      </form>

      {/* =========================================
          Login Link
      ========================================= */}

      <p className="mt-4 text-center text-xs text-[#8F8C8C]">
        <LocalizedText text={"Already have an account?"} leading={""} trailing={""} />{" "}
        <Link
          to="/login"
          className="font-semibold text-[#F33B7D] hover:underline"
        >
          <LocalizedText text={"Login →"} leading={""} trailing={" "} /></Link>
      </p>
    </AuthSplitLayout>
  );
}