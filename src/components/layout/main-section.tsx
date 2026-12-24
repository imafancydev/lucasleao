import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MainSectionProps {
  className?: string;
  children: ReactNode;
}

export function MainSection({ className, children }: MainSectionProps) {
  return (
    <main className={cn("animate-smooth-enter my-8", className)}>
      {children}
    </main>
  );
}
