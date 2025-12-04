import express from "express";
import { container } from "./di/container";
import { registerDependencies } from "./di/registrations";
import { createV1Router } from "./routes";
import type { Db } from "./database";

registerDependencies();

export function createApp() {
  const app = express();
  app.use(express.json());

  const db = container.resolve<Db>("db");

  app.use("/api/v1", createV1Router(db));

  return app;
}
