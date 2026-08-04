import Reminder from "./reminder.model.js";

async function create_reminder({ reminder, remindAt, jobId }) {
    return Reminder.create({
        jobId,
        remindAt,
        reminder
    })
}

async function find_reminder(id) {
    return Reminder.findById(id)
}

async function list_reminder() {
    return Reminder.find().sort({ remindAt: 1 })
}

async function update_status({ id, status }) {
    return Reminder.findByIdAndUpdate(id, { status }, { new: true })
}

async function update_sent_status(id) {
    return Reminder.findOneAndUpdate({ jobId: id }, { status: "SENT" }, { new: true })
}


export default {
    create_reminder,
    find_reminder,
    list_reminder,
    update_status,
    update_sent_status
}
