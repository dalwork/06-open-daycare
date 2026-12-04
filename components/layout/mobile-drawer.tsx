import type { NavId } from "@/config/navigation";
import type { Teacher } from "@/types/teacher";
import { SidebarContent } from "@/components/layout/sidebar-content";

export function MobileDrawer({
  isOpen,
  onClose,
  activeNavId,
  teacher,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeNavId: NavId;
  teacher: Teacher;
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="absolute inset-0 bg-heading/45"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] bg-surface shadow-card"
      >
        <SidebarContent
          activeNavId={activeNavId}
          teacher={teacher}
          onNavigate={onClose}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
