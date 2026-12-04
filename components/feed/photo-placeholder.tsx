import { PhotoIcon } from "@/components/ui/icons";

export function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <span
      aria-disabled="true"
      className="mt-3.5 flex h-[200px] flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-photo-placeholder-border bg-photo-placeholder-background text-photo-placeholder-text"
    >
      <PhotoIcon className="h-[30px] w-[30px]" />
      <span className="text-[13.5px]">{label}</span>
    </span>
  );
}
