import { MenuPageShell } from "@/components/menu-page-shell";
import { TextRow } from "@/components/text-row";
import { cn } from "@/utils/cn";
import Image from "next/image";

export type MenuCardItem = {
  title: string;
  subtitle?: string;
  page: string;
};

type MenuCardContentProps = {
  label?: string;
  title: string;
  description?: string;
  items: MenuCardItem[];
  secondaryItems?: MenuCardItem[];
  primaryColorClass?: "light" | "dark";
  secondaryColorClass?: string;
  backgroundClassName?: string;
  className?: string;
};

type MenuCardImagesPageProps = {
  images: string | [string, string];
  backgroundClassName?: string;
  className?: string;
};

type MenuCardImagesProps = {
  images: string | [string, string];
  className?: string;
};

export function MenuCardImages({ images, className }: MenuCardImagesProps) {
  const sources = Array.isArray(images) ? images : [images];
  const isSingle = sources.length === 1;

  return (
    <div
      className={cn(
        "flex h-full min-h-0 w-full flex-col gap-2.5 sm:gap-3",
        className,
      )}
    >
      {sources.map((src, index) => (
        <div
          key={`${src}-${index}`}
          className={cn(
            "relative min-h-0 w-full overflow-hidden",
            isSingle ? "h-full flex-1" : index === 0 ? "flex-[3]" : "flex-[2]",
          )}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 36rem"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function MenuCardHeader({
  label = "EVERY MEAL IS PREPARED FRESH",
  title,
  description,
  primaryColorClass = "dark",
  secondaryColorClass = "text-gold-highlight",
}: Pick<
  MenuCardContentProps,
  | "label"
  | "title"
  | "description"
  | "primaryColorClass"
  | "secondaryColorClass"
>) {
  return (
    <div className="mb-3 max-w-xl md:mb-8 lg:mb-10">
      <p
        className={cn(
          "font-cover-label text-[8px] font-normal uppercase tracking-[0.22em] md:text-[11px] md:tracking-[0.35em]",
          secondaryColorClass,
        )}
      >
        {label}
      </p>

      <h2
        className={cn(
          "mt-1 font-italiana text-[clamp(1.375rem,5.5vw,5rem)] leading-none md:mt-4",
          primaryColorClass === "dark" ? "text-primary" : "text-secondary",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-1 max-w-md font-quote text-xs italic leading-[1.45] md:mt-4 md:text-lg md:leading-[1.65]",
            primaryColorClass === "dark"
              ? "text-primary/70"
              : "text-secondary/75",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

function MenuCardList({
  items,
  primaryColorClass,
  secondaryColorClass,
  className,
}: {
  items: MenuCardItem[];
  primaryColorClass?: "light" | "dark";
  secondaryColorClass?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5 md:gap-4", className)}>
      {items.map((item) => (
        <TextRow
          key={`${item.title}-${item.page}`}
          title={item.title}
          subtitle={item.subtitle}
          page={item.page}
          primaryColorClass={primaryColorClass}
          secondaryColorClass={secondaryColorClass}
        />
      ))}
    </div>
  );
}

type MenuCardContentPropsWithColumns = MenuCardContentProps;

export function MenuCardContent({
  label,
  title,
  description,
  items,
  secondaryItems,
  primaryColorClass = "dark",
  secondaryColorClass = "text-gold-highlight",
  backgroundClassName = "bg-secondary",
  className,
}: MenuCardContentPropsWithColumns) {
  return (
    <MenuPageShell
      backgroundClassName={backgroundClassName}
      className={className}
    >
      <MenuCardHeader
        label={label}
        title={title}
        description={description}
        primaryColorClass={primaryColorClass}
        secondaryColorClass={secondaryColorClass}
      />
      {secondaryItems ? (
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-x-2 md:gap-x-5 lg:gap-x-8">
          <MenuCardList
            items={items}
            primaryColorClass={primaryColorClass}
            secondaryColorClass={secondaryColorClass}
            className="gap-1.5 md:gap-3"
          />
          <MenuCardList
            items={secondaryItems}
            primaryColorClass={primaryColorClass}
            secondaryColorClass={secondaryColorClass}
            className="gap-1.5 md:gap-3"
          />
        </div>
      ) : (
        <MenuCardList
          items={items}
          primaryColorClass={primaryColorClass}
          secondaryColorClass={secondaryColorClass}
        />
      )}
    </MenuPageShell>
  );
}

export function MenuCardImagesPage({
  images,
  backgroundClassName = "bg-secondary",
  className,
}: MenuCardImagesPageProps) {
  return (
    <MenuPageShell
      backgroundClassName={backgroundClassName}
      className={cn("justify-stretch px-5 py-8 sm:px-8 sm:py-10", className)}
    >
      <div className="flex h-full min-h-0 w-full flex-col">
        <MenuCardImages
          images={images}
          className="mx-auto h-full w-full max-w-lg sm:max-w-xl"
        />
      </div>
    </MenuPageShell>
  );
}
