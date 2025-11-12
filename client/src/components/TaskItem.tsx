import { useState, useEffect } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Pencil, Trash2, Check, X, Play, Pause, RotateCcw, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@shared/schema";
import { formatTime, formatDate, isOverdue, formatCreatedDate } from "@/lib/timeUtils";

// Props for TaskItem component
type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onUpdateTimer: (id: string, timeSpent: number) => void;
};

// Individual task item component
// Displays task with checkbox, title, percentage, timer, dates, and action buttons
export function TaskItem({ task, onToggle, onEdit, onDelete, onUpdateTimer }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDueDate, setEditDueDate] = useState("");
  const [percentage, setPercentage] = useState(task.percentage);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [currentTime, setCurrentTime] = useState(task.timeSpent);

  // Sync percentage state with task prop
  useEffect(() => {
    setPercentage(task.percentage);
  }, [task.percentage]);

  // Convert UTC ISO string to local datetime-local format
  const getLocalDateTimeString = (isoString: string | null): string => {
    if (!isoString) return "";
    const date = new Date(isoString);
    // Adjust for timezone offset to show local time in datetime-local input
    const offset = date.getTimezoneOffset() * 60000; // offset in milliseconds
    const localDate = new Date(date.getTime() - offset);
    return localDate.toISOString().slice(0, 16);
  };

  // Set initial due date when entering edit mode
  useEffect(() => {
    if (isEditing) {
      setEditDueDate(getLocalDateTimeString(task.dueDate));
    }
  }, [isEditing, task.dueDate]);

  // Timer effect - updates every second when running
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isTimerRunning) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1;
          onUpdateTimer(task.id, newTime);
          return newTime;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, task.id, onUpdateTimer]);

  // Sync current time with task updates
  useEffect(() => {
    setCurrentTime(task.timeSpent);
  }, [task.timeSpent]);

  // Handle saving edited task
  const handleSave = () => {
    const trimmedTitle = editTitle.trim();
    const originalDueDate = getLocalDateTimeString(task.dueDate);
    
    // Check if title or due date changed
    const titleChanged = trimmedTitle && trimmedTitle !== task.title;
    const dueDateChanged = editDueDate !== originalDueDate;
    
    if (titleChanged || dueDateChanged) {
      onEdit(task.id, {
        ...(titleChanged && { title: trimmedTitle }),
        ...(dueDateChanged && { dueDate: editDueDate ? new Date(editDueDate).toISOString() : null }),
      });
    }
    setIsEditing(false);
  };

  // Handle canceling edit
  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDueDate(getLocalDateTimeString(task.dueDate));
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

  // Handle percentage change
  const handlePercentageChange = (value: number[]) => {
    const newPercentage = value[0];
    setPercentage(newPercentage);
    onEdit(task.id, { 
      percentage: newPercentage,
      completed: newPercentage === 100 
    });
  };

  // Timer controls
  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setCurrentTime(0);
    onUpdateTimer(task.id, 0);
  };

  // Check if due date is overdue
  const dueDateOverdue = isOverdue(task.dueDate);

  return (
    <div
      className="flex flex-col gap-3 px-4 py-4 rounded-md border hover-elevate transition-all"
      data-testid={`task-item-${task.id}`}
    >
      {/* Top row: Checkbox, title, and action buttons */}
      <div className="flex items-start gap-3">
        {/* Checkbox for quick completion toggle */}
        <div className="pt-0.5">
          <Checkbox
            checked={task.completed || task.percentage === 100}
            onCheckedChange={() => onToggle(task.id)}
            data-testid={`checkbox-task-${task.id}`}
            aria-label={`Mark task "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
          />
        </div>

        {/* Task title or edit input */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <Input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleKeyDown}
                className="h-9"
                data-testid={`input-edit-task-${task.id}`}
                autoFocus
              />
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="datetime-local"
                  value={editDueDate}
                  onChange={(e) => setEditDueDate(e.target.value)}
                  className="h-9 pl-10"
                  data-testid={`input-edit-due-date-${task.id}`}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-base font-medium ${
                    task.completed || task.percentage === 100
                      ? "line-through opacity-60"
                      : ""
                  }`}
                  data-testid={`text-task-title-${task.id}`}
                >
                  {task.title}
                </span>
                <Badge variant="secondary" className="text-xs font-normal">
                  {percentage}%
                </Badge>
              </div>
              
              {/* Dates row */}
              <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                <span data-testid={`text-created-${task.id}`}>
                  Created {formatCreatedDate(task.createdAt)}
                </span>
                {task.dueDate && (
                  <>
                    <span>•</span>
                    <span 
                      className={dueDateOverdue ? "text-destructive font-medium" : ""}
                      data-testid={`text-due-date-${task.id}`}
                    >
                      Due {formatDate(task.dueDate)}
                      {dueDateOverdue && " (Overdue)"}
                    </span>
                  </>
                )}
              </div>
            </div>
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

      {/* Progress slider */}
      {!isEditing && (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground min-w-[80px]">
              Completion
            </span>
            <Slider
              value={[percentage]}
              onValueChange={handlePercentageChange}
              max={100}
              step={5}
              className="flex-1"
              data-testid={`slider-percentage-${task.id}`}
            />
          </div>

          {/* Timer controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground min-w-[80px]">
              Time Spent
            </span>
            <div className="flex items-center gap-2 flex-1">
              <span className="text-sm font-mono min-w-[70px]" data-testid={`text-time-${task.id}`}>
                {formatTime(currentTime)}
              </span>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTimer}
                  data-testid={`button-timer-toggle-${task.id}`}
                  aria-label={isTimerRunning ? "Pause timer" : "Start timer"}
                  className="h-8 w-8"
                >
                  {isTimerRunning ? (
                    <Pause className="h-3 w-3" />
                  ) : (
                    <Play className="h-3 w-3" />
                  )}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={resetTimer}
                  data-testid={`button-timer-reset-${task.id}`}
                  aria-label="Reset timer"
                  className="h-8 w-8"
                  disabled={currentTime === 0}
                >
                  <RotateCcw className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
