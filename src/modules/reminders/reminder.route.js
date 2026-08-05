import { Router } from "express";
import reminderController from "./reminder.controller.js";

const router = Router()

router.post("/create", reminderController.create_reminder)
router.delete("/:id/cancel", reminderController.cancel_reminder)

export default router