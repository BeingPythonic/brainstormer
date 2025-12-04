import express from "express";
import { container } from "./di/container";
import { registerDependencies } from "./di/registrations";
import { createV1Router } from "./routes";
import type { Db } from "./database";

registerDependencies();

export function createApp() {
  const app = express();
  app.use(express.json());

  // Minimal CORS for local dev/frontend testing.
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET,POST,PATCH,PUT,DELETE,OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }
    next();
  });

  const db = container.resolve<Db>("db");

  app.use("/api/v1", createV1Router(db));

  return app;
}
