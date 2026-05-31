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
            className="mb-10 w-40"
          />

          <p className="font-cover-label text-[9px] font-normal uppercase tracking-[0.32em] text-gold-highlight sm:text-[11px] sm:tracking-[0.45em]">
            WELCOME TO MESS-1
          </p>

          <h2 className="mt-4 font-italiana text-[clamp(1.75rem,7vw,4.6rem)] leading-none text-primary sm:mt-6">
            Flavors of West Africa
          </h2>
        </div>

        <p className="mt-5 w-full max-w-lg font-quote text-base italic leading-[1.6] text-primary/80 sm:mt-8 sm:text-lg sm:leading-[1.7] lg:w-[calc(100%+2.5rem)] lg:max-w-none">
          Our kitchen is helmed by Chef Nduka Nwankwo, drawing inspiration from
          his grandmother&apos;s cherished recipes passed down through
          generations in Lagos. Each dish celebrates the season&apos;s bounty,
          featuring ingredients sourced from local farms, daily market finds,
          and a curated selection of spices.
        </p>

        <div className="mt-8 grid w-full max-w-sm grid-cols-3 gap-4 sm:mt-14 sm:gap-6 lg:w-[calc(100%+2.5rem)] lg:max-w-none">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.top}
              className="border-t border-gold-highlight/35 pt-3 text-center lg:text-left"
            >
              <p className="font-cover-label text-[10px] uppercase tracking-[0.28em] text-gold-highlight">
                {item.top}
              </p>
              <p className="mt-1 font-cover-label text-[10px] uppercase tracking-[0.22em] text-gold-highlight">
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
        <p className="mb-6 font-cover-label text-[9px] font-normal uppercase tracking-[0.32em] text-gold-highlight sm:mb-10 sm:text-[11px] sm:tracking-[0.45em]">
          INDICE — CONTENTS
        </p>

        <div className="flex flex-col gap-4 sm:gap-7">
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
