import { pgTable, text, varchar, uuid, timestamp, boolean } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const rooms = pgTable("rooms", {
  id: uuid("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),

  code: varchar("code", { length: 12 })
    .notNull()
    .unique(),

  name: varchar("name", { length: 100 }),

  description: text("description"),

  ownerId: uuid("owner_id"),

  isActive: boolean("is_active")
    .notNull()
    .default(true),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),

  expiresAt: timestamp("expires_at", { withTimezone: true })
});

// Export as schema object for typed database wiring.
export const schema = { rooms };
