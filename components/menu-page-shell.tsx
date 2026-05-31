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
    <section className={cn("h-full", backgroundClassName)}>
      <Container
        className={cn(
          "flex h-full flex-col justify-center px-8 py-14 sm:px-12 lg:py-20",
          className,
        )}
      >
        {children}
      </Container>
    </section>
  );
}
