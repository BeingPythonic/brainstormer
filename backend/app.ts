import express from "express";
import { container } from "./di/container";
import { registerDependencies } from "./di/registrations";
import { createRoomsFeature } from "./features/rooms";
import type { Db } from "./database";

registerDependencies();

export function createApp() {
  const app = express();
  app.use(express.json());

  const db = container.resolve<Db>("db");

  app.use("/rooms", createRoomsFeature(db));

  return app;
}