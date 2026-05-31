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

  return (
    <div className={cn("flex h-full w-full flex-col gap-3", className)}>
      {sources.map((src, index) => (
        <div
          key={`${src}-${index}`}
          className={cn(
            "relative w-full overflow-hidden",
            index === 0 ? "flex-1" : "h-[45%]",
          )}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 1024px) 100vw, 28rem"
            className="h-full object-cover"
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
    <div className="mb-10 max-w-xl">
      <p
        className={cn(
          "font-cover-label text-[11px] font-normal uppercase tracking-[0.35em]",
          secondaryColorClass,
        )}
      >
        {label}
      </p>

      <h2
        className={cn(
          "mt-4 font-italiana text-[clamp(2.75rem,5vw,5rem)] leading-none",
          primaryColorClass === "dark" ? "text-primary" : "text-secondary",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-4 max-w-md font-quote text-lg italic leading-[1.65]",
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
    <div className={cn("flex flex-col gap-7", className)}>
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

export function MenuCardContent({
  label,
  title,
  description,
  items,
  primaryColorClass = "dark",
  secondaryColorClass = "text-gold-highlight",
  backgroundClassName = "bg-secondary",
  className,
}: MenuCardContentProps) {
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
      <MenuCardList
        items={items}
        primaryColorClass={primaryColorClass}
        secondaryColorClass={secondaryColorClass}
      />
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
      className={className}
    >
      <div className="flex h-full w-full flex-col">
        <MenuCardImages images={images} className="mx-auto h-full max-w-md" />
      </div>
    </MenuPageShell>
  );
}
