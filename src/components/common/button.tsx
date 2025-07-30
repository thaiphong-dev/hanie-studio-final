import {
  Button as MuiButton,
  ButtonProps as MuiButtonProps,
} from "@mui/material";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outlined"
  | "secondary"
  | "ghost"
  | "link";
type ButtonSize = "default" | "small" | "large" | "icon";

export interface ButtonProps extends Omit<MuiButtonProps, "variant" | "size"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const getVariantClasses = (variant: ButtonVariant) => {
  switch (variant) {
    case "default":
      return "bg-accent text-accent-foreground shadow hover:bg-accent/90";
    case "destructive":
      return "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90";
    case "outlined":
      return "border-2 border-accent bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground";
    case "secondary":
      return "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80";
    case "ghost":
      return "hover:bg-accent hover:text-accent-foreground";
    case "link":
      return "underline-offset-4 hover:underline";
    default:
      return "bg-accent text-accent-foreground shadow hover:bg-accent/90";
  }
};

const getSizeClasses = (size: ButtonSize) => {
  switch (size) {
    case "default":
      return "px-4 py-3";
    case "small":
      return "rounded-lg px-4 py-2 text-xs";
    case "large":
      return "rounded-lg px-6 py-3";
    case "icon":
      return "h-9 w-9";
    default:
      return "";
  }
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseClasses =
      "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:text-accent-foreground/50";
    const variantClasses = getVariantClasses(variant);
    const sizeClasses = getSizeClasses(size);

    return (
      <MuiButton
        className={cn(baseClasses, variantClasses, sizeClasses, className)}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
