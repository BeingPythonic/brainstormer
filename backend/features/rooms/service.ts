import { z } from "zod";
import type { RoomRepository } from "./repository";

//
// Validation schemas
//
export const CreateRoomSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  ownerId: z.string().uuid().optional(),
  expiresAt: z.date().optional()
});

export type CreateRoomInput = z.infer<typeof CreateRoomSchema>;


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
    const room = await this.repo.findById(id);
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
    const room = await this.repo.findByCode(code);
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
    const room = await this.repo.deactivateRoom(id);
    if (!room) {
      const err = new Error("Room not found");
      (err as any).code = "ROOM_NOT_FOUND";
      throw err;
    }
    return room;
  }
}
