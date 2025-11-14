import mongoose from "mongoose";
import {
  ContactDetailsSchema,
  AddressSchema,
  MetadataSchema,
} from "./commonSchemas.js";

const { Schema, Types } = mongoose;

const OrganizationSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, trim: true, index: true },

    superAdminId: { type: Types.ObjectId, ref: "User" },
    contactDetails: ContactDetailsSchema,
    address: AddressSchema,
    schoolIds: [{ type: Types.ObjectId, ref: "School" }],
    metadata: MetadataSchema,

    status: {
      type: String,
      enum: ["active", "inactive", "archived"],
      default: "active",
      index: true,
    },
  },
  { timestamps: true }
);

export const Organization = mongoose.model("Organization", OrganizationSchema);
