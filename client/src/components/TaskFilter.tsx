import { Button } from "@/components/ui/button";

// Filter options for tasks
export type FilterType = "all" | "completed" | "pending";

// Props for TaskFilter component
type TaskFilterProps = {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
};

// Filter controls for tasks
// Allows filtering by All, Completed, or Pending
export function TaskFilter({ currentFilter, onFilterChange }: TaskFilterProps) {
  const filters: { value: FilterType; label: string }[] = [
    { value: "all", label: "All" },
    { value: "completed", label: "Completed" },
    { value: "pending", label: "Pending" },
  ];

  return (
    <div className="flex gap-2 mb-6">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={currentFilter === filter.value ? "secondary" : "ghost"}
          size="sm"
          onClick={() => onFilterChange(filter.value)}
          data-testid={`button-filter-${filter.value}`}
          className="font-medium"
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
}
