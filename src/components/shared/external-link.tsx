import { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ExternalLinkProps = ComponentProps<"a">;

export function ExternalLink({
  children,
  className,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="block"
      className={cn(
        "rounded border-b border-line text-ink transition-colors duration-300 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400",
        className,
      )}
      {...props}
    >
      <span className="px-0.5">{children}</span>
    </a>
  );
}
