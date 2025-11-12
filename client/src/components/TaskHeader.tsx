import { ThemeToggle } from "./ThemeToggle";

// Props for TaskHeader component
type TaskHeaderProps = {
  totalTasks: number;
  completedTasks: number;
};

// Header component showing app title and task statistics
// Displays total tasks and completed tasks count
export function TaskHeader({ totalTasks, completedTasks }: TaskHeaderProps) {
  return (
    <div className="pb-6 mb-6 border-b">
      {/* Title and theme toggle */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-app-title">
          Task Tracker
        </h1>
        <ThemeToggle />
      </div>
      
      {/* Task statistics */}
      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <span data-testid="text-total-tasks">
          Total: {totalTasks} {totalTasks === 1 ? "task" : "tasks"}
        </span>
        <span>•</span>
        <span data-testid="text-completed-tasks">
          Completed: {completedTasks}
        </span>
      </div>
    </div>
  );
}
