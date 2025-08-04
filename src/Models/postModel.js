import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Post title is required"],
      minlength: [10, "Post title must be at least 10 characters"],
      maxlength: [100, "Post title must not be exceed 100characters"],
    },

    content: {
      type: String,
      required: [true, "Post content is required"],
      minlength: [10, "Post content must be at least 10 characters"],
      maxlength: [500, "Post content must not be exceed 100characters"],
    },

    image: {
      type: String,
      default: "",
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

const postModel = mongoose.model("Post", postSchema);

export default postModel;
