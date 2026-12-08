const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const AuditLog = require("../models/AuditLog");
const Chat = require("../models/Chat");
const Notification = require("../models/Notification");
const { randomUUID } = require("crypto");
const { emitToUser } = require("../socket/services/socketEmitter");
const SOCKET_EVENTS = require("../constants/socketEvents");


// Pending Doctors
const getPendingDoctors = async () => {
  return await User.find({
    role: "doctor",
    "doctorVerification.status": "pending",
  }).select("-password -refreshToken");
};


// Verified Doctors — Search + Pagination

const getDoctors = async (
  page = 1,
  limit = 10,
  search = ""
) => {
  const skip = (page - 1) * limit;

  const filter = {
    role: "doctor",
    "doctorVerification.status": "verified",
  };

  if (search.trim()) {
    filter.$or = [
      {
        fullName: {
          $regex: search.trim(),
          $options: "i",
        },
      },
      {
        email: {
          $regex: search.trim(),
          $options: "i",
        },
      },
      {
        specialization: {
          $regex: search.trim(),
          $options: "i",
        },
      },
      {
        hospital: {
          $regex: search.trim(),
          $options: "i",
        },
      },
    ];
  }

  const [doctors, totalDoctors] = await Promise.all([
    User.find(filter)
      .select("-password -refreshToken")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    User.countDocuments(filter),
  ]);

  return {
    doctors,
    pagination: {
      page,
      limit,
      totalDoctors,
      totalPages: Math.ceil(totalDoctors / limit),
      hasNextPage: page * limit < totalDoctors,
      hasPreviousPage: page > 1,
    },
  };
};


// Approve Doctor

const approveDoctor = async (doctorId, adminId) => {
  const doctor = await User.findById(doctorId);

  if (!doctor || doctor.role !== "doctor") {
    throw new ApiError(404, "Doctor not found.");
  }

  if (doctor.doctorVerification.status === "verified") {
    throw new ApiError(400, "Doctor is already verified.");
  }

  doctor.doctorVerification.status = "verified";
  doctor.doctorVerification.verifiedAt = new Date();
  doctor.doctorVerification.verifiedBy = adminId;
  doctor.doctorVerification.rejectionReason = "";
  doctor.accountStatus = "active";

  await doctor.save();

  await AuditLog.create({
    admin: adminId,
    action: "APPROVE_DOCTOR",
    targetUser: doctor._id,
    details: "Doctor account verified and approved.",
  });

  return doctor;
};


// Reject Doctor
const rejectDoctor = async (doctorId, adminId) => {
  const doctor = await User.findById(doctorId);

  if (!doctor || doctor.role !== "doctor") {
    throw new ApiError(404, "Doctor not found.");
  }

  if (doctor.doctorVerification.status === "verified") {
    throw new ApiError(400, "Verified doctor cannot be rejected.");
  }

  doctor.doctorVerification.status = "rejected";
  doctor.doctorVerification.verifiedAt = null;
  doctor.doctorVerification.verifiedBy = adminId;
  doctor.accountStatus = "suspended";

  await doctor.save();

  await AuditLog.create({
    admin: adminId,
    action: "REJECT_DOCTOR",
    targetUser: doctor._id,
    details: "Doctor account rejected.",
  });

  return doctor;
};


// Admin Dashboard Statistics

const getDashboardStats = async () => {
  const [
    totalPatients,
    totalDoctors,
    pendingDoctors,
    suspendedAccounts,
  ] = await Promise.all([
    // Only email-verified patients
    User.countDocuments({
      role: "user",
      isEmailVerified: true,
    }),

    // Only admin-approved / verified doctors
    User.countDocuments({
      role: "doctor",
      "doctorVerification.status": "verified",
    }),

    // Doctors waiting for admin approval
    User.countDocuments({
      role: "doctor",
      "doctorVerification.status": "pending",
    }),

    User.countDocuments({
      accountStatus: "suspended",
    }),
  ]);

  return {
    totalPatients,
    totalDoctors,
    pendingDoctors,
    suspendedAccounts,
  };
};


// Get All Patients

const getPatients = async (page = 1, limit = 10, search = "") => {
  const skip = (page - 1) * limit;
  const filter = { role: "user" };

  if (search.trim()) {
    filter.$or = [
      { fullName: { $regex: search.trim(), $options: "i" } },
      { email: { $regex: search.trim(), $options: "i" } },
    ];
  }

  const [patients, totalPatients] = await Promise.all([
    User.find(filter)
      .select("-password -refreshToken")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    User.countDocuments(filter),
  ]);

  return {
    patients,
    pagination: {
      page,
      limit,
      totalPatients,
      totalPages: Math.ceil(totalPatients / limit),
      hasNextPage: page * limit < totalPatients,
      hasPreviousPage: page > 1,
    },
  };
};


// Update Patient Account Status

const updatePatientStatus = async (patientId, status, adminId) => {
  const patient = await User.findById(patientId);

  if (!patient || patient.role !== "user") {
    throw new ApiError(404, "Patient not found.");
  }

  if (status !== "active" && status !== "suspended") {
    throw new ApiError(400, "Invalid account status.");
  }

  patient.accountStatus = status;
  await patient.save();

  await AuditLog.create({
    admin: adminId,
    action: status === "suspended" ? "SUSPEND_PATIENT" : "REACTIVATE_PATIENT",
    targetUser: patient._id,
    details: `Patient account ${status}.`,
  });

  return patient;
};

// Update Doctor Account Status

const updateDoctorStatus = async (doctorId, status, adminId) => {
  const doctor = await User.findById(doctorId);

  if (!doctor || doctor.role !== "doctor") {
    throw new ApiError(404, "Doctor not found.");
  }

  if (status !== "active" && status !== "suspended") {
    throw new ApiError(400, "Invalid account status.");
  }

  doctor.accountStatus = status;
  await doctor.save();

  await AuditLog.create({
    admin: adminId,
    action: status === "suspended" ? "SUSPEND_DOCTOR" : "REACTIVATE_DOCTOR",
    targetUser: doctor._id,
    details: `Doctor account ${status}.`,
  });

  return doctor;
};


// Get Audit Logs

const getAuditLogs = async (page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  const [logs, totalLogs] = await Promise.all([
    AuditLog.find()
      .populate("admin", "fullName email")
      .populate("targetUser", "fullName email role")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    AuditLog.countDocuments(),
  ]);

  return {
    logs,
    pagination: {
      page,
      limit,
      totalLogs,
      totalPages: Math.ceil(totalLogs / limit),
      hasNextPage: page * limit < totalLogs,
      hasPreviousPage: page > 1,
    },
  };
};


// Suspend Doctor

const suspendDoctor = async (doctorId, adminId, reason = "") => {
  const doctor = await User.findById(doctorId);

  if (!doctor || doctor.role !== "doctor") {
    throw new ApiError(404, "Doctor not found.");
  }

  if (doctor.accountStatus === "suspended") {
    throw new ApiError(400, "Doctor is already suspended.");
  }

  // Update account status
  doctor.accountStatus = "suspended";

  doctor.doctorVerification.rejectionReason = reason || "Account suspended by admin";
  
  await doctor.save();

  await AuditLog.create({
    admin: adminId,
    action: "SUSPEND_DOCTOR",
    targetUser: doctor._id,
    details: `Doctor account suspended. Reason: ${reason || "No reason provided"}`,
  });

  return doctor;
};


// Consultation overview (metadata only; message content is never exposed to admins).
const getConsultationOverview = async () => {
  const [total, pending, active, closed, rejected, recent] = await Promise.all([
    Chat.countDocuments(),
    Chat.countDocuments({ status: "pending" }),
    Chat.countDocuments({ status: "active" }),
    Chat.countDocuments({ status: "closed" }),
    Chat.countDocuments({ status: "rejected" }),
    Chat.find().select("status createdAt updatedAt acceptedAt closedAt").sort({ createdAt: -1 }).limit(8)
      .populate("patient", "fullName").populate("doctor", "fullName").lean(),
  ]);
  return { total, pending, active, closed, rejected, recent };
};

const broadcastNotification = async ({ title, message, priority = "normal", audience = "all" }) => {
  const filter = { accountStatus: "active", role: { $in: audience === "patients" ? ["user"] : audience === "doctors" ? ["doctor"] : ["user", "doctor"] } };
  const recipients = await User.find(filter).select("_id").lean();
  if (!recipients.length) return { sent: 0 };
  const campaignId = randomUUID();
  const docs = recipients.map(({ _id }) => ({
    user: _id, type: "system", title: title.trim(), message: message.trim(), priority,
    uniqueKey: `admin-broadcast-${campaignId}-${_id}`, metadata: { campaignId, source: "admin" },
  }));
  const created = await Notification.insertMany(docs, { ordered: false });
  const unreadByUser = await Promise.all(recipients.map(async ({ _id }) => ({
    id: _id.toString(), count: await Notification.countDocuments({ user: _id, read: false }),
  })));
  const countMap = new Map(unreadByUser.map((x) => [x.id, x.count]));
  created.forEach((notification) => {
    const userId = notification.user.toString();
    emitToUser(userId, SOCKET_EVENTS.NOTIFICATION_CREATED, { notification: notification.toObject(), unreadCount: countMap.get(userId) || 0 });
    emitToUser(userId, SOCKET_EVENTS.NOTIFICATION_COUNT_UPDATED, { unreadCount: countMap.get(userId) || 0 });
  });
  return { sent: created.length, campaignId };
};

module.exports = {
  getConsultationOverview,
  broadcastNotification,
  getDashboardStats,
  getPendingDoctors,
  getDoctors,
  approveDoctor,
  rejectDoctor,
  getPatients,
  updatePatientStatus,
  updateDoctorStatus,
  getAuditLogs,
  suspendDoctor,
};