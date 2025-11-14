import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const StudentSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    orgId: { type: Types.ObjectId, ref: "Organization" },
    schoolId: { type: Types.ObjectId, ref: "School", index: true },
    admissionNo: { type: String, unique: true, sparse: true },
    rollNo: String,
    classId: { type: Types.ObjectId, ref: "Section" },
    sectionId: { type: Types.ObjectId, ref: "Section" },
    academicYear: String,
    dateOfAdmission: Date,
    parentId: { type: Types.ObjectId, ref: "User", index: true },
    transportRouteId: { type: Types.ObjectId },
    hostelId: { type: Types.ObjectId },
    previousEducation: Schema.Types.Mixed,
    documents: [Schema.Types.Mixed],
    status: {
      type: String,
      enum: ["active", "graduated", "withdrawn"],
      default: "active",
      index: true,
    },
  },
  { timestamps: true }
);

export const Student = mongoose.model("Student", StudentSchema);
