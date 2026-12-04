import type { FeedPost } from "@/types/feed";
import { Avatar } from "@/components/ui/avatar";
import { CommentIcon, HeartIcon, MegaphoneIcon } from "@/components/ui/icons";
import { PhotoPlaceholder } from "@/components/feed/photo-placeholder";
import { PostBadge } from "@/components/feed/post-badge";

export function PostCard({ post }: { post: FeedPost }) {
  return (
    <article className="rounded-card border border-border bg-surface px-[22px] py-5 shadow-card">
      <div className="mb-3.5 flex items-center gap-3">
        {post.author.kind === "child" ? (
          <Avatar variant="child" size="lg" initial={post.author.initial} />
        ) : (
          <Avatar
            variant="announcement"
            size="lg"
            icon={<MegaphoneIcon className="h-5 w-5" />}
          />
        )}

        <div className="flex-1">
          <div className="font-display text-[16.5px] font-semibold text-heading">
            {post.author.name}
          </div>
          <div className="text-[12.5px] text-subtle">
            {post.timeLabel} · {post.publishedByLabel}
          </div>
        </div>

        <PostBadge kind={post.kind} />
      </div>

      <div className="mb-2.5 text-[12.5px] text-subtle">Para: {post.audienceLabel}</div>

      <p className="m-0 text-[15.5px] leading-[1.55] text-body">{post.message}</p>

      {post.photoPlaceholder && (
        <PhotoPlaceholder label={post.photoPlaceholder.label} />
      )}

      <div className="mt-4 flex items-center gap-[18px] border-t border-border-subtle pt-3.5">
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-accent">
          <HeartIcon className="h-[19px] w-[19px]" />
          {post.likeCount}
        </span>
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-muted">
          <CommentIcon className="h-[18px] w-[18px]" />
          {post.commentCount}
        </span>
        <span className="flex-1" />
        <span aria-disabled="true" className="text-[14px] font-extrabold text-link">
          Editar
        </span>
      </div>
    </article>
  );
}
