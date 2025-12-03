"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface FloatingGradientProps extends React.ComponentProps<"div"> {
  children: React.ReactNode
}

const FloatingGradient = React.forwardRef<HTMLDivElement, FloatingGradientProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="floating-gradient"
        className={cn(
          "relative h-96 w-full overflow-hidden rounded-2xl border bg-card",
          className
        )}
        {...props}
      >
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          className="absolute h-96 w-96 rounded-full bg-gradient-to-r from-blue-500 to-slate-500 opacity-20 blur-3xl"
          style={{ top: "10%", left: "10%" }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          className="absolute h-96 w-96 rounded-full bg-gradient-to-r from-pink-500 to-red-500 opacity-20 blur-3xl"
          style={{ bottom: "10%", right: "10%" }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -100, 0],
            scale: [1, 1.1, 1],
          }}
          className="absolute h-96 w-96 rounded-full bg-gradient-to-r from-green-500 to-cyan-500 opacity-20 blur-3xl"
          style={{ top: "50%", left: "50%" }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="text-center">{children}</div>
        </div>
      </div>
    )
  }
)
FloatingGradient.displayName = "FloatingGradient"

export { FloatingGradient }