import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    image: {
      type: String, // URL only
      required: true,
    },
    description: {
      type: String,
    },
    totalProducts: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    priority: {
      type: Number,
      default: 0,
    },
    createdBy: {
      type: String,
    },
  },
  { timestamps: true }
);



 export const Category = mongoose.model("Category", categorySchema);