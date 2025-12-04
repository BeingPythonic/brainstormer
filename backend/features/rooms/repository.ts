import { eq } from "drizzle-orm";
import type { Db } from "../../database";
import { rooms } from "./schema";

// Acceptable characters for join codes.
const CODE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function generateJoinCode(length = 6): string {
  let code = "";
  for (let i = 0; i < length; i++) {
    code += CODE_CHARS.charAt(Math.floor(Math.random() * CODE_CHARS.length));
  }
  return code;
}

async function generateUniqueCode(db: Db): Promise<string> {
  // Retry a few times to avoid collision during rare race conditions.
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = generateJoinCode();
    const existing = await db.select().from(rooms).where(eq(rooms.code, code));
    if (existing.length === 0) return code;
  }

  throw new Error("Failed to generate unique room code after multiple attempts");
}

export interface CreateRoomInput {
  name?: string | null;
  description?: string | null;
  ownerId?: string | null;
  expiresAt?: Date | null;
}

export class RoomRepository {
  constructor(private readonly db: Db) {}

  async createRoom(input: CreateRoomInput) {
    const code = await generateUniqueCode(this.db);

    const [room] = await this.db
      .insert(rooms)
      .values({
        code,
        name: input.name ?? null,
        description: input.description ?? null,
        ownerId: input.ownerId ?? null,
        expiresAt: input.expiresAt ?? null
      })
      .returning();

    return room;
  }

  async findById(id: string) {
    const results = await this.db.select().from(rooms).where(eq(rooms.id, id));
    return results[0] ?? null;
  }

  async findByCode(code: string) {
    const results = await this.db.select().from(rooms).where(eq(rooms.code, code));
    return results[0] ?? null;
  }

  async deactivateRoom(id: string) {
    const [updated] = await this.db
      .update(rooms)
      .set({ isActive: false })
      .where(eq(rooms.id, id))
      .returning();

    return updated;
  }
}
