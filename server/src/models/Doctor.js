const mongoose = require("mongoose");

const qualificationSchema = new mongoose.Schema({
  degree: { type: String, trim: true, default: "" },
  institution: { type: String, trim: true, default: "" },
  completionYear: { type: Number },
}, { _id: false });

const documentSchema = new mongoose.Schema({
  type: { type: String, enum: ["pmdc_certificate", "medical_degree", "specialist_certificate", "identity_document", "other"] },
  url: { type: String, default: "" },
  publicId: { type: String, default: "" },
  resourceType: { type: String, default: "auto" },
  originalName: { type: String, default: "" },
  uploadedAt: { type: Date, default: Date.now },
});

const scheduleSlotSchema = new mongoose.Schema({
  start: { type: String, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
  end: { type: String, match: /^([01]\d|2[0-3]):[0-5]\d$/ },
}, { _id: false });

const scheduleDaySchema = new mongoose.Schema({
  day: { type: Number, min: 0, max: 6, required: true },
  enabled: { type: Boolean, default: false },
  slots: { type: [scheduleSlotSchema], default: [] },
}, { _id: false });

const doctorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
  specialization: { type: String, trim: true, default: "" },
  hospital: { type: String, trim: true, default: "" },
  yearsOfExperience: { type: Number, min: 0, default: 0 },
  bio: { type: String, trim: true, maxlength: 1000, default: "" },
  areasOfExpertise: { type: [String], default: [] },
  languages: { type: [String], default: [] },
  city: { type: String, trim: true, default: "" },
  consultationFee: { type: Number, min: 0, default: null },
  weeklySchedule: { type: [scheduleDaySchema], default: [] },
  scheduleTimezone: { type: String, default: "Asia/Karachi" },
  verification: {
    status: { type: String, enum: ["pending", "verified", "rejected", "suspended"], default: "pending" },
    pmdcRegistrationNumber: { type: String, trim: true, default: "" },
    registrationType: { type: String, enum: ["permanent", "provisional", "specialist", ""], default: "" },
    qualifications: { type: [qualificationSchema], default: [] },
    documents: { type: [documentSchema], default: [] },
    verifiedAt: Date,
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    rejectionReason: { type: String, trim: true, default: "" },
  },
}, { timestamps: true });

doctorSchema.index({ "verification.status": 1, specialization: 1 });
doctorSchema.index({ hospital: 1 });

module.exports = mongoose.models.Doctor || mongoose.model("Doctor", doctorSchema);
