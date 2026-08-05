import express from "express";
import { reminderRoutes } from "./modules/reminders";
import { error_handler } from "./middlewares/error.middleware.js";

const app = express()

app.use(express.json())
app.use("/api/v1/reminder", reminderRoutes)

app.use(error_handler())

export default app