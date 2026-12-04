import type { NavId } from "@/config/navigation";
import type { Teacher } from "@/types/teacher";
import { SidebarContent } from "@/components/layout/sidebar-content";

export function Sidebar({
  activeNavId,
  teacher,
}: {
  activeNavId: NavId;
  teacher: Teacher;
}) {
  return (
    <aside className="sticky top-0 hidden h-screen w-[248px] flex-none flex-col border-r border-border bg-surface lg:flex">
      <SidebarContent activeNavId={activeNavId} teacher={teacher} />
    </aside>
  );
}
