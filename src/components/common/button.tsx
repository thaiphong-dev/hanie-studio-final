import {
  Button as MuiButton,
  ButtonProps as MuiButtonProps,
} from "@mui/material";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "default" | "small" | "large" | "icon";

export interface ButtonProps extends Omit<MuiButtonProps, "variant" | "size"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const getVariantClasses = (variant: ButtonVariant) => {
  switch (variant) {
    case "primary":
      return "bg-accent text-white border-2 border-accent shadow-lg hover:bg-accent/90 hover:scale-[1.02] transition-all duration-300 focus:ring-2 focus:ring-accent focus:ring-offset-2";
    case "secondary":
      return "bg-white text-accent border-2 border-accent shadow-lg hover:bg-accent hover:text-white hover:scale-[1.02] transition-all duration-300 focus:ring-2 focus:ring-accent focus:ring-offset-2";
    default:
      return "bg-accent text-white border-2 border-accent shadow-lg hover:bg-accent/90 hover:scale-[1.02] transition-all duration-300 focus:ring-2 focus:ring-accent focus:ring-offset-2";
  }
};

const getSizeClasses = (size: ButtonSize) => {
  switch (size) {
    case "default":
      return "h-12 px-6 text-base font-semibold rounded-2xl";
    case "small":
      return "h-10 px-4 text-sm font-medium rounded-xl";
    case "large":
      return "h-14 px-8 text-lg font-bold rounded-2xl";
    case "icon":
      return "h-10 w-10 rounded-xl";
    default:
      return "h-12 px-6 text-base font-semibold rounded-2xl";
  }
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center font-montserrat transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 disabled:border-accent/30";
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
