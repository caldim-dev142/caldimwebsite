"use client";

import React from "react";
import { Button, ButtonProps, ButtonVariant, ButtonSize, ButtonIconName } from "@/components/ui/Button";

export type { ButtonVariant, ButtonSize, ButtonIconName };

export interface CircularRevealButtonProps extends Omit<ButtonProps, "icon"> {
  icon?: "arrow" | "chevron" | "none" | ButtonIconName | React.ReactNode;
}

/**
 * CircularRevealButton - Standardized interactive button with circular expanding color reveal.
 * Backwards-compatible wrapper delegating to @/components/ui/Button.
 */
export const CircularRevealButton: React.FC<CircularRevealButtonProps> = (props) => {
  return <Button {...props} />;
};

export default CircularRevealButton;
