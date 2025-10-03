import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    company: { type: String, trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "lost"],
      default: "new",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

// Fix for Next.js hot reload
export default mongoose.models.Lead || mongoose.model("Lead", leadSchema);
