import { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CodingTagProps = ComponentProps<"code">;

export function CodingTag({ className, ...props }: CodingTagProps) {
  return (
    <code
      {...props}
      className={cn("inline-block px-1 leading-relaxed", className)}
    />
  );
}
