import express from "express";
import { logIn, register } from "../Controllers/userController.js";
import validate from "../Middlewares/validationMiddleware.js";
import { logInSchema, registerSchema } from "../Validations/userValidation.js";
import authenticateUser from "../Middlewares/authenticateUser.js";

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(logInSchema), logIn);
router.get("/profile", authenticateUser, (req, res) => {
  res.status(200).json({
    message: `Welcome, ${req.user.username}`,
    email: req.user.email,
    role: req.user.role,
  });
});

export default router;
