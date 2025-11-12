import { type Task, type InsertTask } from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface for task CRUD operations
// Note: This app uses localStorage on the frontend for persistence
// This storage class is here for potential future backend implementation

export interface IStorage {
  getTask(id: string): Promise<Task | undefined>;
  getAllTasks(): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private tasks: Map<string, Task>;

  constructor() {
    this.tasks = new Map();
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async getAllTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = { 
      id, 
      title: insertTask.title,
      completed: insertTask.completed ?? false,
      percentage: insertTask.percentage ?? 0,
      timeSpent: insertTask.timeSpent ?? 0,
      createdAt: new Date().toISOString(),
      dueDate: insertTask.dueDate || null,
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<InsertTask>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;
    
    const updatedTask = { ...task, ...updates };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }
}

export const storage = new MemStorage();
