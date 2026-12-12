const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('../src/config/database');
const mongoose = require('mongoose');
const User = require('../src/models/User');
const Doctor = require('../src/models/Doctor');

const createDoctor = async () => {
  try {
    await connectDB();
    const email = (process.env.DOCTOR_EMAIL || 'doctor@flora.test').toLowerCase();
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        fullName: process.env.DOCTOR_NAME || 'Dr. Ayesha Khan',
        email,
        password: process.env.DOCTOR_PASSWORD || 'Doctor@123',
        role: 'doctor',
        accountStatus: 'active',
        isEmailVerified: true,
      });
    } else if (user.role !== 'doctor') {
      throw new Error('The configured email already belongs to a non-doctor account.');
    }

    await Doctor.findOneAndUpdate(
      { userId: user._id },
      {
        $setOnInsert: {
          userId: user._id,
          specialization: process.env.DOCTOR_SPECIALIZATION || 'Gynecology',
          hospital: process.env.DOCTOR_HOSPITAL || 'Lahore General Hospital',
          yearsOfExperience: Number(process.env.DOCTOR_EXPERIENCE) || 8,
          verification: {
            status: 'verified',
            pmdcRegistrationNumber: process.env.DOCTOR_LICENSE || 'GY-12345-LHR',
            registrationType: 'permanent',
          },
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true }
    );

    console.log('Doctor created/verified successfully.');
    console.log(`Email: ${user.email}`);
    console.log(`Password: ${process.env.DOCTOR_PASSWORD || 'Doctor@123'}`);
  } catch (error) {
    console.error('Failed to create doctor:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createDoctor();
