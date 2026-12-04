"use client";

import { useCallback, useEffect, useState } from "react";

import type { NavId } from "@/config/navigation";
import { currentTeacher } from "@/data/current-teacher";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { MobileTopbar } from "@/components/layout/mobile-topbar";
import { Sidebar } from "@/components/layout/sidebar";

const activeNavId: NavId = "feed";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const closeDrawer = useCallback(({ restoreFocus = true } = {}) => {
    setIsDrawerOpen(false);

    if (restoreFocus) {
      const trigger = document.getElementById("mobile-menu-button");
      if (trigger instanceof HTMLElement && trigger.offsetParent !== null) {
        trigger.focus();
      }
    }
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isDrawerOpen, closeDrawer]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const handleBreakpointChange = () => {
      if (desktopQuery.matches) {
        closeDrawer({ restoreFocus: false });
      }
    };

    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [closeDrawer]);

  return (
    <div className="flex min-h-screen bg-page-background text-heading lg:h-screen">
      <Sidebar activeNavId={activeNavId} teacher={currentTeacher} />

      <div className="flex min-w-0 flex-1 flex-col lg:min-h-0">
        <MobileTopbar
          isDrawerOpen={isDrawerOpen}
          onOpenDrawer={() => setIsDrawerOpen(true)}
        />
        <main className="min-w-0 flex-1 lg:min-h-0 lg:overflow-y-auto">{children}</main>
      </div>

      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        activeNavId={activeNavId}
        teacher={currentTeacher}
      />
    </div>
  );
}
