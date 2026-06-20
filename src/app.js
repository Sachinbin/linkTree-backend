import express from 'express'
import { errorMiddleware } from './middleware/errorMiddleware.js';

export default function createApp(){
    const app = express()
    app.use(errorMiddleware);
    return app
}