import Container from "@/components/container";
import Image from "next/image";
import type { ReactNode } from "react";

type CoverContentProps = {
  footerExtra?: ReactNode;
};

function CoverContent({ footerExtra }: CoverContentProps) {
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8 text-center sm:gap-12 lg:gap-16">
      <div className="flex flex-col items-center gap-4 sm:gap-6">
        <Image
          src="/logo.png"
          alt="M Restaurant"
          width={148}
          height={148}
          priority
          className="h-auto w-20 animate-[cover-fade-in_0.9s_ease-out_both] [animation-fill-mode:both] sm:w-24 lg:w-30"
        />

        <p className="font-cover-label text-[9px] font-normal uppercase tracking-[4px] text-gold-highlight animate-[cover-fade-in_0.9s_ease-out_0.12s_both] [animation-fill-mode:both] sm:text-[10px] sm:tracking-[6px] md:text-[11px] md:tracking-[7.7px]">
          A LA CARTE · NIGERIAN DISHES
        </p>
      </div>

      <div className="flex flex-col items-center gap-2 sm:gap-3">
        <h1 className="font-italiana text-4xl leading-none animate-[cover-fade-in_0.9s_ease-out_0.22s_both] [animation-fill-mode:both] sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl">
          Mess I – Menu
        </h1>

        <Image
          src="/flourish.svg"
          alt=""
          width={320}
          height={24}
          aria-hidden
          className="w-[min(12rem,60vw)] animate-[cover-fade-in_0.9s_ease-out_0.32s_both] [animation-fill-mode:both] sm:w-[min(15rem,65vw)] md:w-[min(18rem,72vw)]"
          style={{
            filter:
              "brightness(0) saturate(100%) invert(93%) sepia(12%) saturate(420%) hue-rotate(358deg) brightness(103%) contrast(92%)",
          }}
        />
      </div>

      <blockquote className="max-w-[26rem] px-2 font-quote text-base italic leading-[1.65] animate-[cover-fade-in_0.9s_ease-out_0.42s_both] [animation-fill-mode:both] sm:px-0 sm:text-lg lg:text-xl">
        &ldquo;A culinary journey through Nigeria — from the bustling markets of
        Lagos to your plate.&rdquo;
      </blockquote>

      <div className="flex flex-col items-center gap-4 sm:gap-6">
        {footerExtra}

        <footer className="max-w-[18rem] font-cover-label text-[0.5625rem] uppercase leading-relaxed tracking-[0.24em] text-gold-highlight animate-[cover-fade-in_0.9s_ease-out_0.52s_both] [animation-fill-mode:both] sm:max-w-none sm:text-[0.625rem] sm:tracking-[0.32em]">
          EST · MMXVI&nbsp;&nbsp;◆&nbsp;&nbsp;ALL YEAR ROUND · MENU&nbsp;&nbsp;◆
          &nbsp;&nbsp;2026
        </footer>
      </div>
    </div>
  );
}

type CoverLandingProps = {
  onViewMenu: () => void;
  ready?: boolean;
};

export function CoverLanding({ onViewMenu, ready = true }: CoverLandingProps) {
  return (
    <section className="flex h-dvh w-full flex-col bg-[#2d3e2d] text-[#f4ecd8]">
      <Container className="relative flex h-full flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <CoverContent
          footerExtra={
            <div className="flex flex-col items-center gap-3 animate-[cover-fade-in_0.9s_ease-out_0.58s_both] [animation-fill-mode:both]">
              <button
                type="button"
                onClick={onViewMenu}
                disabled={!ready}
                className="pointer-events-auto cursor-pointer border border-gold-highlight bg-gold-highlight/10 px-10 py-3.5 font-cover-label text-[0.6875rem] uppercase tracking-[0.32em] text-gold-highlight transition-[background-color,color,opacity] hover:bg-gold-highlight hover:text-[#2d3e2d] disabled:cursor-wait disabled:opacity-60"
              >
                {ready ? "View Menu" : "Loading…"}
              </button>
              <p className="font-cover-label text-[0.625rem] uppercase tracking-[0.28em] text-[#f4ecd8]/50">
                Open the menu
              </p>
            </div>
          }
        />
      </Container>
    </section>
  );
}

export function Cover() {
  return (
    <section className="relative h-full bg-[#2d3e2d] text-[#f4ecd8]">
      <Container className="relative flex h-full flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
        <CoverContent />
      </Container>
      <p
        className="pointer-events-none absolute inset-x-0 bottom-8 text-center font-cover-label text-[0.625rem] uppercase tracking-[0.28em] text-[#f4ecd8]/35"
        aria-hidden
      >
        Turn the page →
      </p>
    </section>
  );
}
