import { body, param } from "express-validator";

export const createRoomValidator = [
  body("name").trim().isLength({ min: 2, max: 40 }).withMessage("Room name must be 2-40 chars"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 160 })
    .withMessage("Description max 160 chars")
];

export const roomIdValidator = [
  param("roomId").isMongoId().withMessage("Invalid room ID")
];
