import { TaskList } from "../TaskList";
import type { Task } from "@shared/schema";

export default function TaskListExample() {
  const mockTasks: Task[] = [
    { 
      id: "1", 
      title: "Design the user interface", 
      completed: true,
      percentage: 100,
      timeSpent: 7200,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      dueDate: null,
    },
    { 
      id: "2", 
      title: "Implement task creation", 
      completed: false,
      percentage: 60,
      timeSpent: 1800,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    },
    { 
      id: "3", 
      title: "Add filtering functionality", 
      completed: false,
      percentage: 25,
      timeSpent: 900,
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];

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
    <div className="max-w-2xl mx-auto p-4">
      <h3 className="text-lg font-semibold mb-4">With tasks:</h3>
      <TaskList
        tasks={mockTasks}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onUpdateTimer={handleUpdateTimer}
      />
      
      <h3 className="text-lg font-semibold mb-4 mt-8">Empty state:</h3>
      <TaskList
        tasks={[]}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onUpdateTimer={handleUpdateTimer}
      />
    </div>
  );
}
