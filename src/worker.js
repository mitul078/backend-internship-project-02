import "./modules/reminders/jobs/reminder.worker.js"
import connectDB from "./infra/db/db.js"
import logger from "./infra/logs/logger.js"


async function bootstrap() {
    await connectDB()
    logger.info("WORKERS START TO LISTENING")
}

bootstrap().catch(e => {
    logger.error("WORKER ERROR: ", { error: e })
    process.exit(1)
})