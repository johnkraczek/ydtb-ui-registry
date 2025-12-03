import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { FloatingGradient } from "."

const meta: Meta<typeof FloatingGradient> = {
  title: "YDTB/FloatingGradient",
  component: FloatingGradient,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    className: {
      control: "text",
      description: "Additional CSS classes to apply to the component",
    },
    children: {
      control: "text",
      description: "Content to display inside the floating gradient container",
    },
  },
  args: {
    children: "Hello World",
  },
} satisfies Meta<typeof FloatingGradient>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Welcome</h2>
        <p className="text-muted-foreground">This is a beautiful floating gradient background</p>
      </div>
    ),
  },
}

export const CustomContent: Story = {
  args: {
    children: (
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">Feature Card</h3>
        <p className="text-sm opacity-80">Beautiful animated gradients bring your UI to life</p>
        <button className="mt-4 rounded bg-primary px-4 py-2 text-primary-foreground">
          Get Started
        </button>
      </div>
    ),
  },
}

export const WithCustomClass: Story = {
  args: {
    className: "max-w-md",
    children: (
      <div>
        <h3 className="text-lg font-medium">Custom Size</h3>
        <p className="text-sm text-muted-foreground">This example shows a custom width</p>
      </div>
    ),
  },
}

export const Simple: Story = {
  args: {
    children: <p className="text-lg font-medium">Simple Content</p>,
  },
}

export const Empty: Story = {
  args: {
    children: <div className="text-3xl">✨</div>,
  },
}