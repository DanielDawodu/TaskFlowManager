import { TaskInput } from "../TaskInput";

export default function TaskInputExample() {
  const handleAddTask = (title: string) => {
    console.log("Add task:", title);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <TaskInput onAddTask={handleAddTask} />
    </div>
  );
}
