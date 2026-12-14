import { 
  Clock, 
  Package, 
  ShoppingCart, 
  MapPin, 
  Sparkles, 
  FolderKanban, 
  Warehouse, 
  Cpu, 
  Box, 
  Globe, 
  HelpCircle,
  type LucideProps,
} from "lucide-react";
import React from "react";

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Clock,
  Package,
  ShoppingCart,
  MapPin,
  Sparkles,
  FolderKanban,
  Warehouse,
  Cpu,
  Box,
  Globe
};

export function getIconComponent(iconName: string): React.ComponentType<LucideProps> {
  const Icon = iconMap[iconName];
  return Icon || HelpCircle;
}

/**
 * Renders a Lucide icon by name without dynamic component binding in callers.
 */
export function DynamicIcon({
  iconName,
  ...props
}: LucideProps & { iconName: string }) {
  const Icon = getIconComponent(iconName);
  return React.createElement(Icon, props);
}
