import mongoose from "mongoose";

const reminderSchema = new mongoose.Schema({
    jobId: { type: String },
    reminder: { type: String, required: true },
    remindAt: { type: Date, required: true },
    status: { type: String, enum: ["SENT", "CANCELED", "PENDING"],default:"PENDING" }
}, { timestamps: true })

const Reminder = mongoose.model("Reminder", reminderSchema)
export default Reminder