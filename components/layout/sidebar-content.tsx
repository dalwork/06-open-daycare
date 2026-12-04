import { PRIMARY_NAV, type NavId } from "@/config/navigation";
import type { Teacher } from "@/types/teacher";
import { Avatar } from "@/components/ui/avatar";
import { CloseIcon, LogoutIcon, PlusIcon } from "@/components/ui/icons";
import { LogoLink } from "@/components/layout/logo";
import { NavLink } from "@/components/layout/nav-link";

export function SidebarContent({
  activeNavId,
  teacher,
  onNavigate,
  onClose,
}: {
  activeNavId: NavId;
  teacher: Teacher;
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  return (
    <div className="flex h-full flex-col px-4 py-6">
      <div className="relative px-2 pt-1 pb-[22px]">
        <LogoLink />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Cerrar menú"
            className="absolute top-0 right-0 flex h-8 w-8 items-center justify-center rounded-nav bg-page-background text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      <span
        className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-cta bg-linear-to-b from-cta-start to-cta-end p-3 text-[14.5px] font-extrabold text-surface shadow-cta"
        aria-disabled="true"
      >
        <PlusIcon className="h-[17px] w-[17px]" />
        Nueva publicación
      </span>

      <nav className="flex flex-1 flex-col gap-1" aria-label="Navegación principal">
        {PRIMARY_NAV.map((navItem) => (
          <NavLink
            key={navItem.id}
            navItem={navItem}
            isActive={navItem.id === activeNavId}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className="mt-2.5 border-t border-border pt-3.5">
        <div className="flex items-center gap-[11px] px-2 py-1.5">
          <Avatar variant="teacher" size="sm" initial={teacher.initial} />
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-extrabold text-heading">{teacher.fullName}</div>
            <div className="text-[12px] text-subtle">{teacher.roleLabel}</div>
          </div>
          <span
            aria-disabled="true"
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            className="flex h-8 w-8 flex-none items-center justify-center rounded-nav bg-page-background text-muted"
          >
            <LogoutIcon className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}
