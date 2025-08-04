import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "User name is required"],
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      required: [true, "User email is required"],
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "User email is required"],
      minlength: [6, "Password must be at least 6 alphanumeric"],
      select: false,
    },

    role: {
      type: String,
      enum: ["admin", "writer", "reader"],
      default: "reader",
    },
  },
  { timestamps: true }
);

const userModel = mongoose.model("User", userSchema);

export default userModel;
