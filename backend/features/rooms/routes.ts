import { Router, Request, Response } from "express";
import { RoomService } from "./service";
import { CreateRoomSchema } from "./service";
import { toRoomDto } from "./dto";

export function createRoomRouter(service: RoomService) {
  const router = Router();

  //
  // Helper to translate service errors to HTTP responses
  //
  function handleServiceError(res: Response, err: unknown) {
    if (typeof err === "object" && err !== null && "code" in err) {
      const e = err as any;
      switch (e.code) {
        case "ROOM_NOT_FOUND":
          return res.status(404).json({ error: "Room not found" });
        case "ROOM_INACTIVE":
          return res.status(410).json({ error: "Room is inactive" });
      }
    }

    console.error("Unexpected error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }

  //
  // POST /rooms
  //
  router.post("/", async (req: Request, res: Response) => {
    try {
      const input = CreateRoomSchema.parse(req.body);
      const room = await service.createRoom(input);
      res.status(201).json({ room: toRoomDto(room) });
    } catch (err) {
      if (err instanceof Error && "issues" in err) {
        return res.status(400).json({ error: "Invalid input", details: err });
      }
      return handleServiceError(res, err);
    }
  });

  //
  // GET /rooms/:id
  //
  router.get("/:id", async (req: Request, res: Response) => {
    try {
      const room = await service.getRoomById(req.params.id);
      res.json({ room: toRoomDto(room) });
    } catch (err) {
      return handleServiceError(res, err);
    }
  });

  //
  // GET /rooms/code/:code
  //
  router.get("/code/:code", async (req: Request, res: Response) => {
    try {
      const room = await service.getRoomByCode(req.params.code);
      res.json({ room: toRoomDto(room) });
    } catch (err) {
      return handleServiceError(res, err);
    }
  });

  //
  // POST /rooms/:id/deactivate
  //
  router.post("/:id/deactivate", async (req: Request, res: Response) => {
    try {
      const room = await service.deactivateRoom(req.params.id);
      res.json({ room: toRoomDto(room) });
    } catch (err) {
      return handleServiceError(res, err);
    }
  });

  return router;
}
