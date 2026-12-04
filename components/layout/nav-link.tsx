import Link from "next/link";

import type { NavItem } from "@/config/navigation";

export function NavLink({
  navItem,
  isActive,
  onNavigate,
}: {
  navItem: NavItem;
  isActive: boolean;
  onNavigate?: () => void;
}) {
  const Icon = navItem.icon;
  const className = `flex items-center gap-3 rounded-nav px-3 py-[11px] text-[14.5px] ${
    isActive
      ? "bg-accent-soft font-extrabold text-accent-strong"
      : "font-semibold text-nav"
  }`;

  if (!navItem.isAvailable) {
    return (
      <span className={className} aria-disabled="true">
        <Icon className="h-[19px] w-[19px]" />
        {navItem.label}
      </span>
    );
  }

  return (
    <Link
      href={navItem.href}
      className={`${className} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface`}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
    >
      <Icon className="h-[19px] w-[19px]" />
      {navItem.label}
    </Link>
  );
}
