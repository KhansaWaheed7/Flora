import LocalizedText from "../../components/common/LocalizedText";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Edit3,
  Mail,
  Phone,
  MapPin,
  Building2,
  BriefcaseMedical,
  GraduationCap,
  Speech,
  BadgeCheck,
  Stethoscope,
  Clock3,
  Coins,
  Camera,
} from "lucide-react";

import DoctorLayout from "../../layouts/DoctorLayout";
import Avatar from "../../components/common/Avatar";
import { getDoctorProfile } from "../../services/doctorPortal.service";

export default function DoctorProfileDetails() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getDoctorProfile();
        setProfile(response);
      } catch (err) {
        console.error("Failed to load doctor profile:", err);
        setError(
          err?.response?.data?.message ||
            "Failed to load your profile. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const getVerificationStyles = (status) => {
    switch (status) {
      case "verified":
        return {
          bg: "bg-green-50",
          border: "border-green-100",
          text: "text-green-600",
          label: "Verified",
        };

      case "rejected":
        return {
          bg: "bg-red-50",
          border: "border-red-100",
          text: "text-red-600",
          label: "Rejected",
        };

      case "suspended":
        return {
          bg: "bg-orange-50",
          border: "border-orange-100",
          text: "text-orange-600",
          label: "Suspended",
        };

      default:
        return {
          bg: "bg-yellow-50",
          border: "border-yellow-100",
          text: "text-yellow-600",
          label: "Pending",
        };
    }
  };

  if (loading) {
    return (
      <DoctorLayout
        title="Profile"
        subtitle="View and manage your professional profile."
        showSearch={false}
      >
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FEE4EB] border-t-[#F33B7D]" />

            <p className="mt-4 text-sm text-[#8F8C8C]">
              <LocalizedText text={"Loading your profile..."} leading={""} trailing={" "} /></p>
          </div>
        </div>
      </DoctorLayout>
    );
  }

  if (error) {
    return (
      <DoctorLayout
        title="Profile"
        subtitle="View and manage your professional profile."
        showSearch={false}
      >
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="rounded-2xl bg-white p-8 text-center shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
            <p className="text-sm text-red-500">{error}</p>

            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-xl bg-[#F33B7D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#e82f70]"
            >
              <LocalizedText text={"Try Again"} leading={""} trailing={" "} /></button>
          </div>
        </div>
      </DoctorLayout>
    );
  }

  if (!profile) return null;

  const verification = getVerificationStyles(profile.verificationStatus);

  return (
    <DoctorLayout
      title="Profile"
      subtitle="View and manage your professional profile."
      showSearch={false}
    >
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <Link
            to="/doctor/profile"
            className="text-[#8F8C8C] transition hover:text-[#F33B7D]"
          >
            <LocalizedText text={"Profile"} leading={""} trailing={" "} /></Link>

          <span className="text-[#B8AEB2]">›</span>

          <span className="text-[#F33B7D]"><LocalizedText text={"My Profile"} leading={""} trailing={""} /></span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[#0D0D0D]">
              <LocalizedText text={"Profile Details"} leading={""} trailing={" "} /></h1>

            <p className="mt-1 text-sm text-[#8F8C8C]">
              <LocalizedText text={"View your professional and personal information."} leading={""} trailing={" "} /></p>
          </div>

          <Link
            to="/doctor/profile/edit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F33B7D] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#e82f70]"
          >
            <Edit3 size={16} />
            <LocalizedText text={"Edit Profile"} leading={""} trailing={" "} /></Link>
        </div>

        {/* Main Profile Card */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Avatar with camera edit button */}
            <div className="relative shrink-0">
              <Avatar
                src={profile.profilePicture}
                name={profile.fullName}
                size="h-20 w-20 text-lg"
              />

              <Link
                to="/doctor/profile/edit"
                className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#F33B7D] text-white shadow-[0_4px_10px_rgba(243,59,125,0.4)]"
              >
                <Camera className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Basic Information */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-2xl font-semibold text-[#0D0D0D]">
                  {profile.fullName}
                </h2>

                {profile.verificationStatus === "verified" && (
                  <BadgeCheck
                    size={22}
                    className="text-[#F33B7D]"
                    fill="#FEE4EB"
                  />
                )}
              </div>

              <p className="mt-1 text-base font-medium text-[#F33B7D]">
                {profile.specialization || "Medical Specialist"}
              </p>

              <div className="mt-3 flex flex-col gap-2 text-sm text-[#8F8C8C]">
                {profile.email && (
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-[#F33B7D]" />
                    <span>{profile.email}</span>
                  </div>
                )}

                {profile.phone && (
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="text-[#F33B7D]" />
                    <span>{profile.phone}</span>
                  </div>
                )}

                {profile.city && (
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#F33B7D]" />
                    <span>{profile.city}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Professional Information */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <div className="mb-5">
            <h2 className="font-display text-xl font-semibold text-[#0D0D0D]">
              <LocalizedText text={"Professional Information"} leading={""} trailing={" "} /></h2>

            <p className="mt-1 text-sm text-[#8F8C8C]">
              <LocalizedText text={"Your current professional details."} leading={""} trailing={" "} /></p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Specialization */}
            <div className="rounded-xl bg-[#FCE4EB] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Stethoscope size={19} className="text-[#F33B7D]" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-[#8F8C8C]"><LocalizedText text={"Specialization"} leading={""} trailing={""} /></p>
                  <p className="mt-1 font-medium text-[#0D0D0D]">
                    {profile.specialization || "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            {/* Hospital */}
            <div className="rounded-xl bg-[#FCE4EB] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Building2 size={19} className="text-[#F33B7D]" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-[#8F8C8C]"><LocalizedText text={"Hospital / Clinic"} leading={""} trailing={""} /></p>
                  <p className="mt-1 truncate font-medium text-[#0D0D0D]">
                    {profile.hospital || "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="rounded-xl bg-[#FCE4EB] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Clock3 size={19} className="text-[#F33B7D]" />
                </div>

                <div>
                  <p className="text-xs text-[#8F8C8C]">
                    <LocalizedText text={"Years of Experience"} leading={""} trailing={" "} /></p>

                  <p className="mt-1 font-medium text-[#0D0D0D]">
                    {profile.yearsOfExperience ?? 0} <LocalizedText text={"years"} leading={""} trailing={" "} /></p>
                </div>
              </div>
            </div>

            {/* Consultation Fee */}
            <div className="rounded-xl bg-[#FCE4EB] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Coins size={19} className="text-[#F33B7D]" />
                </div>

                <div>
                  <p className="text-xs text-[#8F8C8C]">
                    <LocalizedText text={"Consultation Fee"} leading={""} trailing={" "} /></p>

                  <p className="mt-1 font-medium text-[#0D0D0D]">
                    {profile.consultationFee
                      ? `Rs. ${profile.consultationFee}`
                      : "Not provided"}
                  </p>
                </div>
              </div>
            </div>

            {/* City */}
            <div className="rounded-xl bg-[#FCE4EB] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
                  <MapPin size={19} className="text-[#F33B7D]" />
                </div>

                <div>
                  <p className="text-xs text-[#8F8C8C]"><LocalizedText text={"Location"} leading={""} trailing={""} /></p>

                  <p className="mt-1 font-medium text-[#0D0D0D]">
                    {profile.city || "Not provided"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Qualifications */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEE4EB]">
              <GraduationCap size={20} className="text-[#F33B7D]" />
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#0D0D0D]">
                <LocalizedText text={"Qualifications"} leading={""} trailing={" "} /></h2>

              <p className="text-sm text-[#8F8C8C]">
                <LocalizedText text={"Your registered medical qualifications."} leading={""} trailing={" "} /></p>
            </div>
          </div>

          {profile.qualifications?.length > 0 ? (
            <div className="space-y-3">
              {profile.qualifications.map((qualification, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-[#FCE4EB] p-4"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-medium text-[#0D0D0D]">
                        {qualification.degree || "Medical Degree"}
                      </p>

                      <p className="mt-1 text-sm text-[#6F6A6D]">
                        {qualification.institution || "Institution not provided"}
                      </p>
                    </div>

                    {qualification.completionYear && (
                      <span className="text-sm font-medium text-[#F33B7D]">
                        {qualification.completionYear}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl bg-[#FCE4EB] p-5 text-center">
              <p className="text-sm text-[#8F8C8C]">
                <LocalizedText text={"No qualifications added yet."} leading={""} trailing={" "} /></p>
            </div>
          )}
        </div>

        {/* About Me */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <h2 className="font-display text-xl font-semibold text-[#0D0D0D]">
            <LocalizedText text={"About Me"} leading={""} trailing={" "} /></h2>

          <p className="mt-1 text-sm text-[#8F8C8C]">
            <LocalizedText text={"Professional introduction."} leading={""} trailing={" "} /></p>

          <div className="mt-5 rounded-xl bg-[#FCE4EB] p-5">
            <p className="text-sm leading-7 text-[#3D3939]">
              {profile.bio ||
                "You have not added a professional bio yet. Add a short introduction about yourself and your medical experience."}
            </p>
          </div>
        </div>

        {/* Areas of Expertise */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEE4EB]">
              <BriefcaseMedical size={19} className="text-[#F33B7D]" />
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#0D0D0D]">
                <LocalizedText text={"Areas of Expertise"} leading={""} trailing={" "} /></h2>

              <p className="text-sm text-[#8F8C8C]">
                <LocalizedText text={"Your professional areas of expertise."} leading={""} trailing={" "} /></p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {profile.areasOfExpertise?.length > 0 ? (
              profile.areasOfExpertise.map((area, index) => (
                <span
                  key={index}
                  className="rounded-full bg-[#FEE4EB] px-4 py-2 text-sm font-medium text-[#F33B7D]"
                >
                  {area}
                </span>
              ))
            ) : (
              <p className="text-sm text-[#8F8C8C]">
                <LocalizedText text={"No areas of expertise added yet."} leading={""} trailing={" "} /></p>
            )}
          </div>
        </div>

        {/* Languages */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEE4EB]">
              <Speech size={19} className="text-[#F33B7D]" />
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#0D0D0D]">
                <LocalizedText text={"Languages"} leading={""} trailing={" "} /></h2>

              <p className="text-sm text-[#8F8C8C]">
                <LocalizedText text={"Languages you can communicate with patients in."} leading={""} trailing={" "} /></p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {profile.languages?.length > 0 ? (
              profile.languages.map((language, index) => (
                <span
                  key={index}
                  className="rounded-full bg-[#FCE4EB] px-4 py-2 text-sm font-medium text-[#3D3939] ring-1 ring-[#FEE4EB]"
                >
                  {language}
                </span>
              ))
            ) : (
              <p className="text-sm text-[#8F8C8C]">
                <LocalizedText text={"No languages added yet."} leading={""} trailing={" "} /></p>
            )}
          </div>
        </div>

        {/* Verification Status */}
        <div className="rounded-2xl bg-white p-6 shadow-[0_4px_14px_rgba(0,0,0,0.04)] ring-1 ring-black/5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEE4EB]">
                <BadgeCheck size={21} className="text-[#F33B7D]" />
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold text-[#0D0D0D]">
                  <LocalizedText text={"Verification Status"} leading={""} trailing={" "} /></h2>

                <p className="mt-1 text-sm text-[#8F8C8C]">
                  <LocalizedText text={"Your professional verification status."} leading={""} trailing={" "} /></p>
              </div>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${verification.bg} ${verification.border} ${verification.text}`}
            >
              <span className="h-2 w-2 rounded-full bg-current" />
              {verification.label}
            </span>
          </div>

          {profile.verificationStatus !== "verified" && (
            <div className="mt-5 rounded-xl bg-[#FCE4EB] p-4">
              <p className="text-sm leading-6 text-[#8F8C8C]">
                <LocalizedText text={"Your professional verification is currently"} leading={""} trailing={""} />{" "}
                <span className={`font-medium ${verification.text}`}>
                  {verification.label.toLowerCase()}
                </span>
                <LocalizedText text={". You can check the verification section for more details."} leading={""} trailing={" "} /></p>

              <Link
                to="/doctor/verification"
                className="mt-3 inline-flex text-sm font-medium text-[#F33B7D] hover:underline"
              >
                <LocalizedText text={"View Verification Details →"} leading={""} trailing={" "} /></Link>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/doctor/profile"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FEE4EB] bg-white px-5 py-3 text-sm font-medium text-[#5F5A5D] transition hover:bg-[#FCE4EB]"
          >
            <ArrowLeft size={16} />
            <LocalizedText text={"Back to Profile"} leading={""} trailing={" "} /></Link>

          <Link
            to="/doctor/profile/edit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F33B7D] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#e82f70]"
          >
            <Edit3 size={16} />
            <LocalizedText text={"Edit Profile"} leading={""} trailing={" "} /></Link>
        </div>
      </div>
    </DoctorLayout>
  );
}