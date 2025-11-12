import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

// Props for TaskInput component
type TaskInputProps = {
  onAddTask: (title: string) => void;
};

// Input form for adding new tasks
// Clears input after successful submission
export function TaskInput({ onAddTask }: TaskInputProps) {
  const [title, setTitle] = useState("");

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    
    if (trimmedTitle) {
      onAddTask(trimmedTitle);
      setTitle(""); // Clear input after adding
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <Input
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="h-12"
          data-testid="input-task-title"
          autoFocus
        />
        <Button
          type="submit"
          size="default"
          className="h-12 px-6"
          data-testid="button-add-task"
          disabled={!title.trim()}
        >
          <Plus className="h-5 w-5 mr-2" />
          Add
        </Button>
      </div>
    </form>
  );
}
