import { TaskList } from "../TaskList";
import type { Task } from "@shared/schema";

export default function TaskListExample() {
  const mockTasks: Task[] = [
    { id: "1", title: "Design the user interface", completed: true },
    { id: "2", title: "Implement task creation", completed: false },
    { id: "3", title: "Add filtering functionality", completed: false },
  ];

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
    <div className="max-w-2xl mx-auto p-4">
      <h3 className="text-lg font-semibold mb-4">With tasks:</h3>
      <TaskList
        tasks={mockTasks}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      
      <h3 className="text-lg font-semibold mb-4 mt-8">Empty state:</h3>
      <TaskList
        tasks={[]}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
