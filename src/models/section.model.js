import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const SectionSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, ref: "Organization", index: true },
    schoolId: {
      type: Types.ObjectId,
      ref: "School",
      required: true,
      index: true,
    },
    className: String,
    sectionName: String,
    academicYear: String,
    classTeacherId: { type: Types.ObjectId, ref: "User", index: true },
    roomLocation: {
      blockName: String,
      floorNumber: Number,
      roomName: String,
      roomId: String,
    },
    studentIds: [{ type: Types.ObjectId, ref: "Student" }],
    mappedSubjects: [
      {
        subjectId: { type: Types.ObjectId, ref: "Subject" },
        teacherId: { type: Types.ObjectId, ref: "Teacher" },
      },
    ],
    schedule: Schema.Types.Mixed,
    status: {
      type: String,
      enum: ["active", "archived", "promoted"],
      default: "active",
    },
  },
  { timestamps: true }
);

export const Section = mongoose.model("Section", SectionSchema);
