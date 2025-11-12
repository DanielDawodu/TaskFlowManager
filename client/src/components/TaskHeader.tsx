import { ThemeToggle } from "./ThemeToggle";
import { formatTime } from "@/lib/timeUtils";
import { Badge } from "@/components/ui/badge";

// Props for TaskHeader component
type TaskHeaderProps = {
  totalTasks: number;
  completedTasks: number;
  totalTimeSpent: number; // in seconds
  overdueTasks: number;
};

// Header component showing app title and comprehensive task statistics
// Displays total tasks, completed tasks, time tracked, and overdue tasks
export function TaskHeader({ 
  totalTasks, 
  completedTasks, 
  totalTimeSpent,
  overdueTasks 
}: TaskHeaderProps) {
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
      <div className="flex items-center gap-3 flex-wrap">
        {/* Total tasks */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Total:</span>
          <Badge variant="secondary" data-testid="text-total-tasks">
            {totalTasks} {totalTasks === 1 ? "task" : "tasks"}
          </Badge>
        </div>
        
        {/* Completed tasks */}
        <span className="text-muted-foreground">•</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">Completed:</span>
          <Badge 
            variant={completedTasks === totalTasks && totalTasks > 0 ? "default" : "secondary"}
            data-testid="text-completed-tasks"
          >
            {completedTasks}
          </Badge>
        </div>
        
        {/* Total time tracked */}
        {totalTimeSpent > 0 && (
          <>
            <span className="text-muted-foreground">•</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Time Tracked:</span>
              <Badge variant="secondary" data-testid="text-total-time">
                {formatTime(totalTimeSpent)}
              </Badge>
            </div>
          </>
        )}
        
        {/* Overdue tasks warning */}
        {overdueTasks > 0 && (
          <>
            <span className="text-muted-foreground">•</span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">Overdue:</span>
              <Badge variant="destructive" data-testid="text-overdue-tasks">
                {overdueTasks}
              </Badge>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
