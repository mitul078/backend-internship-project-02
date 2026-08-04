import { Worker } from "bullmq";
import logger from "../../../infra/logs/logger.js";
import connection from "../../../infra/queues/connection.js";
import reminderRepository from "../reminder.repository.js";


const reminder_worker = new Worker("reminder-processing", async job => {
    const { reminder } = job.data

    await reminderRepository.update_sent_status(job.id)

    logger.info("REMINDER FIRED: ", reminder)
}, { connection })

reminder_worker.on("failed", (job, err) => {
    logger.error("WORKER ERROR: ", { error: err })
})

export default reminder_worker