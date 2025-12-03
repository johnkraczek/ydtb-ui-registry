# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a shadcn/ui Storybook registry system that combines three core functionalities:
- **Component Registry**: shadcn/ui components with installation commands via `npx shadcn@latest add`
- **Storybook Documentation**: Interactive component documentation and testing
- **Custom Addon**: Copy-to-clipboard functionality for installation commands

## Essential Commands

### Development
```bash
# Start Storybook development server (port 6006)
bun run start

# Start Next.js development server
bun run dev

# Watch registry build during development
bun run registry:dev
```

### Building & Testing
```bash
# Build entire project (addon + registry + Next.js + Storybook)
bun run build

# Build registry only
bun run registry:build

# Run all tests
bun run test

# Run specific test suites
bun run test:unit          # Unit tests
bun run test:storybook      # Storybook browser tests
bun run storybook:test       # Playwright Storybook tests
```

### Quality Assurance
```bash
bun run lint                 # ESLint check
bun run type-check          # TypeScript type checking
bun run format:write         # Prettier formatting
```

## Architecture Overview

### Component Structure
```
registry/ydtb/[component-name]/        # Custom components (your creations)
├── [component-name].tsx           # Main component implementation
├── [component-name].stories.tsx   # Storybook stories
├── index.ts                       # Component exports
└── [component-name].css           # Optional custom styles

components/ui/                         # Official shadcn/ui components
registry/ui/                           # Official shadcn/ui stories
```

### Key Systems Integration

1. **Custom Copy-to-Clipboard Addon** (`.storybook/addons/storybook-copy-shadcn/`)
   - Generates installation commands for each component
   - Supports multiple package managers (npm, bun, pnpm, yarn)
   - Uses portal rendering to avoid UI clipping
   - Automatically extracts component names from story structure

2. **Registry Build System** (shadcn CLI)
   - Generates installable component JSON files in `public/v2/r/`
   - Handles component dependencies automatically
   - Uses `component.json` configuration for metadata

3. **Storybook Integration**
   - Stories serve dual purpose: documentation + component discovery
   - Auto-generated installation commands via addon
   - Browser testing with Playwright integration

## Component Development Patterns

### New Component Workflow
Follow the documented process in `.claude/instructions/New-Component.md` which includes:
1. Component implementation using shadcn/ui patterns
2. Storybook stories with proper meta configuration
3. Registry configuration with dependencies
4. Testing validation across all systems

### Essential shadcn/ui Patterns
- **Function components** (not `React.forwardRef`)
- **Data-slot attributes** for component identification
- **`React.ComponentProps`** extension for prop typing
- **`cn()` utility** for class merging
- **CSS variables** for theming
- **`cva()`** for variant systems with accessibility
- **Storybook meta configuration** with `satisfies Meta<typeof Component>`

### Import Conventions
```tsx
// ✅ Required for registry build
import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"

// ❌ Never use relative paths in registry components
import { Button } from "../ui/button"
```

### Registry Dependencies
```json
{
  "registryDependencies": ["button", "card"],  // Other shadcn/ui components
  "dependencies": ["lucide-react", "zod"]       // External npm packages
}
```

## Storybook Conventions

### Story Structure Template
```tsx
import type { Meta, StoryObj } from "@storybook/react"
import { Component } from "@/components/ui/component"

const meta: Meta<typeof Component> = {
  title: "YDTB/Component",  // Use YDTB prefix for custom components
  component: Component,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["default", "destructive", "outline", "secondary", "ghost", "link"] },
  },
  args: {
    variant: "default",
    size: "default",
    children: "Hello World",
  },
} satisfies Meta<typeof Component>;
```

### Required Stories
- `Default`: Basic component usage
- Variant stories for each component state/size
- Interactive components need `play` functions with `userEvent` and `expect`
- Use JSDoc comments for documentation (see existing Button stories)

## Testing Strategy

### Multi-Layer Testing
1. **Unit Tests**: Component logic and utilities (`test:unit`)
2. **Storybook Tests**: Browser-based interaction testing (`test:storybook`)
3. **Visual Tests**: Stories serve as visual regression tests
4. **Accessibility Tests**: a11y addon configured for accessibility checking
5. **Registry Tests**: Verify component installation via shadcn CLI

### Before Completing Tasks
Always run: `bun run lint && bun run type-check`

## Custom Addon Development

The copy-to-clipboard addon in `.storybook/addons/storybook-copy-shadcn/`:
- Extracts component names from story IDs (pattern: `ydtb-[component-name]-story`)
- Generates installation commands with your registry URL
- Supports package manager selection with localStorage persistence
- Uses React portals to avoid UI clipping issues

To rebuild after changes: `cd .storybook/addons/storybook-copy-shadcn && bun run build`

## Registry Configuration

### Global Registry Setup
- Output: `public/v2/r/[component-name].json` files
- Build command: `shadcn build -o ./public/v2/r`
- URL pattern: `https://your-registry-url/registry/ydtb/[component-name]`

### Component Registration
Each component needs `component.json` with:
- File paths and types
- Registry dependencies (other components)
- npm dependencies (external packages)
- shadcn configuration schema compliance

## Important Development Notes

- **Always use `@/` imports** in registry components (required for build system)
- **Maintain consistency** with existing shadcn/ui patterns and story structure
- **Test interactivity** for components with state changes using Storybook play functions
- **Registry dependencies** must be correctly typed (registry vs npm dependencies)
- **Component naming** follows kebab-case for directories, PascalCase for components
- **Custom components** go in `registry/ydtb/` to separate from official shadcn/ui components

The build process is automated: `prebuild` script handles addon building, then main build processes registry, Next.js, and Storybook in sequence.