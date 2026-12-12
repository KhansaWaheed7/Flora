const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
  dateOfBirth: Date,
  gender: { type: String, enum: ["Female", "Male", "Prefer not to say"] },
  bloodGroup: { type: String, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
  location: { type: String, trim: true },
  height: { type: Number, min: 50, max: 250 },
  weight: { type: Number, min: 20, max: 300 },
  allergies: [{ type: String, trim: true }],
  medicalConditions: [{ type: String, trim: true }],
  avatar: { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.models.Patient || mongoose.model("Patient", patientSchema);
