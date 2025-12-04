import type { Room } from "./contracts";
import { rooms } from "./schema";

export type RoomEntity = typeof rooms.$inferSelect;

export function toRoomDto(entity: RoomEntity): Room {
  return {
    id: entity.id,
    code: entity.code,
    name: entity.name ?? null,
    description: entity.description ?? null,
    ownerId: entity.ownerId ?? null,
    isActive: entity.isActive,
    createdAt: entity.createdAt.toISOString(),
    expiresAt: entity.expiresAt ? entity.expiresAt.toISOString() : null
  };
}
