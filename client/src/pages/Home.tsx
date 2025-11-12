import { useState, useEffect, useMemo } from "react";
import { TaskHeader } from "@/components/TaskHeader";
import { TaskInput } from "@/components/TaskInput";
import { TaskFilter, type FilterType } from "@/components/TaskFilter";
import { TaskList } from "@/components/TaskList";
import type { Task } from "@shared/schema";

// Generate unique ID for tasks
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Main Home page component
// Manages all task operations and localStorage persistence
export default function Home() {
  // Load tasks from localStorage on mount
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState<FilterType>("all");

  // Persist tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a new task
  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: generateId(),
      title,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Toggle task completion status
  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Edit task title
  const handleEditTask = (id: string, newTitle: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title: newTitle } : task))
    );
  };

  // Delete a task
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Filter tasks based on selected filter
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((task) => task.completed);
      case "pending":
        return tasks.filter((task) => !task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // Calculate statistics
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
        {/* Header with stats */}
        <TaskHeader totalTasks={tasks.length} completedTasks={completedCount} />

        {/* Add task input */}
        <TaskInput onAddTask={handleAddTask} />

        {/* Filter controls */}
        <TaskFilter currentFilter={filter} onFilterChange={setFilter} />

        {/* Task list */}
        <TaskList
          tasks={filteredTasks}
          onToggle={handleToggleTask}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
        />
      </div>
    </div>
  );
}
