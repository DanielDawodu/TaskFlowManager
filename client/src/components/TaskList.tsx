import { TaskItem } from "./TaskItem";
import { ClipboardList } from "lucide-react";
import type { Task } from "@shared/schema";

// Props for TaskList component
type TaskListProps = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onUpdateTimer: (id: string, timeSpent: number) => void;
};

// List of tasks with empty state
// Shows all tasks or empty state message
export function TaskList({ tasks, onToggle, onEdit, onDelete, onUpdateTimer }: TaskListProps) {
  // Empty state when no tasks
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center" data-testid="empty-state">
        <ClipboardList className="h-12 w-12 text-muted-foreground opacity-50 mb-4" />
        <p className="text-muted-foreground">
          No tasks yet. Add one above!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3" data-testid="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          onUpdateTimer={onUpdateTimer}
        />
      ))}
    </div>
  );
}
