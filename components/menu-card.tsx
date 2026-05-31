import Container from "@/components/container";
import { TextRow } from "@/components/text-row";
import { cn } from "@/utils/cn";
import Image from "next/image";

export type MenuCardItem = {
  title: string;
  subtitle?: string;
  page: string;
};

type MenuCardSharedProps = {
  label?: string;
  title: string;
  description?: string;
  images: string | [string, string];
  primaryColorClass?: "light" | "dark";
  secondaryColorClass?: string;
  backgroundClassName?: string;
  className?: string;
};

type MenuCardSideProps = MenuCardSharedProps & {
  variant: "left" | "right";
  items: MenuCardItem[];
};

type MenuCardCenterProps = MenuCardSharedProps & {
  variant: "center";
  itemsLeft: MenuCardItem[];
  itemsRight: MenuCardItem[];
};

export type MenuCardProps = MenuCardSideProps | MenuCardCenterProps;

type MenuCardImagesProps = {
  images: string | [string, string];
  layout?: "side" | "center";
  className?: string;
};

export function MenuCardImages({
  images,
  layout = "side",
  className,
}: MenuCardImagesProps) {
  const sources = Array.isArray(images) ? images : [images];

  return (
    <div
      className={cn(
        "flex w-full flex-col h-full",
        layout === "center"
          ? "h-full w-full gap-0 lg:w-68"
          : "gap-3 lg:max-w-md",
        className,
      )}
    >
      {sources.map((src, index) => (
        <div
          key={`${src}-${index}`}
          className={cn(
            "relative w-full overflow-hidden",
            layout === "center"
              ? "relative h-full min-h-112 w-full lg:min-h-0"
              : index === 0
                ? "flex-1"
                : "h-[45%]",
          )}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes={
              layout === "center"
                ? "(max-width: 1024px) 100vw, 17rem"
                : "(max-width: 1024px) 100vw, 28rem"
            }
            className="object-cover h-full"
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
  MenuCardSharedProps,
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

function MenuCardSide({
  label,
  title,
  description,
  items,
  images,
  variant,
  primaryColorClass = "dark",
  secondaryColorClass = "text-gold-highlight",
  backgroundClassName = "bg-secondary",
  className,
}: MenuCardSideProps) {
  const content = (
    <div className="flex flex-col justify-center flex-1">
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
    </div>
  );

  const visuals = (
    <div className="min-w-[48%]">
      <MenuCardImages images={images} layout="side" className="mx-auto" />
    </div>
  );

  return (
    <section className={backgroundClassName}>
      <Container
        className={cn(
          "flex min-h-screen  px-8 py-14 sm:px-12 lg:py-20",
          className,
        )}
      >
        {variant === "left" ? (
          <>
            {visuals}
            {content}
          </>
        ) : (
          <>
            {content}
            {visuals}
          </>
        )}
      </Container>
    </section>
  );
}

function MenuCardCenter({
  label,
  title,
  description,
  itemsLeft,
  itemsRight,
  images,
  primaryColorClass = "light",
  secondaryColorClass = "text-secondary/90",
  backgroundClassName = "bg-orange-bg",
  className,
}: MenuCardCenterProps) {
  return (
    <section className={backgroundClassName}>
      <Container
        className={cn(
          "relative flex min-h-screen flex-col px-8 py-14 sm:px-12 lg:py-20",
          className,
        )}
      >
        <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-68 -translate-x-1/2 lg:block">
          <MenuCardImages
            images={images}
            layout="center"
            className="h-full w-full"
          />
        </div>

        <div className="relative z-10 grid w-full flex-1 grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8">
          <div className="lg:col-start-1 lg:row-start-1">
            <MenuCardHeader
              label={label}
              title={title}
              description={description}
              primaryColorClass={primaryColorClass}
              secondaryColorClass={secondaryColorClass}
            />
          </div>

          <div className="lg:col-start-1 lg:row-start-2">
            <MenuCardList
              items={itemsLeft}
              primaryColorClass={primaryColorClass}
              secondaryColorClass={secondaryColorClass}
            />
          </div>

          <div
            aria-hidden
            className="hidden lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:block lg:w-68"
          />

          <div className="lg:col-start-3 lg:row-start-2">
            <MenuCardList
              items={itemsRight}
              primaryColorClass={primaryColorClass}
              secondaryColorClass={secondaryColorClass}
            />
          </div>
        </div>

        <div className="relative z-10 min-h-112 w-full lg:hidden">
          <MenuCardImages
            images={images}
            layout="center"
            className="h-full w-full"
          />
        </div>
      </Container>
    </section>
  );
}

export function MenuCard(props: MenuCardProps) {
  if (props.variant === "center") {
    return <MenuCardCenter {...props} />;
  }

  return <MenuCardSide {...props} />;
}
