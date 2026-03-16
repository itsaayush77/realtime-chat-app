import { query, param } from "express-validator";

export const historyValidator = [
  param("roomId").isMongoId().withMessage("Invalid room ID"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be 1-100"),
  query("before")
    .optional()
    .isISO8601()
    .withMessage("before must be a valid ISO date")
];
