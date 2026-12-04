import type { Teacher } from "@/types/teacher";
import { Avatar } from "@/components/ui/avatar";
import { CameraIcon } from "@/components/ui/icons";

export function FeedComposer({ teacher }: { teacher: Teacher }) {
  return (
    <span
      aria-disabled="true"
      className="mb-6 flex items-center gap-3.5 rounded-composer border border-border bg-surface px-[18px] py-3.5 shadow-composer"
    >
      <Avatar variant="teacher" size="md" initial={teacher.initial} />
      <span className="flex-1 text-[15px] text-subtle">Compartí un momento…</span>
      <span className="flex h-[38px] w-[38px] items-center justify-center rounded-nav bg-accent-soft text-accent">
        <CameraIcon className="h-[19px] w-[19px]" />
      </span>
    </span>
  );
}
