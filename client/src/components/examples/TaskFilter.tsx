import { useState } from "react";
import { TaskFilter, type FilterType } from "../TaskFilter";

export default function TaskFilterExample() {
  const [filter, setFilter] = useState<FilterType>("all");

  return (
    <div className="max-w-2xl mx-auto p-4">
      <TaskFilter currentFilter={filter} onFilterChange={setFilter} />
      <p className="text-sm text-muted-foreground mt-4">
        Current filter: <strong>{filter}</strong>
      </p>
    </div>
  );
}
