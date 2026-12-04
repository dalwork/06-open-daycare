import type { FeedHeaderData } from "@/types/feed";

export function FeedHeader({ header }: { header: FeedHeaderData }) {
  return (
    <div className="mb-6">
      <div className="mb-1 text-[12.5px] font-extrabold tracking-[.8px] text-accent-strong">
        {header.organizationName.toUpperCase()} · {header.roomName.toUpperCase()}
      </div>
      <h1 className="m-0 font-display text-[30px] font-semibold text-heading">
        {header.greeting}
      </h1>
      <p className="mt-[5px] mb-0 text-[14.5px] text-muted">
        {header.childCount} niños · {header.dateLabel}
      </p>
    </div>
  );
}
