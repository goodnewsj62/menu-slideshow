import { cn } from "@/utils/cn";
import { PropsWithChildren } from "react";

type containerProps = { className?: string } & PropsWithChildren;
export default function Container(props: containerProps) {
  return (
    <div className={cn("mx-auto container", props.className)}>
      {props.children}
    </div>
  );
}
