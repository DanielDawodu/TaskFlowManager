# Task Tracker

A clean, modern task tracking application built with React and TypeScript. Manage your daily tasks with ease using a minimal, distraction-free interface.

![Task Tracker Screenshot](https://img.shields.io/badge/React-18.x-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-blue)

## Features

### Core Functionality
- ✅ **Add Tasks** - Quickly add new tasks with a simple input form
- ✏️ **Edit Tasks** - Click the edit icon to modify task titles inline
- 🗑️ **Delete Tasks** - Remove tasks with a single click
- ☑️ **Toggle Completion** - Mark tasks as complete or incomplete with checkboxes
- 🔍 **Filter Tasks** - View All, Completed, or Pending tasks
- 💾 **Persistent Storage** - All tasks saved to localStorage and persist across browser sessions
- 🌓 **Dark/Light Mode** - Toggle between themes with preference saved

### User Experience
- Clean, minimal design following modern UI patterns
- Completed tasks visually distinct with strike-through styling
- Task statistics showing total and completed count
- Empty state guidance when no tasks exist
- Keyboard shortcuts (Enter to save, Escape to cancel when editing)
- Responsive design for mobile and desktop

## Project Structure

```
task-tracker/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # Shadcn UI components (pre-built)
│   │   │   ├── examples/        # Component examples for development
│   │   │   ├── ThemeProvider.tsx    # Dark/light mode context provider
│   │   │   ├── ThemeToggle.tsx      # Theme switch button
│   │   │   ├── TaskHeader.tsx       # App title and statistics
│   │   │   ├── TaskInput.tsx        # Add task form
│   │   │   ├── TaskFilter.tsx       # Filter buttons (All/Completed/Pending)
│   │   │   ├── TaskItem.tsx         # Individual task component
│   │   │   └── TaskList.tsx         # Task list container with empty state
│   │   ├── pages/
│   │   │   ├── Home.tsx         # Main page with all task logic
│   │   │   └── not-found.tsx    # 404 page
│   │   ├── App.tsx              # Root component with providers
│   │   ├── index.css            # Global styles and theme variables
│   │   └── main.tsx             # Application entry point
│   └── index.html               # HTML template
├── shared/
│   └── schema.ts                # TypeScript types and Zod schemas
├── server/
│   ├── storage.ts               # Storage interface (for future backend)
│   └── routes.ts                # API routes (not used in current version)
└── README.md                    # This file
```

## Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5000`

## Code Overview

### Data Model (`shared/schema.ts`)

Tasks are defined with three simple properties:

```typescript
type Task = {
  id: string;        // Unique identifier
  title: string;     // Task description
  completed: boolean; // Completion status
}
```

### State Management (`client/src/pages/Home.tsx`)

The app uses React's `useState` hook for state management:

```typescript
// Tasks are stored in component state
const [tasks, setTasks] = useState<Task[]>([]);

// Filter state controls which tasks are visible
const [filter, setFilter] = useState<FilterType>("all");
```

### localStorage Persistence

Tasks are automatically saved to `localStorage` whenever they change:

```typescript
// Load tasks on initial mount
const [tasks, setTasks] = useState<Task[]>(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});

// Save tasks whenever they change
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
```

### Theme Management (`client/src/components/ThemeProvider.tsx`)

Dark/light mode is managed through React Context:

```typescript
// Theme is stored in localStorage and applied to document
const [theme, setTheme] = useState<Theme>(
  () => localStorage.getItem("theme") as Theme || "light"
);

// Toggle function switches between themes
const toggleTheme = () => {
  setTheme(prev => prev === "light" ? "dark" : "light");
};
```

## Key Components Explained

### TaskInput Component
**Purpose**: Allows users to add new tasks

**Key Features**:
- Controlled input with local state
- Form submission handler
- Auto-clears input after adding task
- Auto-focuses on mount for quick entry
- Disabled submit button when input is empty

**Code Example**:
```typescript
const [title, setTitle] = useState("");

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (title.trim()) {
    onAddTask(title.trim());
    setTitle(""); // Clear after adding
  }
};
```

### TaskItem Component
**Purpose**: Displays individual tasks with actions

**Key Features**:
- Checkbox for completion toggle
- Inline editing mode
- Edit and delete buttons
- Keyboard shortcuts (Enter/Escape)
- Visual feedback for completed state

**Edit Mode Flow**:
1. Click edit button → enters edit mode
2. Title becomes input field with current value
3. Edit the text
4. Press Enter or click checkmark → saves changes
5. Press Escape or click X → cancels and reverts

**Code Example**:
```typescript
const [isEditing, setIsEditing] = useState(false);
const [editTitle, setEditTitle] = useState(task.title);

// Save edited task
const handleSave = () => {
  if (editTitle.trim() && editTitle !== task.title) {
    onEdit(task.id, editTitle.trim());
  }
  setIsEditing(false);
};
```

### TaskFilter Component
**Purpose**: Filters tasks by completion status

**Filter Logic**:
```typescript
const filteredTasks = useMemo(() => {
  switch (filter) {
    case "completed":
      return tasks.filter(task => task.completed);
    case "pending":
      return tasks.filter(task => !task.completed);
    default:
      return tasks; // "all"
  }
}, [tasks, filter]);
```

### TaskList Component
**Purpose**: Renders task list or empty state

**Key Features**:
- Maps over tasks to render TaskItem components
- Shows empty state when no tasks match filter
- Provides helpful message for first-time users

## Styling Approach

### Tailwind CSS + Shadcn UI
The app uses Tailwind CSS for utility-first styling and shadcn/ui for pre-built accessible components.

### Theme Variables (`client/src/index.css`)
Colors are defined as CSS custom properties that automatically adapt to dark/light mode:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 10%;
  --primary: 217 91% 60%;
  /* ... more variables */
}

.dark {
  --background: 0 0% 7%;
  --foreground: 0 0% 98%;
  --primary: 217 91% 60%;
  /* ... more variables */
}
```

### Completed Task Styling
Completed tasks use Tailwind classes for visual distinction:

```typescript
<span className={task.completed ? "line-through opacity-60" : ""}>
  {task.title}
</span>
```

## Testing

The application includes comprehensive end-to-end tests covering:
- Adding, editing, and deleting tasks
- Toggling task completion
- Filtering tasks
- Theme switching
- localStorage persistence
- Page reload persistence

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for future versions:
- Task priorities (high, medium, low)
- Due dates with calendar picker
- Categories/tags
- Search functionality
- Task sorting options
- Backend API integration for multi-device sync
- User authentication
- Task sharing and collaboration

## Learn More

### Technologies Used
- **React**: UI library for building component-based interfaces
- **TypeScript**: Adds static typing to JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and dev server
- **Shadcn UI**: Accessible component library
- **Wouter**: Lightweight routing
- **Lucide React**: Icon library

### Key Concepts Demonstrated
- **React Hooks**: useState, useEffect, useMemo, useContext
- **Component Composition**: Breaking UI into reusable pieces
- **Props & State**: Managing data flow between components
- **Event Handling**: onClick, onChange, onSubmit
- **Conditional Rendering**: Showing different UI based on state
- **Form Handling**: Controlled inputs and validation
- **localStorage API**: Client-side data persistence
- **Context API**: Global theme state management
- **TypeScript Types**: Type safety and better developer experience

## License

This project is open source and available for learning purposes.

## Acknowledgments

Built with modern web development best practices and designed for clarity and ease of understanding.
