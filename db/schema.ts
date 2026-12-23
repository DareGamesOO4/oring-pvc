import {sqliteTable, text, integer, index} from "drizzle-orm/sqlite-core";

export const admin = sqliteTable("owner", {
  id:integer("id").primaryKey(),
  uid:text("uid").notNull(),
});
export const content = sqliteTable("content", {
  id:integer("id").primaryKey(),
  rev:integer("rev").notNull(),
  live:text("live").notNull(),
  draft:text("draft").notNull(),
  previous:text("previous"),
  publishedAt:integer("published_at"),
  updated:integer("updated").notNull(),
});
export const messages = sqliteTable("inquiries",{
  id:text("id").primaryKey(),
  name:text("name").notNull(),
  phone:text("phone").notNull(),
  area:text("area").notNull(),
  product:text("product").notNull(),
  notes:text("notes").notNull(),
  status:text("status").notNull(),
  created:integer("created").notNull()
},table=>[index("inquiry_created").on(table.created)]);
export const limits = sqliteTable("limits",{
  key:text("key").primaryKey(),
  count:integer("count").notNull(),
  expires:integer("expires").notNull()
});
