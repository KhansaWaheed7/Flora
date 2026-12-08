import { Routes, Route, Navigate } from "react-router-dom";
import LocalizationDomBridge from "./components/common/LocalizationDomBridge";
import AIConsentGate from "./components/common/AIConsentGate";

import LandingPage from "./pages/public/Landing/LandingPage";
import TermsAndConditions from "./pages/public/TermsAndConditions";
import PrivacyPolicy from "./pages/public/PrivacyPolicy";

import LoginPage from "./pages/auth/Login/LoginPage";
import RegisterPage from "./pages/auth/Register/RegisterPage";
import ForgotPasswordPage from "./pages/auth/ForgetPassword/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPassword/ResetPasswordPage";
import VerifyEmailPage from "./pages/auth/VerifyEmail/VerifyEmailPage";

import DashboardPage from "./pages/dashboard/DashboardPage";
import ProfilePage from "./pages/profile/ProfilePage";
import ProfileDetailsPage from "./pages/profile/ProfileDetailsPage";
import EditProfilePage from "./pages/profile/EditProfilePage";
import SettingsPage from "./pages/settings/SettingsPage";
import NotificationsPage from "./pages/notifications/NotificationsPage";

import CycleTrackerDashboard from "./pages/cycle-tracker/CycleTrackerDashboard";
import DietNutritionPage from "./pages/diet-nutrition/DietNutritionPage";
import ExercisePage from "./pages/exercise/ExercisePage";
import LogPeriod from "./pages/cycle-tracker/LogPeriod";
import EditCycle from "./pages/cycle-tracker/EditCycle";
import CycleHistory from "./pages/cycle-tracker/CycleHistory";
import CycleDetails from "./pages/cycle-tracker/CycleDetails";
import Predictions from "./pages/cycle-tracker/Predictions";
import CycleStatistics from "./pages/cycle-tracker/CycleStatistics";

import PCOSIntro from "./pages/pcos-detection/PCOSIntro";
import PCOSQuestionnaire from "./pages/pcos-detection/PCOSQuestionnaire";
import PCOSAnalyzing from "./pages/pcos-detection/PCOSAnalyzing";
import PCOSResult from "./pages/pcos-detection/PCOSResult";
import PCOSRecommendations from "./pages/pcos-detection/PCOSRecommendations";
import PCOSHistory from "./pages/pcos-detection/PCOSHistory";
import PCOSDetails from "./pages/pcos-detection/PCOSDetails";

import PregnancyDashboard from "./pages/pregnancy/PregnancyDashboard";
import RegisterPregnancy from "./pages/pregnancy/RegisterPregnancy";
import PregnancyOverview from "./pages/pregnancy/PregnancyOverview";
import PregnancyTimeline from "./pages/pregnancy/PregnancyTimeline";
import WeeklyGuide from "./pages/pregnancy/WeeklyGuide";
import WeekDetails from "./pages/pregnancy/WeekDetails";
import PregnancyReminders from "./pages/pregnancy/PregnancyReminders";
import ReminderDetails from "./pages/pregnancy/ReminderDetails";

// ===== ADMIN PORTAL IMPORTS =====
import AdminRoute from "./routes/AdminRoute";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import DoctorApproval from "./pages/admin/DoctorApproval";
import DoctorDetails from "./pages/admin/DoctorDetails";
import UsersManagement from "./pages/admin/UsersManagement";
import DoctorManagement from "./pages/admin/DoctorManagement";
import Consultations from "./pages/admin/Consultations";
import Notifications from "./pages/admin/Notifications";
import AdminSettings from "./pages/admin/Settings";
import EducationManagement from "./pages/admin/EducationManagement";
import EducationResourcesManagement from "./pages/admin/EducationResourcesManagement";
import EducationLibrary from "./pages/education/EducationLibrary";
import EducationArticle from "./pages/education/EducationArticle";

// ===== DOCTOR PORTAL IMPORTS =====
import DoctorRoute from "./routes/DoctorRoute";
import DoctorDashboard from "./pages/doctor-portal/DoctorDashboard";
import ConsultationRequests from "./pages/doctor-portal/ConsultationRequests";
import ActivePatients from "./pages/doctor-portal/ActivePatients";
import DoctorChat from "./pages/doctor-portal/DoctorChat";
import ClosedConsultations from "./pages/doctor-portal/ClosedConsultations";

import DoctorVerification from "./pages/doctor-portal/DoctorVerification";

// ===== MAIN BRANCH IMPORTS =====
import ProtectedRoute from "./routes/ProtectedRoute";
import GynaeAssistantPage from "./pages/gynae-assistant/GynaeAssistantPage";
import GynaeConversationHistoryPage from "./pages/gynae-assistant/GynaeConversationHistoryPage";
import GynaeConversationDetailPage from "./pages/gynae-assistant/GynaeConversationDetailPage";
import MedicalReportsPage from "./pages/medical-reports/MedicalReportsPage";
import UploadMedicalReportPage from "./pages/medical-reports/UploadMedicalReportPage";
import ReportProcessingPage from "./pages/medical-reports/ReportProcessingPage";
import MedicalReportDetailsPage from "./pages/medical-reports/MedicalReportDetailsPage";

// ===== FEATURE/CHAT IMPORTS =====
import FindDoctor from "./pages/chat/FindDoctor";

import ConsultationRequestConfirmation from "./pages/chat/ConsultationRequestConfirmation";
import MyConsultations from "./pages/chat/MyConsultations";
import PendingConsultation from "./pages/chat/PendingConsultation";
import RejectedConsultation from "./pages/chat/RejectedConsultation";
import ChatWithDoctor from "./pages/chat/ChatWithDoctor";
import ConsultationClosed from "./pages/chat/ConsultationClosed";
import DoctorMessages from "./pages/doctor-portal/DoctorMessages";
import DoctorSchedule from "./pages/doctor-portal/DoctorSchedule";
import DoctorNotifications from "./pages/doctor-portal/DoctorNotifications";
import DoctorProfile from "./pages/doctor-portal/DoctorProfile";
import PatientDoctorProfile from "./pages/chat/DoctorProfile";
import DoctorProfileDetails from "./pages/doctor-portal/DoctorProfileDetails";
import DoctorEditProfile from "./pages/doctor-portal/DoctorEditProfile";
import DoctorSettings from "./pages/doctor-portal/DoctorSettings";
import ConsultationDoctorProfile from "./pages/chat/ConsultationDoctorProfile";
import PatientProfile from "./pages/doctor-portal/PatientProfile";

function App() {
  return (
    <>
      <LocalizationDomBridge />
      <Routes>
      {/* ==================== PUBLIC ROUTES ==================== */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/terms" element={<TermsAndConditions />} />
      <Route path="/privacy" element={<PrivacyPolicy />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
      <Route path="/verify-email/:token" element={<VerifyEmailPage />} />

      {/* ==================== DASHBOARD ==================== */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* ==================== PROFILE ==================== */}
      <Route
        path="/profile/details"
        element={
          <ProtectedRoute>
            <ProfileDetailsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/edit"
        element={
          <ProtectedRoute>
            <EditProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <NotificationsPage />
          </ProtectedRoute>
        }
      />

      {/* ==================== EDUCATION LIBRARY ==================== */}
      <Route path="/education" element={<ProtectedRoute><EducationLibrary /></ProtectedRoute>} />
      <Route path="/education/:identifier" element={<ProtectedRoute><EducationArticle /></ProtectedRoute>} />

      {/* ==================== DIET & NUTRITION ==================== */}
      <Route
        path="/diet-nutrition"
        element={
          <ProtectedRoute>
            <DietNutritionPage />
          </ProtectedRoute>
        }
      />

      {/* ==================== EXERCISE ==================== */}
      <Route
        path="/exercise"
        element={
          <ProtectedRoute>
            <ExercisePage />
          </ProtectedRoute>
        }
      />

      {/* ==================== CYCLE TRACKER ==================== */}
      <Route
        path="/cycle-tracker"
        element={
          <ProtectedRoute>
            <CycleTrackerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cycle-tracker/log"
        element={
          <ProtectedRoute>
            <LogPeriod />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cycle-tracker/history"
        element={
          <ProtectedRoute>
            <CycleHistory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cycle-tracker/predictions"
        element={
          <ProtectedRoute>
            <Predictions />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cycle-tracker/statistics"
        element={
          <ProtectedRoute>
            <CycleStatistics />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cycle-tracker/:id/edit"
        element={
          <ProtectedRoute>
            <EditCycle />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cycle-tracker/:id"
        element={
          <ProtectedRoute>
            <CycleDetails />
          </ProtectedRoute>
        }
      />

      {/* ==================== PCOS DETECTION ==================== */}
      <Route
        path="/pcos-detection"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="pcos-detection"><PCOSIntro /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/pcos-detection/assessment"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="pcos-detection"><PCOSQuestionnaire /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/pcos-detection/analyzing"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="pcos-detection"><PCOSAnalyzing /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/pcos-detection/result"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="pcos-detection"><PCOSResult /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/pcos-detection/recommendations"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="pcos-detection"><PCOSRecommendations /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/pcos-detection/history"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="pcos-detection"><PCOSHistory /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/pcos-detection/:id"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="pcos-detection"><PCOSDetails /></AIConsentGate>
          </ProtectedRoute>
        }
      />

      {/* ==================== PREGNANCY ==================== */}
      <Route
        path="/pregnancy"
        element={
          <ProtectedRoute>
            <PregnancyDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pregnancy/register"
        element={
          <ProtectedRoute>
            <RegisterPregnancy />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pregnancy/overview"
        element={
          <ProtectedRoute>
            <PregnancyOverview />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pregnancy/timeline"
        element={
          <ProtectedRoute>
            <PregnancyTimeline />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pregnancy/weekly-guide"
        element={
          <ProtectedRoute>
            <WeeklyGuide />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pregnancy/weekly-guide/:week"
        element={
          <ProtectedRoute>
            <WeekDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pregnancy/reminders"
        element={
          <ProtectedRoute>
            <PregnancyReminders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pregnancy/reminders/:id"
        element={
          <ProtectedRoute>
            <ReminderDetails />
          </ProtectedRoute>
        }
      />

      {/* ==================== GYNAE ASSISTANT (MAIN BRANCH) ==================== */}
      <Route
        path="/gynae-assistant"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="gynae-assistant"><GynaeAssistantPage /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/gynae-assistant/history"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="gynae-assistant"><GynaeConversationHistoryPage /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/gynae-assistant/history/:id"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="gynae-assistant"><GynaeConversationDetailPage /></AIConsentGate>
          </ProtectedRoute>
        }
      />

      {/* ==================== MEDICAL REPORTS (MAIN BRANCH) ==================== */}
      <Route
        path="/medical-reports"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="medical-reports"><MedicalReportsPage /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/medical-reports/upload"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="medical-reports"><UploadMedicalReportPage /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/medical-reports/:id/processing"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="medical-reports"><ReportProcessingPage /></AIConsentGate>
          </ProtectedRoute>
        }
      />
      <Route
        path="/medical-reports/:id"
        element={
          <ProtectedRoute>
            <AIConsentGate moduleKey="medical-reports"><MedicalReportDetailsPage /></AIConsentGate>
          </ProtectedRoute>
        }
      />

      {/* ==================== CHAT / CONSULTATIONS ==================== */}
      <Route
        path="/chat/find-doctor"
        element={
          <ProtectedRoute>
            <FindDoctor />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/doctor/:id"
        element={
          <ProtectedRoute>
            <PatientDoctorProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/request-sent"
        element={
          <ProtectedRoute>
            <ConsultationRequestConfirmation />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/my-consultations"
        element={
          <ProtectedRoute>
            <MyConsultations />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/:id/pending"
        element={
          <ProtectedRoute>
            <PendingConsultation />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/:id/rejected"
        element={
          <ProtectedRoute>
            <RejectedConsultation />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/:id/closed"
        element={
          <ProtectedRoute>
            <ConsultationClosed />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/:id/doctor-profile"
        element={
          <ProtectedRoute>
            <ConsultationDoctorProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat/:id"
        element={
          <ProtectedRoute>
            <ChatWithDoctor />
          </ProtectedRoute>
        }
      />

      {/* ==================== ADMIN PORTAL ==================== */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/doctor-approval"
        element={
          <AdminRoute>
            <DoctorApproval />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/doctor-details/:id"
        element={
          <AdminRoute>
            <DoctorDetails />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <AdminRoute>
            <UsersManagement />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/doctors"
        element={
          <AdminRoute>
            <DoctorManagement />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/consultations"
        element={
          <AdminRoute>
            <Consultations />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/notifications"
        element={
          <AdminRoute>
            <Notifications />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/education"
        element={
          <AdminRoute>
            <EducationManagement />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/education/resources"
        element={
          <AdminRoute>
            <EducationResourcesManagement />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <AdminRoute>
            <AdminSettings />
          </AdminRoute>
        }
      />

      {/* ==================== DOCTOR PORTAL ==================== */}
      <Route
        path="/doctor/dashboard"
        element={
          <DoctorRoute>
            <DoctorDashboard />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/consultation-requests"
        element={
          <DoctorRoute>
            <ConsultationRequests />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/active-patients"
        element={
          <DoctorRoute>
            <ActivePatients />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/messages/:id"
        element={
          <DoctorRoute>
            <DoctorChat />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/patient/:id"
        element={
          <DoctorRoute>
            <PatientProfile />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/closed-consultations"
        element={
          <DoctorRoute>
            <ClosedConsultations />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/verification"
        element={
          <DoctorRoute>
            <DoctorVerification />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/messages"
        element={
          <DoctorRoute>
            <DoctorMessages />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/schedule"
        element={
          <DoctorRoute>
            <DoctorSchedule />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/notifications"
        element={
          <DoctorRoute>
            <DoctorNotifications />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/profile"
        element={
          <DoctorRoute>
            <DoctorProfile />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/profile/details"
        element={
          <DoctorRoute>
            <DoctorProfileDetails />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/profile/edit"
        element={
          <DoctorRoute>
            <DoctorEditProfile />
          </DoctorRoute>
        }
      />
      <Route
        path="/doctor/settings"
        element={
          <DoctorRoute>
            <DoctorSettings />
          </DoctorRoute>
        }
      />

      {/* ==================== FALLBACK ==================== */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App;