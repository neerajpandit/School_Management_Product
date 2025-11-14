import mongoose from "mongoose";

const { Schema, Types } = mongoose;

const SubjectSchema = new Schema(
  {
    schoolId: { type: Types.ObjectId, ref: "School", index: true },
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: ["Mandatory", "Optional"],
      default: "Mandatory",
    },
    status: {
      type: String,
      enum: ["active", "inactive", "archived"],
      default: "active",
    },
  },
  { timestamps: true }
);

export const Subject = mongoose.model("Subject", SubjectSchema);
