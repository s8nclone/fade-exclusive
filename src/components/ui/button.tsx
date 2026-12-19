import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group/btn relative isolate inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden whitespace-nowrap text-sm font-medium transition-[color,border-color,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] before:absolute before:inset-0 before:-z-10 before:translate-y-[101%] before:transition-transform before:duration-500 before:ease-[cubic-bezier(.16,1,.3,1)] hover:before:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 min-h-[44px] px-6 py-2.5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground before:bg-accent",
        accent: "bg-accent text-accent-foreground before:bg-primary",
        outline:
          "border border-foreground/30 bg-transparent text-foreground before:bg-foreground hover:border-foreground hover:text-background",
        secondary: "bg-surface text-foreground before:bg-foreground hover:text-background",
        ghost: "bg-transparent text-foreground before:bg-surface",
        destructive: "bg-destructive text-destructive-foreground before:bg-foreground",
        link: "min-h-0 px-0 py-0 text-foreground before:hidden underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-[44px] px-6 py-2.5",
        sm: "min-h-[38px] px-4 py-1.5 text-xs",
        lg: "min-h-[56px] px-9 py-3.5 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        data-magnetic={size === "icon" || variant === "link" ? undefined : ""}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
