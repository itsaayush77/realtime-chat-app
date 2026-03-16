import Message from "../models/Message.js";
import Room from "../models/Room.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getRoomMessages = asyncHandler(async (req, res) => {
  const { roomId } = req.params;
  const limit = Number.parseInt(req.query.limit || "30", 10);
  const before = req.query.before ? new Date(req.query.before) : null;

  const room = await Room.findById(roomId).select("_id");
  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  const query = { room: roomId };
  if (before) {
    query.createdAt = { $lt: before };
  }

  const messages = await Message.find(query)
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate("user", "_id name")
    .lean();

  // Return oldest to newest for simpler client rendering.
  res.json({ messages: messages.reverse() });
});
