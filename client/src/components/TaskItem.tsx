import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Check, X } from "lucide-react";
import type { Task } from "@shared/schema";

// Props for TaskItem component
type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, newTitle: string) => void;
  onDelete: (id: string) => void;
};

// Individual task item component
// Displays task with checkbox, title, and action buttons
export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  // Handle saving edited task
  const handleSave = () => {
    const trimmedTitle = editTitle.trim();
    if (trimmedTitle && trimmedTitle !== task.title) {
      onEdit(task.id, trimmedTitle);
    } else {
      setEditTitle(task.title); // Reset to original if empty
    }
    setIsEditing(false);
  };

  // Handle canceling edit
  const handleCancel = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };

  // Handle keyboard shortcuts in edit mode
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-md border hover-elevate transition-all"
      data-testid={`task-item-${task.id}`}
    >
      {/* Checkbox for toggling completion */}
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        data-testid={`checkbox-task-${task.id}`}
        aria-label={`Mark task "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
      />

      {/* Task title or edit input */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <Input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-9"
            data-testid={`input-edit-task-${task.id}`}
            autoFocus
          />
        ) : (
          <span
            className={`text-base ${
              task.completed
                ? "line-through opacity-60"
                : ""
            }`}
            data-testid={`text-task-title-${task.id}`}
          >
            {task.title}
          </span>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-1">
        {isEditing ? (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSave}
              data-testid={`button-save-task-${task.id}`}
              aria-label="Save changes"
              className="h-9 w-9"
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCancel}
              data-testid={`button-cancel-edit-${task.id}`}
              aria-label="Cancel editing"
              className="h-9 w-9"
            >
              <X className="h-4 w-4" />
            </Button>
          </>
        ) : (
          <>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsEditing(true)}
              data-testid={`button-edit-task-${task.id}`}
              aria-label="Edit task"
              className="h-9 w-9"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task.id)}
              data-testid={`button-delete-task-${task.id}`}
              aria-label="Delete task"
              className="h-9 w-9"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
