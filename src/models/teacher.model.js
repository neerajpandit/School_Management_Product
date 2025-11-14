import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const TeacherSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    orgId: { type: Types.ObjectId, ref: "Organization" },
    schoolId: { type: Types.ObjectId, ref: "School", index: true },
    employeeCode: { type: String, required: true, unique: true },
    designation: String,
    department: String,
    dateOfJoining: Date,
    qualificationDetails: [Schema.Types.Mixed],
    experienceYears: Number,
    subjects: [{ type: Types.ObjectId, ref: "Subject" }],
    salaryDetails: Schema.Types.Mixed,
    documents: [Schema.Types.Mixed],
    status: {
      type: String,
      enum: ["active", "onLeave", "resigned"],
      default: "active",
      index: true,
    },
  },
  { timestamps: true }
);

export const Teacher = mongoose.model("Teacher", TeacherSchema);
