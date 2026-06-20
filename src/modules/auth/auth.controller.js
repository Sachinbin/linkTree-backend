import BuildSuccessResponse from "../../utils/buildSuccessResponse.js";
import AuthService from "./auth.service.js";

export default class AuthController {
    constructor() {
        this.authService = new AuthService();
    }

    async RegisterController(req, res) {
        try {
            const result = await this.authService.RegisterService(
                req.body
            );

            return res.status(201).json(new BuildSuccessResponse(
                {
                    message: "User registered successfully",
                    data: result,
                }
            ));
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    async LoginController(req, res) {
        try {
            const {token,user} = await this.authService.LoginService(
                req.body
            );

            res.cookie("token",token)
            return res.status(200).json(new BuildSuccessResponse(
                {
                    message: "Login successful",
                    data: user,
                }
            ));

        } catch (error) {
            return res.status(401).json({
                success: false,
                message: error.message,
            });
        }
    }
}