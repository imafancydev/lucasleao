"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";

const DEFAULT_TYPE_SPEED_MS = 50;

interface TypedNameProps {
  name: string;
  className?: string;
}

export function TypedName({ name, className }: TypedNameProps) {
  const typedNameRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!typedNameRef.current) return;

    const typed = new Typed(typedNameRef.current, {
      strings: [name],
      typeSpeed: DEFAULT_TYPE_SPEED_MS,
    });

    return () => {
      typed.destroy();
    };
  }, [name]);

  return <span ref={typedNameRef} className={className} />;
}
