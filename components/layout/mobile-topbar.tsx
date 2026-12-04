import { LogoLink } from "@/components/layout/logo";

export function MobileTopbar({
  isDrawerOpen,
  onOpenDrawer,
}: {
  isDrawerOpen: boolean;
  onOpenDrawer: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-surface py-3 pr-4 pl-3 lg:hidden">
      <LogoLink />
      <button
        type="button"
        id="mobile-menu-button"
        onClick={onOpenDrawer}
        aria-label="Abrir menú"
        aria-expanded={isDrawerOpen}
        aria-controls="mobile-drawer"
        className="flex h-10 w-10 flex-none items-center justify-center rounded-nav bg-page-background text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        <svg
          className="h-5 w-5"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>
    </header>
  );
}
