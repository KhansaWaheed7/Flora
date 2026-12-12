const express = require("express");

const router = express.Router();

const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const cycleRoutes = require("./cycle.routes");
const adminRoutes = require("./admin.routes");
const profileRoutes = require("./profile.routes");
const pregnancyRoutes = require("./pregnancy.routes");
const pcosRoutes = require("./pcos.routes");
const pregnancyReminderRoutes = require("./pregnancyReminder.routes");
const chatRoutes = require("./chat.routes");
const doctorRoutes = require("./doctor.routes");
const messageRoutes = require("./message.routes");
const gynaeAssistantRoutes = require("./gynaeAssistant.routes");
const medicalReportRoutes = require("./medicalReport.routes");
const doctorVerificationRoutes = require("./doctorVerification.routes");
const adminVerificationRoutes = require("./adminVerification.routes");
const notificationRoutes = require("./notification.routes");
const dashboardRoutes = require("./dashboard.routes");
const dietaryRoutes = require("./dietary.routes");
const exerciseRoutes = require("./exercise.routes");
const educationRoutes = require("./education.routes");
const localizationRoutes = require("./localization.routes");

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/cycles", cycleRoutes);
router.use("/admin", adminRoutes);
router.use("/profile", profileRoutes);
router.use("/pregnancy", pregnancyRoutes);
router.use(
  "/pregnancy/reminders",
  pregnancyReminderRoutes
);
router.use("/pcos", pcosRoutes);
router.use("/chat", chatRoutes);
router.use("/doctor", doctorRoutes);
router.use("/messages", messageRoutes);
router.use("/gynae-assistant", gynaeAssistantRoutes);
router.use("/medical-reports", medicalReportRoutes);
router.use(
  "/doctor-verification",
  doctorVerificationRoutes
);
router.use(
  "/admin/verification",
  adminVerificationRoutes
);
router.use("/notifications", notificationRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/dietary", dietaryRoutes);
router.use("/exercise", exerciseRoutes);
router.use("/education", educationRoutes);
router.use("/localization", localizationRoutes);

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    server: "Flora API",
    version: "1.0.0",
    environment: process.env.NODE_ENV,
    timestamp: new Date(),
  });
});

module.exports = router;