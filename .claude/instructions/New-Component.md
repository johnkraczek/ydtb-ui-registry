# New Component Integration Process

This guide outlines the complete process for creating custom components that integrate seamlessly with shadcn/ui, Storybook, and your component registry.

## Overview

A new component requires integration across three interconnected systems:

1. **Component Development** - shadcn/ui patterns and TypeScript interfaces
2. **Storybook Integration** - Documentation, testing, and context mocking
3. **Registry Configuration** - Installable components with dependencies

## Quick Start Checklist

For each new component, you must complete:

- [ ] **Component Files**: `.tsx`, `.stories.tsx`, `index.ts`, optional `.css`
- [ ] **shadcn/ui Patterns**: Forward refs, `cn()` utility, CSS variables
- [ ] **Storybook Stories**: Default story + variants with proper decorators
- [ ] **Registry Config**: `component.json` with files and dependencies
- [ ] **Registry Registry**: Add component to main `registry.json` file
- [ ] **Registry Build**: Verify component appears in `public/v2/r/`
- [ ] **Copy Command**: Test copy-to-clipboard functionality

## 1. Component Development

### File Structure
```
registry/ydtb/[component-name]/
├── [component-name].tsx      # Main component
├── index.ts                  # Clean exports
├── [component-name].stories.tsx  # Storybook stories
└── [component-name].css      # Custom styles (optional)
```

### Component Template
```bash
mkdir -p registry/ydtb/[component-name]
cd registry/ydtb/[component-name]
```

**Main Component (`[component-name].tsx`):**
```tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Define variants using cva for consistent theming
const [componentName]Variants = cva(
  "focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 text-white",
        outline: "bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 border shadow-xs",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function [ComponentName]({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof [componentName]Variants>) {
  return (
    <div
      data-slot="[component-name]"
      className={cn([componentName]Variants({ variant, size }), className)}
      {...props}
    />
  );
}

export { [ComponentName], [componentName]Variants };
```

**Index File (`index.ts`):**
```tsx
export { [ComponentName] } from "./[component-name]"
```

## 2. Storybook Integration

### Story File Structure
```tsx
import type { Meta, StoryObj } from "@storybook/react"
import { [ComponentName] } from "."

const meta: Meta<typeof [ComponentName]> = {
  title: "YDTB/[ComponentName]",
  component: [ComponentName],
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon", "icon-sm", "icon-lg"],
    },
  },
  args: {
    variant: "default",
    size: "default",
    children: "Hello World",
  },
} satisfies Meta<typeof [ComponentName]>;

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {};

export const Outline: Story = {
  args: {
    variant: "outline",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
};

export const Ghost: Story = {
  args: {
    variant: "ghost",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
  },
};

export const Icon: Story = {
  args: {
    variant: "secondary",
    size: "icon",
    children: "★",
  },
};
```

### Using Decorators for Context

For components that require context providers, use decorators:

```tsx
// Example for theme provider
const meta: Meta<typeof ThemedComponent> = {
  title: "YDTB/ThemedComponent",
  component: ThemedComponent,
  decorators: [
    (Story) => (
      <ThemeProvider>
        <Story />
      </ThemeProvider>
    ),
  ],
}

// Example for form context
const meta: Meta<typeof FormComponent> = {
  title: "YDTB/FormComponent",
  component: FormComponent,
  decorators: [
    (Story) => (
      <FormProvider>
        <form onSubmit={(e) => e.preventDefault()}>
          <Story />
        </form>
      </FormProvider>
    ),
  ],
}
```

## 3. Registry Configuration

### Component Registry (`component.json`)
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  },
  "files": [
    {
      "path": "registry/ydtb/[component-name]/[component-name].tsx",
      "type": "components:custom"
    },
    {
      "path": "registry/ydtb/[component-name]/index.ts",
      "type": "components:custom"
    }
  ],
  "registryDependencies": [
    // List other components this depends on
    "button",
    "card"
  ],
  "dependencies": [
    // List npm packages this requires
    "class-variance-authority",
    "lucide-react"
  ]
}
```

### Dependencies

**Official shadcn/ui components:**
```json
"registryDependencies": ["button", "card", "input"]
```

**Your custom components:**
```json
"registryDependencies": ["ydtb/user-profile-card"]
```

**Mixed dependencies:**
```json
"registryDependencies": [
  "button",
  "card",
  "ydtb/base-component"
]
```

### Adding Component to Main Registry (`registry.json`)

After creating the `component.json` file, you must add your component to the main `registry.json` file in the project root:

```json
{
  "name": "[component-name]",
  "type": "registry:component",
  "title": "[Component Title]",
  "description": "[Brief description of component functionality]",
  "categories": ["ui", "[category1]", "[category2]"],
  "author": "Lloyd Richards <lloyd.d.richards@gmail.com>",
  "registryDependencies": [
    // List other components this depends on
    "button",
    "card"
  ],
  "dependencies": [
    // List npm packages this requires
    "lucide-react",
    "framer-motion"
  ],
  "files": [
    {
      "path": "registry/ydtb/[component-name]/[component-name].tsx",
      "target": "components/[category]/[component-name].tsx",
      "type": "registry:component"
    },
    {
      "path": "registry/ydtb/[component-name]/index.ts",
      "target": "components/[category]/index.ts",
      "type": "registry:component"
    },
    {
      "path": "registry/ydtb/[component-name]/[component-name].stories.tsx",
      "type": "registry:component"
    }
  ]
}
```

**Steps:**
1. Open `registry.json` in the project root
2. Add the component entry to the `items` array
3. Follow the same pattern as existing entries
4. Ensure dependencies match those in `component.json`
5. Include all three files: main component, index, and stories

**Important:**
- `name`: Use kebab-case with `-story` suffix (e.g., `floating-gradient-story`)
- `title`: Use PascalCase without `-story` suffix (e.g., `Floating Gradient`)
- `categories`: Include "ui" plus relevant tags
- `dependencies`: Must match external npm packages from `component.json`
- `registryDependencies`: Must match shadcn components from `component.json`

**⚠️ Critical Naming Convention:**
- The copy-to-clipboard addon automatically adds `-story` to component names extracted from Storybook titles
- All registry components **must** follow the pattern: `[component-name]-story`
- Example: Storybook title "YDTB/FloatingGradient" → Registry name "floating-gradient-story"
- This ensures the installation command generated by the addon works correctly

**📁 Component Installation Directory:**
- Use the `target` property in `registry.json` to specify where components should be installed
- Organize components into logical folders: `components/ui/`, `components/background/`, `components/forms/`, etc.
- Default: `components/[component-name].tsx` (root components folder)
- Example: FloatingGradient should install to `components/background/floating-gradient.tsx`

## 4. Testing & Validation

### Registry Build Test
```bash
# Build registry
bun run registry:build

# Check output
ls public/v2/r/[component-name].json
```

### Storybook Test
```bash
# Run Storybook
bun run storybook

# Verify:
# - Component appears in sidebar
# - Stories render correctly
# - Copy button shows correct command
```

### Installation Test
```bash
# Test in separate project
npx shadcn@latest add https://your-registry-url/registry/ydtb/[component-name]
```

### Copy Command Test
1. Open Storybook
2. Navigate to component story
3. Click copy button in toolbar
4. Verify command: `npx shadcn@latest add https://your-registry-url/registry/ydtb/[component-name]`

## 5. Advanced Examples

### Component with Dependencies
```tsx
// registry/ydtb/user-profile-card/user-profile-card.tsx
import * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/registry/ui/avatar"
import { Button } from "@/registry/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/registry/ui/card"
import { cn } from "@/lib/utils"

interface UserProfileCardProps {
  className?: string
  user: {
    name: string
    email: string
    avatar?: string
  }
  onEdit?: () => void
}

export const UserProfileCard = React.forwardRef<HTMLDivElement, UserProfileCardProps>(
  ({ className, user, onEdit, ...props }, ref) => {
    return (
      <Card ref={ref} className={cn("w-full max-w-sm", className)} {...props}>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar>
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle>{user.name}</CardTitle>
            <CardDescription>{user.email}</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            User profile information and activity details.
          </p>
        </CardContent>
        <CardFooter>
          <Button onClick={onEdit} className="w-full">
            Edit Profile
          </Button>
        </CardFooter>
      </Card>
    )
  }
)

UserProfileCard.displayName = "UserProfileCard"
```

```json
// registry/ydtb/user-profile-card/component.json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "files": [
    {
      "path": "registry/ydtb/user-profile-card/user-profile-card.tsx",
      "type": "components:custom"
    },
    {
      "path": "registry/ydtb/user-profile-card/index.ts",
      "type": "components:custom"
    }
  ],
  "registryDependencies": [
    "avatar",
    "button",
    "card"
  ]
}
```

## 6. Common Issues & Solutions

### Component not appearing in Storybook
- Check `.stories.tsx` file extension
- Verify proper export in meta configuration
- Ensure component is properly imported

### Copy command shows wrong component name
- Verify directory name matches component name
- Check story ID follows naming pattern: `ydtb-[component-name]-story`

### Registry build fails
- Check for missing dependencies in `component.json`
- Verify component exports in `index.ts`
- Ensure no circular imports

### Installation command doesn't work
- Verify registry URL is correct
- Check `component.json` configuration
- Ensure component is properly built

### ⚠️ Registry naming mismatch (Most Common Issue)
**Error**: "The item at http://localhost:3000/registry/component-story was not found"

**Solution**: The registry name must match what the copy-to-clipboard addon generates:
- Storybook title: "YDTB/FloatingGradient"
- Addon converts to: "floating-gradient-story"
- Registry entry must use: `"name": "floating-gradient-story"`

**Quick Fix**: Always add `-story` suffix to your registry component names

## 7. shadcn/ui Pattern Guidelines

### Essential Patterns
1. **Function components** (not forwardRef) following shadcn/ui conventions
2. **`data-slot` attributes** for component identification
3. **`React.ComponentProps` extension** for prop typing
4. **`cn()` utility** for class merging and overrides
5. **CSS variables** for theming, not hard-coded colors
6. **`cva()`** for variant systems with comprehensive focus/accessibility classes
7. **Radix UI primitives** when available
8. **Accessibility first** with proper ARIA attributes and focus styles

### Import Conventions
```tsx
// ✅ Correct
import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"

// ❌ Incorrect (relative paths)
import { Button } from "../ui/button"
```

### Class Naming
```tsx
// ✅ Use CSS variables for theming
className={cn(
  "inline-flex items-center justify-center",
  "ring-offset-background transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  className
)}

// ❌ Hard-coded colors
className="bg-blue-500 text-white"
```

## 8. Build Process

### Automated Build
Your `package.json` already includes the build process:

```json
{
  "scripts": {
    "prebuild": "cd .storybook/addons/storybook-copy-shadcn && bun install && bun run build",
    "build": "next build && bun run storybook:build",
    "registry:build": "shadcn build -o ./public/v2/r",
    "registry:dev": "shadcn build -o ./public/v2/r --watch"
  }
}
```

### Build Order
1. **Addon Build** (automatic via prebuild)
2. **Registry Build** (automatic via main build)
3. **Next.js Build**
4. **Storybook Build**

### Output Locations
- **Registry**: `public/v2/r/[component-name].json`
- **Storybook**: `public/storybook/`
- **Next.js**: `.next/`

## 9. Quality Checklist

### Code Quality
- [ ] Component follows shadcn/ui patterns
- [ ] Proper TypeScript interfaces
- [ ] No unused imports
- [ ] Accessibility attributes included
- [ ] Responsive design considerations

### Storybook Quality
- [ ] Default story included
- [ ] Multiple variants demonstrated
- [ ] Props documentation complete
- [ ] Interactive controls work
- [ ] Stories render without errors

### Registry Quality
- [ ] Component builds successfully
- [ ] Dependencies properly declared
- [ ] Installation command works
- [ ] Component appears in registry listing
- [ ] Copy-to-clipboard functionality works

### Integration Quality
- [ ] Component renders correctly in consuming project
- [ ] All props work as expected
- [ ] Styles apply correctly
- [ ] Dependencies install automatically

This process ensures your custom components integrate seamlessly with the shadcn/ui ecosystem while providing excellent documentation and installation experience through Storybook and your component registry.