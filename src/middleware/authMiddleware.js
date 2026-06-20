import { AuthonticationError, ValidationError } from "../utils/customErrors/error.js";
import jwt from "jsonwebtoken";
import env from "../config/env.js";
import UserModel from "../models/user.model.js";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    // console.log("Token:", token);

    if (!token) {
      throw new ValidationError("Token not found");
    }

    const decoded = jwt.verify(token, env.JWT_SECRET);

    if (!decoded) {
      throw new AuthonticationError("Invalid Token");
    }

    const user = await UserModel.findById(decoded.id);

    if (!user) {
      throw new AuthonticationError("User not found");
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

export default authMiddleware;

