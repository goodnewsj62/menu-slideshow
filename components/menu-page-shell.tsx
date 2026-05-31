import Container from "@/components/container";
import { cn } from "@/utils/cn";
import { PropsWithChildren } from "react";

type MenuPageShellProps = PropsWithChildren<{
  backgroundClassName: string;
  className?: string;
}>;

export function MenuPageShell({
  backgroundClassName,
  className,
  children,
}: MenuPageShellProps) {
  return (
    <section className={cn("h-full overflow-hidden", backgroundClassName)}>
      <Container
        className={cn(
          "flex h-full flex-col justify-center overflow-hidden px-8 py-8 sm:px-12 sm:py-10 lg:py-12",
          className,
        )}
      >
        {children}
      </Container>
    </section>
  );
}
