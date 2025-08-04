import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../Models/userModel.js";

// Register Handler
export const registerHandler = async ({ username, email, password }) => {
  const existingUser = await userModel.findOne({ email });

  // Check if user already exists
  if (existingUser) {
    const error = new Error("User already exists");
    error.statusCode = 409;
    throw error;
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const newUser = await userModel.create({
    username,
    email,
    password: hashedPassword,
  });

  const user = newUser.toObject();

  // Create token
  const token = jwt.sign({ userId: user._id }, process.env.SECRET_KEY, {
    expiresIn: "1d",
  });
  user.token = token;

  // Remove password from response
  delete user.password;

  return user;
};

// Log In Handler
export const logInHandler = async ({ email, password }) => {
  const existingUser = await userModel.findOne({ email }).select("+password");

  // Check if user exists
  if (!existingUser) {
    const error = new Error("No user found with this email");
    error.statusCode = 404;
    throw error;
  }

  // Compare password
  if (!(await bcrypt.compare(password, existingUser.password))) {
    const error = new Error("Invalid password please try again");
    error.statusCode = 401;
    throw error;
  }

  // Create token
  const token = jwt.sign({ userId: existingUser._id }, process.env.SECRET_KEY, {
    expiresIn: "1d",
  });
  const user = existingUser.toObject();
  user.token = token;

  // Remove password from response
  delete user.password;

  return user;
};
