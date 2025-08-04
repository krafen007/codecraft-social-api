import postModel from "../Models/postModel.js";

// Create post handel
export const createPostHandler = async (req) => {
  const { title, content, image } = req.body;
  const user = req.user;
  const createdPost = await postModel.create({
    title,
    content,
    image,
    author: user._id,
  });
  const post = await createdPost.populate("author", "username");

  return post;
};

// Update post handel
export const updatePostHandler = async (req) => {
  const postId = req.params.id;
  const { title, content, image } = req.body;
  const user = req.user;
  const findPost = await postModel.findById(postId);

  if (!findPost) {
    const error = new Error("Post not found");
    error.statusCode = 404;
    throw error;
  }

  if (user._id.toString() !== findPost.author.toString()) {
    const error = new Error(
      "Access denied: you can only update your own posts"
    );
    error.statusCode = 403;
    throw error;
  }

  findPost.title = title;
  findPost.content = content;
  findPost.image = image;

  await findPost.save();

  return findPost;
};

// Delete post handel
export const deletePostHandler = async (req) => {
  const postId = req.params.id;
  const user = req.user;

  const findPost = await postModel.findById(postId);

  if (!findPost) {
    const error = new Error("Post not found");
    error.statusCode = 404;
    throw error;
  }

  if (user._id.toString() !== findPost.author.toString()) {
    const error = new Error(
      "Access denied: you can only update your own posts"
    );

    error.statusCode = 403;
    throw error;
  }

  const deletedPost = await postModel.findByIdAndDelete(postId);

  return deletedPost;
};
