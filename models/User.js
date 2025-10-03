import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      enum: [
        "Admin",
        "Sales",
        "Support",
        "Designer",
        "Developer",
        "Digital Marketing Specialist",
        "HR",
        "Intern",
      ],
      default: "Intern",
    },
  },
  { timestamps: true }
);

// Fix for Next.js hot reload
export default mongoose.models.User || mongoose.model("User", userSchema);
