import { Queue } from "bullmq";
import connection from "./connection.js";

export const reminder_queue = new Queue("reminder-processing", { connection })