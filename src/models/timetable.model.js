import mongoose from "mongoose";
import { MetadataSchema } from "./commonSchemas.js";

const { Schema, Types } = mongoose;

const TimetableSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, ref: "Organization", index: true },
    schoolId: { type: Types.ObjectId, ref: "School", index: true },
    sectionId: { type: Types.ObjectId, ref: "Section", index: true },
    academicYear: String,
    dayOfWeek: {
      type: String,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      index: true,
    },
    periods: [
      {
        periodNo: Number,
        startTime: String,
        endTime: String,
        subjectId: { type: Types.ObjectId, ref: "Subject" },
        teacherId: { type: Types.ObjectId, ref: "Teacher" },
        roomId: String,
      },
    ],
    effectiveFrom: Date,
    effectiveTo: Date,
    isSpecial: { type: Boolean, default: false },
    metadata: MetadataSchema,
    status: {
      type: String,
      enum: ["active", "inactive", "archived"],
      default: "active",
    },
  },
  { timestamps: true }
);

export const Timetable = mongoose.model("Timetable", TimetableSchema);

