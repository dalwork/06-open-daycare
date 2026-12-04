import type { PostKind } from "@/types/feed";

const badgeByKind: Record<
  PostKind,
  { label: string; container: string; dot: string; text: string }
> = {
  achievement: {
    label: "LOGRO",
    container: "bg-badge-achievement-background",
    dot: "bg-badge-achievement-text",
    text: "text-badge-achievement-text",
  },
  activity: {
    label: "ACTIVIDAD",
    container: "bg-badge-activity-background",
    dot: "bg-badge-activity-text",
    text: "text-badge-activity-text",
  },
  announcement: {
    label: "ANUNCIO",
    container: "bg-badge-announcement-background",
    dot: "bg-badge-announcement-text",
    text: "text-badge-announcement-text",
  },
};

export function PostBadge({ kind }: { kind: PostKind }) {
  const badge = badgeByKind[kind];

  return (
    <div
      className={`flex items-center gap-[7px] rounded-pill px-3 py-1.5 ${badge.container}`}
    >
      <span className={`h-2 w-2 rounded-pill ${badge.dot}`} />
      <span className={`text-[12px] font-extrabold tracking-[.5px] ${badge.text}`}>
        {badge.label}
      </span>
    </div>
  );
}
