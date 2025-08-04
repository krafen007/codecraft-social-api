import jwt from "jsonwebtoken";
import userModel from "../Models/userModel.js";

const authenticateUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Not authorized, token missing or malformed",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.SECRET_KEY);

    const existingUser = await userModel.findById(decoded.userId);

    if (!existingUser) {
      return res.status(401).json({
        message: "Not authorized, invalid or expired token",
      });
    }
    req.user = existingUser;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error in authentication",
      error: error.message,
    });
  }
};

export default authenticateUser;
