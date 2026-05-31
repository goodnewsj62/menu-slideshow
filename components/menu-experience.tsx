"use client";

import { CoverLanding } from "@/components/cover";
import { MenuFlipBook } from "@/components/menu-flip-book";
import { cn } from "@/utils/cn";
import { useCallback, useEffect, useState, type ReactNode } from "react";

type MenuExperienceProps = {
  children: ReactNode;
};

export function MenuExperience({ children }: MenuExperienceProps) {
  const [flipbookReady, setFlipbookReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    void import("react-pageflip").then(() => {
      setFlipbookReady(true);
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    root.classList.toggle("menu-locked", revealed);
    body.classList.toggle("menu-locked", revealed);

    return () => {
      root.classList.remove("menu-locked");
      body.classList.remove("menu-locked");
    };
  }, [revealed]);

  const handleViewMenu = useCallback(() => {
    if (!flipbookReady) {
      return;
    }

    setRevealed(true);
  }, [flipbookReady]);

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#1a1a1a]">
      {flipbookReady && (
        <div
          className={cn(
            "fixed inset-0 z-10 flex items-center justify-center overflow-hidden p-1 sm:p-2",
            revealed ? "pointer-events-auto" : "pointer-events-none",
          )}
          aria-hidden={!revealed}
        >
          <MenuFlipBook>{children}</MenuFlipBook>
        </div>
      )}

      <div
        className={cn(
          "fixed inset-0 z-20 will-change-[opacity]",
          "transition-opacity duration-700 ease-in-out",
          revealed ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <CoverLanding
          onViewMenu={handleViewMenu}
          ready={flipbookReady}
        />
      </div>
    </div>
  );
}
