import Container from "@/components/container";
import Image from "next/image";

const goldFlourishFilter =
  "brightness(0) saturate(100%) invert(71%) sepia(28%) saturate(749%) hue-rotate(359deg) brightness(89%) contrast(89%)";

export function MenuBack() {
  return (
    <section className="relative h-full bg-[#2d3e2d] text-[#f4ecd8]">
      <div
        className="pointer-events-none absolute inset-2.5 border border-gold-highlight sm:inset-3.5"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-[0.8125rem] border border-gold-highlight/85 sm:inset-[1.125rem]"
        aria-hidden
      />

      <Container className="relative flex h-full flex-col items-center justify-center px-3 py-8 sm:px-5 sm:py-10 md:px-8 md:py-12 lg:py-14">
        <div className="flex w-full max-w-2xl flex-col items-center gap-5 text-center sm:gap-7 md:gap-9 lg:gap-11">
          <div className="flex flex-col items-center gap-4 sm:gap-5">
            <Image
              src="/logo.png"
              alt="M Restaurant"
              width={148}
              height={148}
              className="h-auto w-20 sm:w-24 lg:w-28"
            />

            <Image
              src="/flourish.svg"
              alt=""
              width={320}
              height={24}
              aria-hidden
              className="w-[min(11rem,55vw)] sm:w-[min(14rem,60vw)]"
              style={{ filter: goldFlourishFilter }}
            />
          </div>

          <div className="flex flex-col items-center gap-4 sm:gap-5">
            <h2 className="font-italiana text-4xl leading-none sm:text-5xl md:text-6xl lg:text-7xl">
              Thank you
            </h2>

            <p className="max-w-md px-1 font-quote text-base italic leading-[1.7] text-[#f4ecd8]/90 sm:px-0 sm:text-lg lg:max-w-lg">
              We are honoured to share our table with you today. Until we meet
              again — Gracias, Arigato, Thank you, Imeela, Na gode, O se, Merci
            </p>
          </div>

          <div className="grid w-full max-w-xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-4 lg:max-w-2xl lg:gap-6">
            <div className="flex flex-col items-center gap-2">
              <p className="font-cover-label text-[0.5625rem] uppercase tracking-[0.32em] text-gold-highlight sm:text-[0.625rem]">
                Address
              </p>
              <p className="font-quote text-sm leading-relaxed sm:text-[0.9375rem]">
                5th Avenue, A close
                <br />
                Festac Town. Lagos
              </p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-cover-label text-[0.5625rem] uppercase tracking-[0.32em] text-gold-highlight sm:text-[0.625rem]">
                Reservations
              </p>
              <p className="font-quote text-sm leading-relaxed sm:text-[0.9375rem]">
                +234 803 838 6667
              </p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-cover-label text-[0.5625rem] uppercase tracking-[0.32em] text-gold-highlight sm:text-[0.625rem]">
                Hours
              </p>
              <p className="font-quote text-sm leading-relaxed sm:text-[0.9375rem]">
                Mon – Sun • 9:00 –
                <br />
                23:00
              </p>
            </div>
          </div>

          <footer className="font-cover-label text-[0.5625rem] uppercase tracking-[0.42em] text-gold-highlight sm:text-[0.625rem] sm:tracking-[0.48em]">
            Mess 1 Restaurant
          </footer>
        </div>
      </Container>
    </section>
  );
}
