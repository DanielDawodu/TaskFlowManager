import { TaskItem } from "../TaskItem";
import type { Task } from "@shared/schema";

export default function TaskItemExample() {
  const mockTask: Task = {
    id: "1",
    title: "Build a task tracker app",
    completed: false,
    percentage: 45,
    timeSpent: 3665, // 1h 1m 5s
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
  };

  const mockCompletedTask: Task = {
    id: "2",
    title: "Complete the documentation",
    completed: true,
    percentage: 100,
    timeSpent: 1800, // 30m
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    dueDate: null,
  };

  const handleToggle = (id: string) => {
    console.log("Toggle task:", id);
  };

  const handleEdit = (id: string, updates: Partial<Task>) => {
    console.log("Edit task:", id, "Updates:", updates);
  };

  const handleDelete = (id: string) => {
    console.log("Delete task:", id);
  };

  const handleUpdateTimer = (id: string, timeSpent: number) => {
    console.log("Update timer:", id, "Time:", timeSpent);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-3">
      <TaskItem
        task={mockTask}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onUpdateTimer={handleUpdateTimer}
      />
      <TaskItem
        task={mockCompletedTask}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onUpdateTimer={handleUpdateTimer}
      />
    </div>
  );
}
