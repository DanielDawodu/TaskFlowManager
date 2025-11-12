import { TaskItem } from "../TaskItem";
import type { Task } from "@shared/schema";

export default function TaskItemExample() {
  const mockTask: Task = {
    id: "1",
    title: "Build a task tracker app",
    completed: false,
  };

  const handleToggle = (id: string) => {
    console.log("Toggle task:", id);
  };

  const handleEdit = (id: string, newTitle: string) => {
    console.log("Edit task:", id, "New title:", newTitle);
  };

  const handleDelete = (id: string) => {
    console.log("Delete task:", id);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-2">
      <TaskItem
        task={mockTask}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <TaskItem
        task={{ ...mockTask, id: "2", title: "Complete the documentation", completed: true }}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
