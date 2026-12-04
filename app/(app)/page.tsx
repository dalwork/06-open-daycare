import { currentTeacher } from "@/data/current-teacher";
import { feedData } from "@/data/feed";
import { FeedComposer } from "@/components/feed/feed-composer";
import { FeedHeader } from "@/components/feed/feed-header";
import { PostCard } from "@/components/feed/post-card";
import { PageContainer } from "@/components/layout/page-container";
import { SectionDivider } from "@/components/ui/section-divider";

export default function Home() {
  return (
    <PageContainer>
      <FeedHeader header={feedData.header} />
      <FeedComposer teacher={currentTeacher} />
      <SectionDivider label="PUBLICADO HOY" />
      <div className="flex flex-col gap-4">
        {feedData.posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </PageContainer>
  );
}
