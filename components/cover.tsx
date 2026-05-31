import Container from "@/components/container";
import Image from "next/image";

export function Cover() {
  return (
    <section className="h-full bg-[#2d3e2d] text-[#f4ecd8]">
      <Container className="relative flex h-full flex-col items-center justify-center px-6 py-16">
        <div className="flex w-full max-w-lg flex-col gap-16 items-center text-center">
          <div className="flex flex-col items-center gap-6">
            <Image
              src="/logo.png"
              alt="M Restaurant"
              width={148}
              height={148}
              priority
              className="h-auto w-30 animate-[cover-fade-in_0.9s_ease-out_both] [animation-fill-mode:both]"
            />

            <p className="text-gold-highlight  font-cover-label text-[11px] font-normal uppercase tracking-[7.7px] animate-[cover-fade-in_0.9s_ease-out_0.12s_both] [animation-fill-mode:both]">
              A LA CARTE · NIGERIAN DISHES
            </p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <h1 className="font-italiana text-9xl text-nowrap leading-none   animate-[cover-fade-in_0.9s_ease-out_0.22s_both] [animation-fill-mode:both]">
              Mess I – Menu
            </h1>

            <Image
              src="/flourish.svg"
              alt=""
              width={320}
              height={24}
              aria-hidden
              className=" w-[min(18rem,72vw)] animate-[cover-fade-in_0.9s_ease-out_0.32s_both] [animation-fill-mode:both]"
              style={{
                filter:
                  "brightness(0) saturate(100%) invert(93%) sepia(12%) saturate(420%) hue-rotate(358deg) brightness(103%) contrast(92%)",
              }}
            />
          </div>

          <blockquote className="max-w-[26rem] font-quote text-xl italic leading-[1.65] animate-[cover-fade-in_0.9s_ease-out_0.42s_both] [animation-fill-mode:both]">
            &ldquo;A culinary journey through Nigeria — from the bustling
            markets of Lagos to your plate.&rdquo;
          </blockquote>

          <footer className="text-gold-highlight font-cover-label text-[0.625rem] uppercase tracking-[0.32em] animate-[cover-fade-in_0.9s_ease-out_0.52s_both] [animation-fill-mode:both]">
            EST · MMXVI&nbsp;&nbsp;◆&nbsp;&nbsp;ALL YEAR ROUND ·
            MENU&nbsp;&nbsp;◆&nbsp;&nbsp;2026
          </footer>
        </div>
      </Container>
    </section>
  );
}
