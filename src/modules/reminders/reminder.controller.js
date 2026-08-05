import reminderService from "./reminder.service.js";

async function create_reminder(req, res, next) {
    try {

        const { reminder, remindAt } = req.body

        const { saved_reminder: my_reminder, message } = await reminderService.create_reminder({ remindAt, reminder })

        return res.status(201).json({
            success: true,
            my_reminder,
            message
        })

    } catch (err) {
        next(err)
    }
}

async function cancel_reminder(req, res, next) {
    try {

        const { id } = req.params
        const { updated_reminder, message } = await reminderService.cancel_reminder(id)

        return res.status(200).json({
            success: true,
            updated_reminder,
            message
        })
    } catch (error) {
        next(error)

    }
}

export default {
    create_reminder,
    cancel_reminder
}

