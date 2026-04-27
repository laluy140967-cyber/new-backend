import mongoose from "mongoose";

const addressSchema = new mongoose.Schema(
  {
    addressline: { type: String },
    city: { type: String },
    state: { type: String },
    pincode: { type: String },
  },
  { _id: false }
);

const userschema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },
    isEmailverified:{ type:Boolean,default:false},
    isActive:{ type:Boolean,default:true},


    mobile: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    bio: { type: String },

    profileUrl: { type: String },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
    },

    dob: {
      type: Date,
    },

    skills: [
      {
        type: String,
      },
    ],

    interests: [
      {
        type: String,
      },
    ],

    address: addressSchema,
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userschema);