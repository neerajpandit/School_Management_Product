import mongoose from "mongoose";
import {
  ContactDetailsSchema,
  AddressSchema,
  MetadataSchema,
} from "./commonSchemas.js";

const { Schema, Types } = mongoose;

const SchoolSchema = new Schema(
  {
    orgId: {
      type: Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },
    name: { type: String, required: true },
    code: { type: String, required: true, trim: true },
    contactDetails: ContactDetailsSchema,
    address: AddressSchema,
    timing: Schema.Types.Mixed,
    structure: [Schema.Types.Mixed],
    affiliations: Schema.Types.Mixed,
    status: {
      type: String,
      enum: ["active", "inactive", "archived"],
      default: "active",
    },
    metadata: MetadataSchema,
  },
  { timestamps: true }
);

export const School = mongoose.model("School", SchoolSchema);
