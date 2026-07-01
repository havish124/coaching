import {
  BookOpen,
  ListChecks,
  ChatCircleDots,
  VideoCamera,
  ChartLineUp,
  SlidersHorizontal,
} from "@phosphor-icons/react/dist/ssr";
import type { IconProps } from "@phosphor-icons/react";
import type { FeatureItem } from "@/lib/features-data";

const iconMap: Record<FeatureItem["icon"], React.ComponentType<IconProps>> = {
  BookOpen,
  ListChecks,
  ChatCircleDots,
  VideoCamera,
  ChartLineUp,
  SlidersHorizontal,
};

export function FeatureIcon({
  icon,
  ...props
}: { icon: FeatureItem["icon"] } & IconProps) {
  const Icon = iconMap[icon];
  return <Icon {...props} />;
}
