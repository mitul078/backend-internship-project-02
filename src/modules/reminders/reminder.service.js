
import { reminder_queue } from "../../infra/queues/queue";
import { ConflictError, NotFoundError } from "../../shared/errors/error_types.js";
import reminderRepository from "./reminder.repository.js";



async function create_reminder({ reminder, remindAt }) {

    const target_time = new Date(remindAt)
    const delay = target_time.getTime() - Date.now()

    if (delay <= 0) {
        throw new ConflictError("TIME SHOULD BE IN FUTURE")
    }

    const job = await reminder_queue.add("fire-reminder", { reminder }, { delay: delay })

    await reminderRepository.create_reminder({
        jobId: job.id,
        reminder,
        remindAt,
    })


    return { message: "REMINDER SCHEDULED SUCCESSFULLY" }


}

async function list_reminders() {
    const reminders = await reminderRepository.list_reminder()

    return { reminders }
}

async function cancel_reminder(id) {
    const reminder = await reminderRepository.find_reminder(id)
    if (!reminder) {
        throw new NotFoundError("REMINDER NOT FOUND")
    }
    if (reminder.status !== "PENDING") {
        throw new ConflictError("REMINDER ALREADY SENT OR CANCELED")
    }

    const job = await reminder_queue.getJob(reminder.jobId)
    if (job) {
        await job.remove()
    }

    await reminderRepository.update_status({ id, status: "CANCELED" })

    return { message: "REMINDER CANCELED SUCCESSFULLY" }

}




export default {
    create_reminder,
    list_reminders,
    cancel_reminder
}