import mongoose from "mongoose";

const { Schema, Types } = mongoose;

export const ContactDetailsSchema = new Schema(
  {
    phone: String,
    email: String,
    website: String,
    principalName: String,
    principalContact: String,
  },
  { _id: false }
);

export const AddressSchema = new Schema(
  {
    street: String,
    city: String,
    state: String,
    country: String,
    zipCode: String,
    geoLocation: {
      lat: Number,
      lng: Number,
    },
  },
  { _id: false }
);

export const MetadataSchema = new Schema(
  {
    createdBy: { type: Types.ObjectId, ref: "User" },
    updatedBy: { type: Types.ObjectId, ref: "User" },
    createdAt: Date,
    updatedAt: Date,
  },
  { _id: false }
);
