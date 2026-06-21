import express from 'express'
import { errorMiddleware } from './middleware/errorMiddleware.js';
import authRouter from './modules/auth/auth.router.js'
import authMiddleware from './middleware/authMiddleware.js';
import linkRouter from './modules/links/link.router.js'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import cors from 'cors'

export default function createApp() {
    const app = express()
    app.use(express.json())
    app.use(express.urlencoded({ extended: true }))
    app.use(cookieParser())
    app.use(errorMiddleware);
    app.use(morgan('dev'))
    app.use(
        cors({
            origin: "http://localhost:5173", // React Vite
            credentials: true,
        })
    );


    app.use('/api/auth', authRouter)
    app.use('/api/link', linkRouter)
    return app
}