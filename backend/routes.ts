import { Router } from "express";
import type { Db } from "./database";
import { createRoomsFeature } from "./features/rooms";

// Aggregates and mounts feature routes for API v1.
export function createV1Router(db: Db) {
  const router = Router();
  router.use("/rooms", createRoomsFeature(db));
  return router;
}
