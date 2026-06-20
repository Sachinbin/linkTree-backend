import createApp from "./src/app.js";
import { connectDB } from "./src/database/db.js";
import env from './src/config/env.js'
import logger from "./src/config/logger.js";
import authMiddleware from "./src/middleware/authMiddleware.js";

const app =  createApp()
const startServer= () => {
    connectDB().then(()=>{
        app.listen(env.PORT,()=>{
            logger.info('server running')
        })
    })
}

startServer()