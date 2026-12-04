import type { ReactNode } from "react";

import { MegaphoneIcon } from "@/components/ui/icons";

export type AvatarSize = "sm" | "md" | "lg";

type AvatarProps =
  | { variant: "teacher" | "child"; size: AvatarSize; initial: string }
  | { variant: "announcement"; size: AvatarSize; icon: ReactNode };

const sizeClasses: Record<AvatarSize, string> = {
  sm: "h-[38px] w-[38px] text-base",
  md: "h-10 w-10 text-base",
  lg: "h-11 w-11 text-[17px]",
};

const variantClasses = {
  teacher: "bg-avatar-teacher-background text-surface",
  child: "bg-avatar-child-background text-avatar-child-text",
  announcement: "bg-badge-announcement-background text-badge-announcement-text",
} as const;

export function Avatar(props: AvatarProps) {
  const { variant, size } = props;

  return (
    <div
      className={`flex flex-none items-center justify-center rounded-pill font-display font-semibold ${sizeClasses[size]} ${variantClasses[variant]}`}
      aria-hidden="true"
    >
      {variant === "announcement" ? (
        props.icon ?? <MegaphoneIcon className="h-5 w-5" />
      ) : (
        props.initial
      )}
    </div>
  );
}
