import { body } from "express-validator";

export const registerValidator = [
  body("name").trim().isLength({ min: 2, max: 50 }).withMessage("Name must be 2-50 chars"),
  body("email").isEmail().withMessage("Valid email required").normalizeEmail(),
  body("password")
    .isLength({ min: 6, max: 64 })
    .withMessage("Password must be 6-64 chars")
];

export const loginValidator = [
  body("email").isEmail().withMessage("Valid email required").normalizeEmail(),
  body("password").notEmpty().withMessage("Password required")
];
