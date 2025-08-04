import Joi from "joi";

export const createPostSchema = Joi.object({
  title: Joi.string().min(10).max(100).required(),
  content: Joi.string().min(10).max(500).required(),
  image: Joi.string().uri().optional(),
});

export const updatePostSchema = Joi.object({
  title: Joi.string().min(10).max(100),
  content: Joi.string().min(10).max(500),
  image: Joi.string().uri(),
});
