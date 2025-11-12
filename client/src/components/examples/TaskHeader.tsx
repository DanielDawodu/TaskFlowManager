import { TaskHeader } from "../TaskHeader";
import { ThemeProvider } from "../ThemeProvider";

export default function TaskHeaderExample() {
  return (
    <ThemeProvider>
      <div className="max-w-2xl mx-auto p-4">
        <TaskHeader totalTasks={5} completedTasks={2} />
      </div>
    </ThemeProvider>
  );
}
