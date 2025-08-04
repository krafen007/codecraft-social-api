import express from "express";
import {
  createPost,
  deletePost,
  getAllPosts,
  getPostById,
  updatePost,
} from "../Controllers/postController.js";
import authenticateUser from "../Middlewares/authenticateUser.js";
import permitRoles from "../Middlewares/permitRoles.js";
import validate from "../Middlewares/validationMiddleware.js";
import { createPostSchema, updatePostSchema} from "../Validations/postValidation.js";

const router = express.Router();

router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.post("/", authenticateUser, permitRoles("admin", "writer"), validate(createPostSchema), createPost);
router.put("/:id", authenticateUser, permitRoles("admin", "writer"), validate(updatePostSchema), updatePost);
router.delete("/:id", authenticateUser, permitRoles("admin", "writer"), deletePost);

export default router;
