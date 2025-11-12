import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus, Calendar } from "lucide-react";

// Props for TaskInput component
type TaskInputProps = {
  onAddTask: (title: string, dueDate?: string) => void;
};

// Input form for adding new tasks
// Allows setting task title and optional due date
export function TaskInput({ onAddTask }: TaskInputProps) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    
    if (trimmedTitle) {
      // Convert due date to ISO string if provided
      const dueDateISO = dueDate ? new Date(dueDate).toISOString() : undefined;
      onAddTask(trimmedTitle, dueDateISO);
      setTitle(""); // Clear inputs after adding
      setDueDate("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="space-y-3">
        {/* Task title input */}
        <div>
          <Input
            type="text"
            placeholder="Add a new task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-12"
            data-testid="input-task-title"
            autoFocus
          />
        </div>
        
        {/* Due date input and add button */}
        <div className="flex gap-2">
          <div className="flex-1">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="datetime-local"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="h-10 pl-10"
                data-testid="input-task-due-date"
                placeholder="Due date (optional)"
              />
            </div>
          </div>
          <Button
            type="submit"
            size="default"
            className="h-10 px-6"
            data-testid="button-add-task"
            disabled={!title.trim()}
          >
            <Plus className="h-5 w-5 mr-2" />
            Add Task
          </Button>
        </div>
      </div>
    </form>
  );
}
