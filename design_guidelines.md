# Task Tracker Design Guidelines

## Design Approach

**Selected Framework:** Design System Approach - Drawing from Linear and Material Design principles  
**Rationale:** Task management apps prioritize clarity, efficiency, and usability over visual flair. The interface should feel fast, organized, and distraction-free.

**Core Principles:**
- Information hierarchy through typography and spacing, not color
- Generous whitespace for cognitive breathing room
- Instant feedback for all interactions
- Minimal cognitive load through clear labeling and grouping

---

## Typography System

**Font Stack:** Inter or Work Sans via Google Fonts CDN

**Hierarchy:**
- App Title/Header: text-2xl font-semibold tracking-tight
- Task Counter Stats: text-sm font-medium
- Task Title (Normal): text-base font-normal
- Task Title (Editing): text-base font-normal
- Filter Buttons: text-sm font-medium
- Input Placeholder: text-base font-normal
- Button Text: text-sm font-medium

---

## Layout System

**Spacing Scale:** Use Tailwind units of 2, 3, 4, 6, 8, and 12 consistently
- Component padding: p-4 or p-6
- Section spacing: space-y-6 or space-y-8
- Card gaps: gap-3 or gap-4
- Input/button padding: px-4 py-3

**Container Structure:**
```
- Main container: max-w-2xl mx-auto px-4 py-8 md:py-12
- Card/panel wrapper: rounded-lg border p-6 space-y-6
- Task list container: space-y-2
- Header stats: flex justify-between items-center
```

---

## Component Library

### Header Component
- App title on left, theme toggle on right (flex justify-between)
- Stats row below: "Total: X tasks • Completed: Y"
- Subtle bottom border or divider
- Padding: pb-6 mb-8

### Task Input Form
- Single-line input with generous padding (h-12)
- "Add Task" button on the right (inline or below on mobile)
- Input: rounded-md border focus:ring-2 transition
- Button: rounded-md px-6 py-3 font-medium

### Filter Controls
- Horizontal button group: "All" | "Completed" | "Pending"
- Active filter has subtle background treatment
- Even spacing between buttons (gap-2)
- rounded-md for each button

### Task Item Card
- Each task: flex items-center justify-between
- Checkbox (left) + Title (center, flex-1) + Actions (right)
- Padding: px-4 py-3
- Rounded corners: rounded-md
- Border or subtle background
- Hover state: subtle scale or background shift

**Task States:**
- Normal: Regular text
- Completed: line-through opacity-60
- Editing: Input field replaces title text

### Action Buttons
- Edit: Pencil icon (Heroicons: PencilIcon)
- Delete: Trash icon (Heroicons: TrashIcon)
- Icon buttons: p-2 rounded-md hover:bg-subtle
- Icon size: w-4 h-4 or w-5 h-5

### Empty State
- Center-aligned message when no tasks
- Icon above text (Heroicons: ClipboardDocumentListIcon)
- Text: "No tasks yet. Add one above!"
- Subtle opacity treatment

### Theme Toggle
- Sun/Moon icon (Heroicons: SunIcon, MoonIcon)
- Icon button in header
- Smooth transition between modes

---

## Interaction Patterns

**Task Completion:**
- Click checkbox to toggle
- Smooth opacity transition (transition-all duration-200)
- Strike-through animates in

**Editing Flow:**
- Click Edit icon → Title becomes input field
- Save/Cancel buttons appear inline
- Focus input automatically
- Save on Enter, cancel on Escape

**Adding Tasks:**
- Focus input on page load
- Clear input after successful add
- Brief success feedback (optional subtle flash)

**Filtering:**
- Instant filter without page reload
- Smooth list transition (animate presence)
- Maintain scroll position

---

## Animations

Use sparingly and purposefully:
- Task add/remove: Slide and fade (duration-200)
- Checkbox toggle: Subtle scale (scale-105)
- Completed state: Opacity transition
- No distracting scroll animations or unnecessary flourishes

---

## Dark/Light Mode Specifications

**Implementation:**
- Use Tailwind's dark mode class strategy
- Toggle persists to localStorage
- Smooth transition between modes (transition-colors duration-200)

**Contrast Requirements:**
- Text maintains WCAG AA standards in both modes
- Interactive elements remain clearly visible
- Border/divider visibility in both modes

---

## Accessibility

- All interactive elements keyboard navigable (Tab order)
- Checkbox native input with proper labels
- Focus indicators on all interactive elements (ring-2)
- ARIA labels for icon-only buttons
- Sufficient contrast ratios in both themes
- Form labels properly associated with inputs

---

## Icons

**Library:** Heroicons (outline style) via CDN

**Required Icons:**
- PencilIcon (edit)
- TrashIcon (delete)
- SunIcon (light mode)
- MoonIcon (dark mode)
- ClipboardDocumentListIcon (empty state)
- CheckCircleIcon (optional, for completed tasks)

---

## Layout Behavior

**Desktop (lg+):**
- Centered container (max-w-2xl)
- All controls inline where possible
- Comfortable spacing (py-12)

**Mobile:**
- Full-width container with px-4
- Stack controls vertically as needed
- Reduced spacing (py-6)
- Touch-friendly targets (min 44px height)