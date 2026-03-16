import Room from "../models/Room.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createRoom = asyncHandler(async (req, res) => {
  const { name, description = "" } = req.body;

  const duplicate = await Room.findOne({ name });
  if (duplicate) {
    return res.status(409).json({ message: "Room name already exists" });
  }

  const room = await Room.create({
    name,
    description,
    createdBy: req.user._id,
    members: [req.user._id]
  });

  res.status(201).json({ room });
});

export const listRooms = asyncHandler(async (_req, res) => {
  const rooms = await Room.find()
    .populate("createdBy", "_id name")
    .sort({ createdAt: -1 })
    .lean();

  res.json({ rooms });
});

export const joinRoom = asyncHandler(async (req, res) => {
  const { roomId } = req.params;

  const room = await Room.findById(roomId);
  if (!room) {
    return res.status(404).json({ message: "Room not found" });
  }

  const alreadyMember = room.members.some((memberId) => memberId.toString() === req.user._id.toString());
  if (!alreadyMember) {
    room.members.push(req.user._id);
    await room.save();
  }

  res.json({ room });
});
