import { registerHandler, logInHandler } from "../Services/userService.js";

/**
 * @desc Registration new user
 * @route POST api/users/register
 * @access Public
 */
export const register = async (req, res) => {
  try {
    const user = await registerHandler(req.body);
    return res.status(201).json({
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: "Internal server error while creating user",
      error: error.message,
    });
  }
};

/**
 * @desc Log In
 * @route POST api/users/login
 * @access Public
 */
export const logIn = async (req, res) => {
  try {
    const user = await logInHandler(req.body);
    res.status(200).json({
      message: "Login successfully",
      data: user,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: "Internal error while log in",
      error: error.message,
    });
  }
};
