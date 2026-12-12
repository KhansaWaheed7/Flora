const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    // Basic User Information

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      minlength: 8,
      select: false,
    },

    googleId: {
      type: String,
      default: "",
    },

    provider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    age: {
      type: Number,
    },

    // Role & Account Status
    role: {
      type: String,
      enum: ["user", "doctor", "admin"],
      default: "user",
    },

    accountStatus: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },


    // Email Verification

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

    emailVerificationToken: {
      type: String,
      default: "",
    },

    emailVerificationExpire: {
      type: Date,
    },


    // Explicit consent for AI-powered features (versioned for future re-consent).
    aiConsents: {
      type: [
        {
          module: { type: String, required: true },
          version: { type: String, required: true },
          acceptedAt: { type: Date, default: Date.now },
        },
      ],
      default: [],
    },

    // Authentication
    refreshToken: {
      type: String,
      default: "",
    },


    // Password Reset

    resetPasswordToken: {
      type: String,
      default: "",
    },

    resetPasswordExpire: {
      type: Date,
    },

    // Profile

profilePicture: {
  type: String,
  default: "",
},



  },
  {
    timestamps: true,
  }
);


// Password Hashing

userSchema.pre("save", async function () {
  if (!this.password) return;

  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 10);
});


// Password Comparison

userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

// Automatically remove accounts that never verify their email.

userSchema.index(
  { emailVerificationExpire: 1 },
  { expireAfterSeconds: 0 }
);


module.exports = mongoose.model("User", userSchema);