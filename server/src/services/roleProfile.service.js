const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const escapeRegex = (value) => value.split('').map((character) => '\\.^$|?*+()[]{}'.includes(character) ? `\\${character}` : character).join('');
const LEGACY_TO_DOCTOR = {
  specialization: 'specialization', hospital: 'hospital', yearsOfExperience: 'yearsOfExperience',
  bio: 'bio', areasOfExpertise: 'areasOfExpertise', languages: 'languages', city: 'city',
  consultationFee: 'consultationFee', weeklySchedule: 'weeklySchedule', scheduleTimezone: 'scheduleTimezone',
};
function toLegacyVerification(verification = {}) {
  return {
    status: verification.status || 'pending',
    pmdcRegistrationNumber: verification.pmdcRegistrationNumber || '',
    registrationType: verification.registrationType || '',
    qualifications: verification.qualifications || [],
    documents: verification.documents || [],
    verifiedAt: verification.verifiedAt,
    verifiedBy: verification.verifiedBy,
    rejectionReason: verification.rejectionReason || '',
  };
}
function attachDoctorProfile(user, profile) {
  if (!user) return null;
  const state = profile || {};
  for (const [legacy, field] of Object.entries(LEGACY_TO_DOCTOR)) {
    Object.defineProperty(user, legacy, {
      configurable: true, enumerable: true,
      get() { return state[field]; },
      set(value) { state[field] = value; },
    });
  }
  Object.defineProperty(user, 'doctorVerification', {
    configurable: true, enumerable: true,
    get() { return state.verification; },
    set(value) { state.verification = value; },
  });
  user.doctorVerification = toLegacyVerification(state.verification);
  const originalToObject = user.toObject.bind(user);
  user.toObject = (options) => ({ ...originalToObject(options), ...Object.fromEntries(Object.keys(LEGACY_TO_DOCTOR).map((key) => [key, state[key]])), doctorVerification: toLegacyVerification(state.verification) });
  user.toJSON = () => user.toObject();
  const originalSave = user.save.bind(user);
  user.save = async (...args) => {
    await originalSave(...args);
    const payload = {};
    for (const field of Object.values(LEGACY_TO_DOCTOR)) payload[field] = state[field];
    payload.verification = toLegacyVerification(state.verification);
    await Doctor.findOneAndUpdate(
      { userId: user._id },
      { $set: payload, $setOnInsert: { userId: user._id } },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    );
    return user;
  };
  return user;
}
async function getDoctorAccount(userId, { select } = {}) {
  const userQuery = User.findOne({ _id: userId, role: 'doctor' });
  userQuery.select(select || 'fullName email phone age profilePicture role accountStatus isEmailVerified createdAt updatedAt');
  const [user, profile] = await Promise.all([
    userQuery,
    Doctor.findOne({ userId }).lean(),
  ]);
  return attachDoctorProfile(user, profile);
}
async function findDoctorAccounts({ status, search = '', page, limit, sort = { createdAt: -1 } } = {}) {
  const statusFilter = status ? { 'verification.status': status } : {};
  const statusRows = await Doctor.find(statusFilter).select('userId').lean();
  const statusIds = statusRows.map((row) => row.userId);
  const userFilter = { role: 'doctor', _id: { $in: statusIds } };

  if (search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    const matchingProfiles = await Doctor.find({
      ...statusFilter,
      $or: [
        { specialization: regex },
        { hospital: regex },
        { 'verification.pmdcRegistrationNumber': regex },
      ],
    }).select('userId').lean();
    userFilter.$or = [
      { fullName: regex },
      { email: regex },
      { _id: { $in: matchingProfiles.map((profile) => profile.userId) } },
    ];
  }

  const query = User.find(userFilter).select('fullName email phone age profilePicture role accountStatus isEmailVerified createdAt updatedAt').sort(sort);
  if (Number.isFinite(page) && Number.isFinite(limit)) query.skip((page - 1) * limit).limit(limit);
  const users = await query;
  const profiles = await Doctor.find({ userId: { $in: users.map((user) => user._id) } }).lean();
  const byId = new Map(profiles.map((profile) => [String(profile.userId), profile]));
  return users.map((user) => attachDoctorProfile(user, byId.get(String(user._id))));
}

async function countDoctorAccounts(status, search = '') {
  const statusFilter = status ? { 'verification.status': status } : {};
  const statusRows = await Doctor.find(statusFilter).select('userId').lean();
  const statusIds = statusRows.map((profile) => profile.userId);
  const userFilter = { role: 'doctor', _id: { $in: statusIds } };
  if (search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    const matchingProfiles = await Doctor.find({
      ...statusFilter,
      $or: [
        { specialization: regex },
        { hospital: regex },
        { 'verification.pmdcRegistrationNumber': regex },
      ],
    }).select('userId').lean();
    userFilter.$or = [
      { fullName: regex },
      { email: regex },
      { _id: { $in: matchingProfiles.map((profile) => profile.userId) } },
    ];
  }
  return User.countDocuments(userFilter);
}

async function ensurePatientProfile(userId) {
  return Patient.findOneAndUpdate(
    { userId }, { $setOnInsert: { userId } },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
}
module.exports = { attachDoctorProfile, getDoctorAccount, findDoctorAccounts, countDoctorAccounts, ensurePatientProfile };
