import app from "./app.js";
import connectDB from "./infra/db/db.js";
import logger from "./infra/logs/logger.js";
import env from "./shared/config/index.js";

async function bootstrap() {
    await connectDB()
    app.listen(env.port, () => {
        logger.info("SERVER STARTED")
    })
}

bootstrap().catch((e) => {
    logger.error("SERVER ERROR: ", { error: e })
    process.exit(1)
})
