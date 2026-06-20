import express from "express";
import AuthController from "./auth.controller.js";

const authController = new AuthController();

const router = express.Router();

router.post(
    "/register",
    authController.RegisterController.bind(authController)
);

router.post(
    "/login",
    authController.LoginController.bind(authController)
);

export default router;