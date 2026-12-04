import type { ComponentType } from "react";

import {
  BellIcon,
  ChildrenIcon,
  HomeIcon,
  type IconProps,
  UserIcon,
} from "@/components/ui/icons";

export type NavId = "feed" | "children" | "notices" | "account";

export interface NavItem {
  id: NavId;
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
  isAvailable: boolean;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { id: "feed", label: "Feed", href: "/", icon: HomeIcon, isAvailable: true },
  { id: "children", label: "Niños", href: "/ninos", icon: ChildrenIcon, isAvailable: false },
  { id: "notices", label: "Avisos", href: "/avisos", icon: BellIcon, isAvailable: false },
  { id: "account", label: "Mi cuenta", href: "/mi-cuenta", icon: UserIcon, isAvailable: false },
];
