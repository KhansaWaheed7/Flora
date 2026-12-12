/**
 * One-time, repeatable migration from legacy User/Profile fields into the
 * dedicated Patient and Doctor collections.
 *
 * Run with: npm run migrate:role-profiles
 *
 * The script creates/updates the dedicated record first, verifies that it can
 * be read back, and only then unsets legacy doctor fields from User. It never
 * changes User._id, so existing foreign keys (Chat, Message, Notification,
 * AuditLog, etc.) remain valid.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Profile = require('../src/models/Profile');
const Patient = require('../src/models/Patient');
const Doctor = require('../src/models/Doctor');

const LEGACY_DOCTOR_FIELDS = [
  'specialization', 'hospital', 'yearsOfExperience', 'doctorVerification',
  'bio', 'areasOfExpertise', 'languages', 'city', 'consultationFee',
  'weeklySchedule', 'scheduleTimezone',
];

function legacyDoctorPayload(user) {
  return {
    specialization: user.specialization || '',
    hospital: user.hospital || '',
    yearsOfExperience: Number(user.yearsOfExperience || 0),
    bio: user.bio || '',
    areasOfExpertise: user.areasOfExpertise || [],
    languages: user.languages || [],
    city: user.city || '',
    consultationFee: user.consultationFee ?? null,
    weeklySchedule: user.weeklySchedule || [],
    scheduleTimezone: user.scheduleTimezone || 'Asia/Karachi',
    verification: {
      status: user.doctorVerification?.status || 'pending',
      pmdcRegistrationNumber: user.doctorVerification?.pmdcRegistrationNumber || '',
      registrationType: user.doctorVerification?.registrationType || '',
      qualifications: user.doctorVerification?.qualifications || [],
      documents: user.doctorVerification?.documents || [],
      verifiedAt: user.doctorVerification?.verifiedAt,
      verifiedBy: user.doctorVerification?.verifiedBy,
      rejectionReason: user.doctorVerification?.rejectionReason || '',
    },
  };
}

async function migrate() {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!mongoUri) throw new Error('MONGODB_URI (or MONGO_URI) is not configured.');
  await mongoose.connect(mongoUri);

  const users = await User.collection.find({ role: { $in: ['user', 'doctor'] } }).toArray();
  let patientsMigrated = 0;
  let doctorsMigrated = 0;
  let legacyDoctorFieldsRemoved = 0;

  for (const user of users) {
    if (user.role === 'doctor') {
      const existing = await Doctor.findOne({ userId: user._id }).lean();
      const legacy = legacyDoctorPayload(user);
      if (!existing) {
        await Doctor.create({ userId: user._id, ...legacy });
      } else {
        // Fill gaps left by an earlier partial migration without replacing
        // values that have since been edited in the dedicated Doctor record.
        const fill = {};
        for (const field of ['specialization', 'hospital', 'bio', 'city']) {
          if (!existing[field] && legacy[field]) fill[field] = legacy[field];
        }
        for (const field of ['yearsOfExperience']) {
          if ((existing[field] === undefined || existing[field] === null || existing[field] === 0) && legacy[field]) fill[field] = legacy[field];
        }
        for (const field of ['consultationFee']) {
          if ((existing[field] === undefined || existing[field] === null) && legacy[field] !== null) fill[field] = legacy[field];
        }
        for (const field of ['areasOfExpertise', 'languages', 'weeklySchedule']) {
          if ((!existing[field] || existing[field].length === 0) && legacy[field]?.length) fill[field] = legacy[field];
        }
        if (!existing.scheduleTimezone && legacy.scheduleTimezone) fill.scheduleTimezone = legacy.scheduleTimezone;
        const oldVerification = existing.verification || {};
        const newVerification = legacy.verification;
        for (const field of ['pmdcRegistrationNumber', 'registrationType', 'rejectionReason']) {
          if (!oldVerification[field] && newVerification[field]) fill[`verification.${field}`] = newVerification[field];
        }
        if ((!oldVerification.status || oldVerification.status === 'pending') && newVerification.status !== 'pending') fill['verification.status'] = newVerification.status;
        for (const field of ['qualifications', 'documents']) {
          if ((!oldVerification[field] || oldVerification[field].length === 0) && newVerification[field]?.length) fill[`verification.${field}`] = newVerification[field];
        }
        for (const field of ['verifiedAt', 'verifiedBy']) {
          if (!oldVerification[field] && newVerification[field]) fill[`verification.${field}`] = newVerification[field];
        }
        if (Object.keys(fill).length) await Doctor.updateOne({ userId: user._id }, { $set: fill });
      }
      const verified = await Doctor.exists({ userId: user._id });
      if (!verified) throw new Error(`Doctor migration verification failed for ${user._id}`);
      const unset = Object.fromEntries(LEGACY_DOCTOR_FIELDS.map((field) => [field, '']));
      await User.collection.updateOne({ _id: user._id }, { $unset: unset });
      doctorsMigrated += 1;
      legacyDoctorFieldsRemoved += 1;
      continue;
    }

    const oldProfile = await Profile.findOne({ user: user._id }).lean();
    const existingPatient = await Patient.findOne({ userId: user._id });
    if (!existingPatient) {
      await Patient.create({
        userId: user._id,
        ...(oldProfile ? {
          dateOfBirth: oldProfile.dateOfBirth,
          gender: oldProfile.gender,
          bloodGroup: oldProfile.bloodGroup,
          location: oldProfile.location,
          height: oldProfile.height,
          weight: oldProfile.weight,
          allergies: oldProfile.allergies || [],
          medicalConditions: oldProfile.medicalConditions || [],
          avatar: oldProfile.avatar || '',
        } : {}),
      });
    } else if (oldProfile) {
      const fillOnlyMissing = {};
      for (const field of ['dateOfBirth', 'gender', 'bloodGroup', 'location', 'height', 'weight', 'avatar']) {
        if (existingPatient[field] === undefined || existingPatient[field] === null || existingPatient[field] === '') {
          if (oldProfile[field] !== undefined && oldProfile[field] !== null && oldProfile[field] !== '') fillOnlyMissing[field] = oldProfile[field];
        }
      }
      for (const field of ['allergies', 'medicalConditions']) {
        if ((!existingPatient[field] || existingPatient[field].length === 0) && oldProfile[field]?.length) fillOnlyMissing[field] = oldProfile[field];
      }
      if (Object.keys(fillOnlyMissing).length) await Patient.updateOne({ userId: user._id }, { $set: fillOnlyMissing });
    }
    if (!(await Patient.exists({ userId: user._id }))) {
      throw new Error(`Patient migration verification failed for ${user._id}`);
    }
    patientsMigrated += 1;
  }

  console.log('Role profile migration completed successfully.');
  console.log(`Patient records verified: ${patientsMigrated}`);
  console.log(`Doctor records verified: ${doctorsMigrated}`);
  console.log(`User documents cleaned of legacy doctor fields: ${legacyDoctorFieldsRemoved}`);
  console.log('User IDs and existing chat/appointment/notification references were preserved.');
}

migrate()
  .catch((error) => {
    console.error('Role profile migration failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
