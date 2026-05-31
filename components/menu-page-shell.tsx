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
          "flex h-full flex-col justify-center overflow-x-hidden overflow-y-auto px-4 py-5 sm:overflow-hidden sm:px-8 sm:py-8 md:px-12 md:py-10 lg:py-12",
          className,
        )}
      >
        {children}
      </Container>
    </section>
  );
}
