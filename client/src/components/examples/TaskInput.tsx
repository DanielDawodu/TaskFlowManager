import { TaskInput } from "../TaskInput";

export default function TaskInputExample() {
  const handleAddTask = (title: string, dueDate?: string) => {
    console.log("Add task:", title, "Due date:", dueDate);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <TaskInput onAddTask={handleAddTask} />
    </div>
  );
}
