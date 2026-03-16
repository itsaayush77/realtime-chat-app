import express from "express";
import { createRoom, joinRoom, listRooms } from "../controllers/roomController.js";
import { authMiddleware } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createRoomValidator, roomIdValidator } from "../validators/roomValidators.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", listRooms);
router.post("/", createRoomValidator, validate, createRoom);
router.post("/:roomId/join", roomIdValidator, validate, joinRoom);

export default router;
