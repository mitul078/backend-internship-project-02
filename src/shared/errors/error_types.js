import AppError from "./app_error.js";

export class NotFoundError extends AppError {
    constructor(message = "NOT FOUND") {
        super(message, 404)
    }
}

export class ConflictError extends AppError {
    constructor(message = "CONFLICT") {
        super(message, 409)
    }
}

export class ValidationError extends AppError {
    constructor(message = "VALIDATION") {
        super(message, 400)
    }
}