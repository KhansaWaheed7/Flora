require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Patient = require('../src/models/Patient');
const Doctor = require('../src/models/Doctor');

async function verify() {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!mongoUri) throw new Error('MONGODB_URI (or MONGO_URI) is not configured.');
  await mongoose.connect(mongoUri);

  const [patientUsers, doctorUsers, patients, doctors, legacyDoctors] = await Promise.all([
    User.collection.find({ role: 'user' }).project({ _id: 1 }).toArray(),
    User.collection.find({ role: 'doctor' }).project({ _id: 1 }).toArray(),
    Patient.collection.find({}).project({ userId: 1 }).toArray(),
    Doctor.collection.find({}).project({ userId: 1 }).toArray(),
    User.collection.countDocuments({ role: 'doctor', $or: [
      { specialization: { $exists: true } }, { hospital: { $exists: true } },
      { doctorVerification: { $exists: true } }, { consultationFee: { $exists: true } },
      { weeklySchedule: { $exists: true } }, { yearsOfExperience: { $exists: true } },
    ] }),
  ]);

  const patientIds = new Set(patients.map((row) => String(row.userId)));
  const doctorIds = new Set(doctors.map((row) => String(row.userId)));
  const missingPatients = patientUsers.filter((user) => !patientIds.has(String(user._id)));
  const missingDoctors = doctorUsers.filter((user) => !doctorIds.has(String(user._id)));
  const userIds = new Set([...patientUsers, ...doctorUsers].map((user) => String(user._id)));
  const orphanPatients = patients.filter((row) => !userIds.has(String(row.userId)));
  const orphanDoctors = doctors.filter((row) => !userIds.has(String(row.userId)));

  console.log(`Patient accounts: ${patientUsers.length}; Patient profiles: ${patients.length}; missing: ${missingPatients.length}`);
  console.log(`Doctor accounts: ${doctorUsers.length}; Doctor profiles: ${doctors.length}; missing: ${missingDoctors.length}`);
  console.log(`Orphan Patient profiles: ${orphanPatients.length}; orphan Doctor profiles: ${orphanDoctors.length}`);
  console.log(`User documents still containing legacy doctor fields: ${legacyDoctors}`);

  if (missingPatients.length || missingDoctors.length || orphanPatients.length || orphanDoctors.length || legacyDoctors) {
    throw new Error('Role profile verification failed. Review the counts above before enabling traffic.');
  }
  console.log('Role profile verification passed.');
}

verify()
  .catch((error) => {
    console.error('Role profile verification failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
