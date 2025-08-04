import {
  createPostHandler,
  updatePostHandler,
  deletePostHandler,
} from "../Services/postService.js";
import postModel from "./../Models/postModel.js";

/**
 * @desc Get all posts
 * @route GET api/posts/
 * @access Public
 */
export const getAllPosts = async (req, res) => {
  try {
    const searchQuery = req.query.search || "";
    const page = parseInt(req.query.page);
    const limit = parseInt(req.query.limit);
    const skip = (page - 1) * limit;

    const totalPosts = await postModel.countDocuments({
      title: { $regex: searchQuery, $options: "i" },
    });

    const posts = await postModel
      .find({ title: { $regex: searchQuery, $options: "i" } })
      .skip(skip)
      .limit(limit)
      .populate("author", "username");

    return res.status(200).json({
      message: "Get all posts successfully",
      page,
      totalPosts,
      totalPage: Math.ceil(totalPosts / limit),
      data: posts,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: "Internal server error while fetching posts",
      error: error.message,
    });
  }
};

/**
 * @desc Get post by id
 * @route GET api/posts/:id
 * @access Public
 */
export const getPostById = async (req, res) => {
  try {
    const post = await postModel
      .findById(req.params.id)
      .populate("author", "username");
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    return res.status(200).json({
      message: "Post fetched successfully",
      data: post,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: "Internal server error while fetching post",
      error: error.message,
    });
  }
};

/**
 * @desc Create new post
 * @route POST api/posts/
 * @access Admin
 */
export const createPost = async (req, res) => {
  try {
    const post = await createPostHandler(req);

    return res.status(201).json({
      message: "Post created successfully",
      data: post,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: "Internal error while creating post",
      error: error.message,
    });
  }
};

/**
 * @desc Update exists post
 * @route PUT api/posts/:id
 * @access Admin
 */
export const updatePost = async (req, res) => {
  try {
    const updatedPost = await updatePostHandler(req);

    return res.status(200).json({
      message: "Post updated successfully",
      data: updatedPost,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: "Internal error while updating post",
      error: error.message,
    });
  }
};

/**
 * @desc Delete exists post
 * @route DELETE api/posts/:id
 * @access Admin
 */
export const deletePost = async (req, res) => {
  try {
    const deletedPost = await deletePostHandler(req);
    return res.status(200).json({
      message: "Post deleted successfully",
      data: deletedPost,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: "Internal error while deleting post",
      error: error.message,
    });
  }
};
