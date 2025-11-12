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
  // Migrate old tasks to include new fields
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migrate old tasks to include new fields
        return parsed.map((task: any) => ({
          id: task.id,
          title: task.title,
          completed: task.completed ?? false,
          percentage: task.percentage ?? (task.completed ? 100 : 0),
          timeSpent: task.timeSpent ?? 0,
          createdAt: task.createdAt ?? new Date().toISOString(),
          dueDate: task.dueDate ?? null,
        }));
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
  const handleAddTask = (title: string, dueDate?: string) => {
    const newTask: Task = {
      id: generateId(),
      title,
      completed: false,
      percentage: 0,
      timeSpent: 0,
      createdAt: new Date().toISOString(),
      dueDate: dueDate || null,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Toggle task completion status
  // When marking as complete, set percentage to 100
  // When marking as incomplete, reset percentage to 0 (or keep existing if < 100)
  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        
        const newCompleted = !task.completed;
        return {
          ...task,
          completed: newCompleted,
          percentage: newCompleted ? 100 : 0, // Reset to 0 when unchecking
        };
      })
    );
  };

  // Edit task properties
  const handleEditTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  // Delete a task
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Update timer for a task
  const handleUpdateTimer = (id: string, timeSpent: number) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, timeSpent } : task))
    );
  };

  // Filter tasks based on selected filter
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((task) => task.completed || task.percentage === 100);
      case "pending":
        return tasks.filter((task) => !task.completed && task.percentage < 100);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // Calculate statistics
  const completedCount = tasks.filter((task) => task.completed || task.percentage === 100).length;
  const totalTimeSpent = tasks.reduce((sum, task) => sum + task.timeSpent, 0);
  const overdueTasks = tasks.filter((task) => {
    if (!task.dueDate) return false;
    return new Date(task.dueDate) < new Date() && !task.completed && task.percentage < 100;
  }).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
        {/* Header with stats */}
        <TaskHeader 
          totalTasks={tasks.length} 
          completedTasks={completedCount}
          totalTimeSpent={totalTimeSpent}
          overdueTasks={overdueTasks}
        />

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
          onUpdateTimer={handleUpdateTimer}
        />
      </div>
    </div>
  );
}
