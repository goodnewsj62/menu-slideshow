import { cn } from "@/utils/cn";

type TextRowProps = {
  index?: string;
  title: string;
  subtitle?: string;
  page: string;
  className?: string;
  primaryColorClass?: "light" | "dark";
  secondaryColorClass?: string;
  variant?: "large" | "normal";
};

export function TextRow({
  index,
  title,
  subtitle,
  page,
  className = "",
  primaryColorClass = "dark",
  secondaryColorClass = "text-gold-highlight",
  variant = "normal",
}: TextRowProps) {
  return (
    <div
      className={cn(
        "flex w-full items-start gap-1.5 md:gap-3",
        className,
        primaryColorClass == "dark" ? "text-primary" : "text-secondary",
      )}
    >
      {index && (
        <span
          className={cn(
            "shrink-0 pt-1 font-italiana text-sm leading-none md:pt-2 md:text-lg",
            secondaryColorClass,
          )}
        >
          {index}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex w-full items-baseline gap-2">
          <span
            className={cn(
              "shrink-0 leading-none font-quote font-medium",
              variant == "large"
                ? "text-lg md:text-3xl"
                : "text-sm md:text-2xl",
            )}
          >
            {title}
          </span>

          <span
            aria-hidden
            className="mx-1 min-w-3 flex-1 translate-y-[-0.15em] bg-repeat-x bg-center md:mx-4 md:min-w-6"
            style={{
              height: "2px",
              backgroundImage: `radial-gradient(circle, var(${primaryColorClass == "dark" ? "--primary" : "--secondary"}) 1px, transparent 1px)`,
              backgroundSize: "6px 2px",
            }}
          />

          <span
            className={cn(
              "shrink-0 font-italiana text-sm leading-none md:text-lg",
              secondaryColorClass,
            )}
          >
            {page}
          </span>
        </div>

        {subtitle ? (
          <p
            className={cn(
              "w-fit font-sans text-[0.625rem] leading-snug md:text-xs md:leading-none",
              primaryColorClass == "dark"
                ? "text-primary/45"
                : "text-secondary/45",

              variant == "large"
                ? "mt-1 ml-0.5 md:mt-3 md:ml-1"
                : "mt-1 md:mt-2",
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
