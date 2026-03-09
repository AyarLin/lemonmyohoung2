# Project Overview

This is a React + Vite + TypeScript frontend application migrated from Lovable to Replit. It uses Tailwind CSS with shadcn/ui components.

## Architecture

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS + shadcn/ui (Radix UI primitives)
- **Routing**: React Router DOM v6
- **State/Data**: TanStack React Query
- **Forms**: React Hook Form + Zod validation

## Structure

- `src/` - Application source code
  - `App.tsx` - Root application component with routing
  - `components/` - Reusable UI components (shadcn/ui + custom)
  - `hooks/` - Custom React hooks
  - `lib/` - Utility functions
  - `pages/` - Page-level components
- `public/` - Static assets

## Development

The app runs on port 5000 via `npm run dev`.

## Key Configuration Changes (Lovable → Replit)

- `vite.config.ts`: Updated server host to `0.0.0.0` and port to `5000` (Replit standard)
- Removed `lovable-tagger` dependency usage from vite config (dev-only Lovable tool)
- `bun.lock`: Converted from binary (`bun.lockb`) to text format
