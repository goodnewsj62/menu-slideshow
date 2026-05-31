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
        "flex w-full items-start gap-3 text-primary",
        className,
        primaryColorClass == "dark" ? "text-primary" : "text-secondary",
      )}
    >
      {index && (
        <span
          className={cn(
            "shrink-0 pt-2 font-italiana text-lg leading-none",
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
              variant == "large" ? "text-3xl" : "text-2xl",
            )}
          >
            {title}
          </span>

          <span
            aria-hidden
            className="mx-4 min-w-6 flex-1 translate-y-[-0.15em] bg-repeat-x bg-center"
            style={{
              height: "2px",
              backgroundImage: `radial-gradient(circle, var(${primaryColorClass == "dark" ? "--primary" : "--secondary"}) 1px, transparent 1px)`,
              backgroundSize: "6px 2px",
            }}
          />

          <span
            className={cn(
              "shrink-0 font-italiana text-lg leading-none text-gold-highlight",
              secondaryColorClass,
            )}
          >
            {page}
          </span>
        </div>

        {subtitle ? (
          <p
            className={cn(
              "font-sans text-xs leading-none w-fit",
              primaryColorClass == "dark"
                ? "text-primary/45"
                : "text-secondary/45",

              variant == "large" ? "mt-3 ml-1" : "mt-2",
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
