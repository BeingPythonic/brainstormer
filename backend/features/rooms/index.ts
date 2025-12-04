import { createRoomRouter } from "./routes";
import { RoomRepository } from "./repository";
import { RoomService } from "./service";
import type { Db } from "../../database";

export function createRoomsFeature(db: Db) {
  const repo = new RoomRepository(db);
  const service = new RoomService(repo);
  return createRoomRouter(service);
}