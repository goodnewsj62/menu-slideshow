import { MenuPageShell } from "@/components/menu-page-shell";
import { TextRow } from "@/components/text-row";
import Image from "next/image";

const MENU_ITEMS = [
  { index: "i.", title: "Welcome", subtitle: "Welcome", page: "01" },
  {
    index: "ii.",
    title: "Rice & Pastas",
    subtitle: "Varieties of rice",
    page: "02",
  },
  {
    index: "iii.",
    title: "Soups",
    subtitle: "Our soup specialities",
    page: "03",
  },
  {
    index: "iv.",
    title: "Swallow",
    subtitle: "A Culinary Journey",
    page: "04",
  },
  {
    index: "v.",
    title: "Proteins",
    subtitle: "Local Proteins",
    page: "05",
  },
  {
    index: "vi.",
    title: "Sauces",
    subtitle: "Local and intercontinental sauces",
    page: "06",
  },
  {
    index: "vii.",
    title: "Grills",
    subtitle: "Grilled proteins",
    page: "07",
  },
  {
    index: "viii.",
    title: "Combos",
    subtitle: "Yam, Beans and plantains",
    page: "08",
  },
  {
    index: "ix.",
    title: "Extras",
    subtitle: "Heart's delight",
    page: "09",
  },
] as const;

const HIGHLIGHTS = [
  { top: "SLOW", bottom: "FOOD CERTIFIED" },
  { top: "LOCAL", bottom: "FARM SOURCED" },
  { top: "HAND", bottom: "MADE DAILY" },
] as const;

export function IntroductionWelcome() {
  return (
    <MenuPageShell backgroundClassName="bg-secondary">
      <div className="mx-auto flex w-full flex-col items-center text-center lg:items-start lg:text-left">
        <div className="flex w-full max-w-md flex-col items-center lg:items-start">
          <Image
            src="/olive-branch.png"
            alt=""
            width={320}
            height={24}
            aria-hidden
            className="mb-6 w-28 md:mb-10 md:w-40"
          />

          <p className="font-cover-label text-[8px] font-normal uppercase tracking-[0.28em] text-gold-highlight md:text-[11px] md:tracking-[0.45em]">
            WELCOME TO MESS-1
          </p>

          <h2 className="mt-2 font-italiana text-[clamp(1.375rem,5.5vw,4.6rem)] leading-none text-primary md:mt-6">
            Flavors of West Africa
          </h2>
        </div>

        <p className="mt-3 w-full max-w-lg font-quote text-sm italic leading-[1.5] text-primary/80 md:mt-8 md:text-lg md:leading-[1.7] lg:w-[calc(100%+2.5rem)] lg:max-w-none">
          Our kitchen is helmed by Chef Nduka Nwankwo, drawing inspiration from
          his grandmother&apos;s cherished recipes passed down through
          generations in Lagos. Each dish celebrates the season&apos;s bounty,
          featuring ingredients sourced from local farms, daily market finds,
          and a curated selection of spices.
        </p>

        <div className="mt-5 grid w-full max-w-sm grid-cols-3 gap-3 md:mt-14 md:gap-6 lg:w-[calc(100%+2.5rem)] lg:max-w-none">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.top}
              className="border-t border-gold-highlight/35 pt-2 text-center md:pt-3 lg:text-left"
            >
              <p className="font-cover-label text-[8px] uppercase tracking-[0.22em] text-gold-highlight md:text-[10px] md:tracking-[0.28em]">
                {item.top}
              </p>
              <p className="mt-0.5 font-cover-label text-[8px] uppercase tracking-[0.18em] text-gold-highlight md:mt-1 md:text-[10px] md:tracking-[0.22em]">
                {item.bottom}
              </p>
            </div>
          ))}
        </div>
      </div>
    </MenuPageShell>
  );
}

export function IntroductionContents() {
  return (
    <MenuPageShell backgroundClassName="bg-secondary">
      <div className="mx-auto flex w-full max-w-lg flex-col">
        <p className="mb-3 font-cover-label text-[8px] font-normal uppercase tracking-[0.28em] text-gold-highlight md:mb-10 md:text-[11px] md:tracking-[0.45em]">
          INDICE — CONTENTS
        </p>

        <div className="flex flex-col gap-2 md:gap-7">
          {MENU_ITEMS.map((item) => (
            <TextRow
              key={item.page}
              index={item.index}
              title={item.title}
              subtitle={item.subtitle}
              page={item.page}
              variant="large"
            />
          ))}
        </div>
      </div>
    </MenuPageShell>
  );
}
