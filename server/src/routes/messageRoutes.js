import express from "express";
import { getRoomMessages } from "../controllers/messageController.js";
import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { historyValidator } from "../validators/messageValidators.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/rooms/:roomId/messages", historyValidator, validate, getRoomMessages);

export default router;
