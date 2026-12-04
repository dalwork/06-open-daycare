export type PostKind = "achievement" | "activity" | "announcement";

export type PostAuthor =
  | { kind: "child"; name: string; initial: string }
  | { kind: "announcement"; name: string; icon: "megaphone" };

export interface FeedPost {
  id: string;
  author: PostAuthor;
  kind: PostKind;
  timeLabel: string;
  publishedByLabel: string;
  audienceLabel: string;
  message: string;
  likeCount: number;
  commentCount: number;
  photoPlaceholder?: { label: string };
}

export interface FeedHeaderData {
  organizationName: string;
  roomName: string;
  greeting: string;
  childCount: number;
  dateLabel: string;
}

export interface FeedData {
  header: FeedHeaderData;
  posts: FeedPost[];
}
