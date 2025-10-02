import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// Use crypto.randomUUID() instead of nanoid to avoid ES module issues
const generateId = () => crypto.randomUUID();

// Locations table - stores travel locations with details and articles
export const locations = sqliteTable("locations", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => generateId()),
  name: text("name").notNull(),
  description: text("description"),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  address: text("address"),
  created_at: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  article_content: text("article_content"),
  image_url: text("image_url"),
});

// User stamps table - tracks user visits to locations with photos
export const userStamps = sqliteTable("user_stamps", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => generateId()),
  user_id: text("user_id").notNull(),
  location_id: text("location_id")
    .notNull()
    .references(() => locations.id, { onDelete: "cascade" }),
  photo_url: text("photo_url"),
  visited_at: integer("visited_at", { mode: "timestamp" }).notNull(),
  created_at: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});
