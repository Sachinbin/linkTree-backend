import UserModel from "../../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { AuthonticationError, ValidationError } from "../../utils/customErrors/error.js";

export default class AuthService {
    async RegisterService(data) {
        const { username, email, password } = data;

        const existingUser = await UserModel.findOne({ email });

        if (existingUser) {
            throw new ValidationError("User already exists");
        }

        const user = await UserModel.create({
            username,
            email,
            password,
        });

        return user;
    }

    async LoginService(data) {
        const { email, password } = data;

        const user = await UserModel.findOne({ email });

        if (!user) {
            throw new AuthonticationError("Invalid email or password");
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            throw new AuthonticationError("Invalid email or password");
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        return {
            token,
            user
        };
    }
}