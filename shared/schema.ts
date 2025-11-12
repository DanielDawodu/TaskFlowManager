import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Task table schema
// Each task has:
// - id: unique identifier
// - title: task description
// - completed: boolean completion status (also set to true when percentage is 100)
// - percentage: completion percentage (0-100)
// - timeSpent: time spent on task in seconds
// - createdAt: when the task was created
// - dueDate: optional deadline for the task
export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  completed: boolean("completed").notNull().default(false),
  percentage: integer("percentage").notNull().default(0), // 0-100
  timeSpent: integer("time_spent").notNull().default(0), // in seconds
  createdAt: timestamp("created_at").notNull().defaultNow(),
  dueDate: timestamp("due_date"), // optional
});

// Insert schema for creating new tasks (excludes auto-generated fields)
export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
}).extend({
  // Ensure percentage is between 0 and 100
  percentage: z.number().min(0).max(100).default(0),
  timeSpent: z.number().min(0).default(0),
  dueDate: z.string().datetime().optional().nullable(),
});

// TypeScript types for tasks
// Note: dates are stored as strings for localStorage serialization
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Task = {
  id: string;
  title: string;
  completed: boolean;
  percentage: number;
  timeSpent: number;
  createdAt: string; // ISO date string
  dueDate: string | null; // ISO date string or null
};
