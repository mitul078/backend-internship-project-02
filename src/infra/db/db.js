import mongoose from "mongoose";
import env from "../../shared/config/index.js";
import logger from "../logs/logger.js";

async function connectDB() {
    try {
        await mongoose.connect(env.db.mongo_uri)
        logger.info("DATABASE CONNECTED")

    } catch (err) {
        logger.error("DATABASE ERROR", { error: err })
        throw err
    }

}

export default connectDB