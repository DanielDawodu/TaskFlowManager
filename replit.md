# Task Tracker Application

## Overview

A modern, lightweight task management application built with React and Express. The application provides a clean, distraction-free interface for managing daily tasks with features including task creation, editing, completion tracking, and filtering. Currently uses localStorage for client-side persistence with infrastructure prepared for PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing

**State Management**
- React hooks (useState, useEffect) for local component state
- TanStack Query (React Query) configured for future server state management
- localStorage API for current task persistence

**UI Component System**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design system
- Custom theme system supporting light/dark modes via React Context
- Design philosophy follows Linear/Material Design principles: minimal cognitive load, generous whitespace, clear information hierarchy

**Styling Architecture**
- CSS variables for theme tokens (colors, spacing, shadows)
- Tailwind configuration with custom color scales and border radius values
- Inter font family for typography
- Responsive design with mobile-first approach

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for REST API endpoints
- Vite middleware integration for development hot module replacement
- Custom logging middleware for request/response tracking

**Data Layer**
- Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- Schema definition using drizzle-zod for type-safe validation
- In-memory storage implementation (MemStorage) available as fallback
- Database migrations managed through drizzle-kit

**API Design**
- RESTful endpoint structure with `/api` prefix convention
- JSON request/response format
- Currently unused routes prepared for CRUD operations on tasks

**Current Data Flow**
- Tasks stored in browser localStorage (client-side only)
- Backend storage interface defined but not actively used
- Frontend manages all CRUD operations independently

### Data Schema

**Task Entity**
```typescript
{
  id: string (UUID, auto-generated)
  title: string (required)
  completed: boolean (default: false)
}
```

**Database Configuration**
- PostgreSQL dialect via Neon serverless
- Schema location: `shared/schema.ts`
- Migrations output: `./migrations`
- Connection via `DATABASE_URL` environment variable

### External Dependencies

**UI Component Libraries**
- Radix UI primitives (20+ components: Dialog, Dropdown, Tooltip, etc.)
- Embla Carousel for potential carousel functionality
- Lucide React for icon system
- cmdk for command palette interface
- React Hook Form with Zod resolvers for form validation

**Data & State Management**
- TanStack Query v5 for server state synchronization
- Drizzle ORM v0.39+ for database operations
- Neon Database serverless driver for PostgreSQL connections
- date-fns for date manipulation utilities

**Build & Development Tools**
- Vite with React plugin for fast development
- TypeScript compiler for type checking
- PostCSS with Tailwind CSS and Autoprefixer
- esbuild for server-side bundling
- tsx for TypeScript execution in development

**Session & Authentication (Prepared)**
- connect-pg-simple for PostgreSQL session store (configured but unused)
- Express session middleware infrastructure ready

**Styling & Design System**
- Tailwind CSS with custom configuration
- class-variance-authority for variant-based component styling
- clsx and tailwind-merge for conditional className composition

**Replit Integration**
- @replit/vite-plugin-runtime-error-modal for error overlay
- @replit/vite-plugin-cartographer for code mapping
- @replit/vite-plugin-dev-banner for development indicators