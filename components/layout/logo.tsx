import Link from "next/link";

import { brand } from "@/config/brand";
import { SunIcon } from "@/components/ui/icons";

export function Logo() {
  return (
    <span className="flex items-center gap-[11px]">
      <span className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-nav bg-linear-[155deg] from-brand-start to-brand-end text-surface">
        <SunIcon className="h-[21px] w-[21px]" />
      </span>
      <span>
        <span className="block font-display text-[17px] leading-none font-semibold text-heading">
          {brand.name}
        </span>
        <span className="mt-0.5 block text-[11.5px] text-subtle">{brand.roomName}</span>
      </span>
    </span>
  );
}

export function LogoLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Ir al feed" className={`inline-flex ${className}`}>
      <Logo />
    </Link>
  );
}
