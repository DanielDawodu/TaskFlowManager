import { TaskHeader } from "../TaskHeader";
import { ThemeProvider } from "../ThemeProvider";

export default function TaskHeaderExample() {
  return (
    <ThemeProvider>
      <div className="max-w-2xl mx-auto p-4 space-y-8">
        <div>
          <h3 className="text-sm font-medium mb-4">Normal state:</h3>
          <TaskHeader 
            totalTasks={5} 
            completedTasks={2}
            totalTimeSpent={7265} // 2h 1m 5s
            overdueTasks={0}
          />
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-4">With overdue tasks:</h3>
          <TaskHeader 
            totalTasks={8} 
            completedTasks={3}
            totalTimeSpent={15420} // 4h 17m
            overdueTasks={2}
          />
        </div>
        
        <div>
          <h3 className="text-sm font-medium mb-4">All completed:</h3>
          <TaskHeader 
            totalTasks={3} 
            completedTasks={3}
            totalTimeSpent={5400} // 1h 30m
            overdueTasks={0}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
