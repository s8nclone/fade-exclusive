import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex min-h-[52px] w-full rounded-none border-0 border-b border-foreground/25 bg-transparent px-0 py-2 text-base text-foreground placeholder:text-muted-foreground/70 transition-[border-color,box-shadow] duration-300 hover:border-foreground/60 focus-visible:border-foreground focus-visible:shadow-[0_1px_0_0_var(--color-foreground)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
