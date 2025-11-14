import mongoose from "mongoose";
import { AddressSchema } from "./commonSchemas.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const { Schema, Types } = mongoose;

const userSchema = new Schema(
  {
    orgId: { type: Types.ObjectId, ref: "Organization", index: true },
    schoolId: { type: Types.ObjectId, ref: "School", index: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    plainPassword: { type: String }, // Temporary field to store plain password
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["0", "1", "2", "3", "4", "5"],//0-SuperAdmin,1-Admin,2-Teacher,3-Student,4-Parent,5-Staff
      required: true,
      index: true,
    },
    personalDetails: {
      firstName: String,
      lastName: String,
      gender: { type: String, enum: ["0", "1", "2"] },//0-male,1-female,2-other
      dob: Date,
      address: AddressSchema,
      phone: String,
      photoUrl: String,
    },
    parentId: { type: Types.ObjectId, ref: "User", index: true },
    childrenIds: [{ type: Types.ObjectId, ref: "User" }],
    status: {
      type: String,
      enum: ["0", "1", "2", "3"], //0-active,1-inactive,2--deleted,3-archived
      default: "0",
    },
    lastLogin: Date,
  },
  { timestamps: true }
);

// Pre-save hooks
userSchema.pre("save", async function (next) {
    if (this.isModified("password") && this.password) {
        //this.plainPassword = this.password; // Store the plain password temporarily
        this.password = await bcrypt.hash(this.password, 10); //here 10 is salt rounds cipher password
    }
    next();
});

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            role: this.role,
            username: this.username,
            email: this.email,
            phoneNo: this.phoneNo,
            profileId: this.profileId,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
        }
    );
};

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
        }
    );
};

export const User = mongoose.model("User", userSchema);
