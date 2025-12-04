import { z } from "zod";
import type { RoomRepository } from "./repository";

//
// Validation schemas
//
export const CreateRoomSchema = z.object({
  name: z.string().trim().min(1).max(100).optional(),
  description: z.string().trim().max(500).optional(),
  ownerId: z.string().uuid().optional(),
  expiresAt: z.coerce.date().optional()
});

export type CreateRoomInput = z.infer<typeof CreateRoomSchema>;

const RoomIdSchema = z.string().uuid();
const RoomCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .min(6)
  .max(12)
  .regex(/^[A-Z0-9]+$/);

export class RoomService {
  constructor(private readonly repo: RoomRepository) {}

  //
  // Create a brand new room
  //
  async createRoom(input: CreateRoomInput) {
    const data = CreateRoomSchema.parse(input);
    return this.repo.createRoom(data);
  }

  //
  // Get room by ID
  //
  async getRoomById(id: string) {
    const roomId = RoomIdSchema.parse(id);
    const room = await this.repo.findById(roomId);
    if (!room) {
      const err = new Error("Room not found");
      (err as any).code = "ROOM_NOT_FOUND";
      throw err;
    }
    return room;
  }

  //
  // Get room by join code
  //
  async getRoomByCode(code: string) {
    const roomCode = RoomCodeSchema.parse(code);
    const room = await this.repo.findByCode(roomCode);
    if (!room) {
      const err = new Error("Room not found");
      (err as any).code = "ROOM_NOT_FOUND";
      throw err;
    }
    if (!room.isActive) {
      const err = new Error("Room is inactive");
      (err as any).code = "ROOM_INACTIVE";
      throw err;
    }
    return room;
  }

  //
  // Deactivate a room
  //
  async deactivateRoom(id: string) {
    const roomId = RoomIdSchema.parse(id);
    const room = await this.repo.deactivateRoom(roomId);
    if (!room) {
      const err = new Error("Room not found");
      (err as any).code = "ROOM_NOT_FOUND";
      throw err;
    }
    return room;
  }
}
