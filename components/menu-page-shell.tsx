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
          "flex h-full flex-col justify-center overflow-x-hidden overflow-y-auto px-3 py-4 sm:px-4 sm:py-5 md:overflow-hidden md:px-8 md:py-8 lg:px-12 lg:py-10 xl:py-12",
          className,
        )}
      >
        {children}
      </Container>
    </section>
  );
}
