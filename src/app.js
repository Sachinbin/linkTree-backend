import express from 'express'
import { errorMiddleware } from './middleware/errorMiddleware.js';
import authRouter from './modules/auth/auth.router.js'

export default function createApp(){
    const app = express()
    app.use(express.json())
    app.use(express.urlencoded({extended:true}))
    app.use(errorMiddleware);

    app.use('/api/auth',authRouter)
    return app
}