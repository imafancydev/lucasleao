"use client";

import { MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { BiLogoGithub } from "react-icons/bi";
import { SITE_CONFIG } from "@/config/site";
import {
  ContributionDay,
  ContributionLevel,
  GitHubContributionsData,
} from "@/types/github";

interface GitHubContributionGraphProps {
  data: GitHubContributionsData;
}

type GraphTheme = "violet" | "emerald";

interface HoveredCellState {
  day: ContributionDay;
  x: number;
  y: number;
}

const LEVELS: ContributionLevel[] = [0, 1, 2, 3, 4];

const MONTH_LABELS_PT = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

const WEEKDAY_LABELS = ["", "seg", "", "qua", "", "sex", ""];

const PALETTES: Record<
  GraphTheme,
  {
    label: string;
    swatch: string;
    spotlight: string;
    cells: Record<ContributionLevel, string>;
    glows: Record<ContributionLevel, string>;
  }
> = {
  violet: {
    label: "violet",
    swatch: "bg-violet-500",
    spotlight: "rgba(139, 92, 246, 0.13)",
    cells: {
      0: "bg-surface-muted/85 dark:bg-surface-muted/75",
      1: "bg-violet-300/75 dark:bg-violet-950/90",
      2: "bg-violet-400/85 dark:bg-violet-800/90",
      3: "bg-violet-600/90 dark:bg-violet-600/90",
      4: "bg-fuchsia-600 dark:bg-fuchsia-500",
    },
    glows: {
      0: "",
      1: "hover:shadow-[0_0_10px_rgba(139,92,246,0.35)]",
      2: "hover:shadow-[0_0_12px_rgba(139,92,246,0.5)]",
      3: "hover:shadow-[0_0_14px_rgba(124,58,237,0.65)]",
      4: "hover:shadow-[0_0_16px_rgba(192,38,211,0.75)]",
    },
  },
  emerald: {
    label: "green",
    swatch: "bg-emerald-500",
    spotlight: "rgba(16, 185, 129, 0.12)",
    cells: {
      0: "bg-surface-muted/85 dark:bg-surface-muted/75",
      1: "bg-emerald-200 dark:bg-emerald-950/95",
      2: "bg-emerald-400/85 dark:bg-emerald-800/90",
      3: "bg-emerald-500 dark:bg-emerald-600",
      4: "bg-emerald-700 dark:bg-emerald-400",
    },
    glows: {
      0: "",
      1: "hover:shadow-[0_0_10px_rgba(16,185,129,0.3)]",
      2: "hover:shadow-[0_0_12px_rgba(16,185,129,0.45)]",
      3: "hover:shadow-[0_0_14px_rgba(16,185,129,0.6)]",
      4: "hover:shadow-[0_0_16px_rgba(52,211,153,0.7)]",
    },
  },
};

function formatDatePt(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatContributionCount(count: number): string {
  if (count === 0) return "Nenhuma contribuição";
  if (count === 1) return "1 contribuição";
  return `${count} contribuições`;
}

function getMonthHeaders(
  weeks: ContributionDay[][],
): Array<{ weekIndex: number; label: string }> {
  const markers: Array<{ weekIndex: number; label: string }> = [];
  let lastMonth = -1;

  weeks.forEach((week, weekIndex) => {
    const firstDay = week[0];
    if (!firstDay) return;

    const month = Number.parseInt(firstDay.date.slice(5, 7), 10) - 1;
    if (month !== lastMonth) {
      if (markers.length === 0 || weekIndex - markers[markers.length - 1].weekIndex >= 3) {
        markers.push({ weekIndex, label: MONTH_LABELS_PT[month] ?? "" });
      }
      lastMonth = month;
    }
  });

  return markers;
}

function AnimatedNumber({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const durationMs = 950;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      if (prefersReducedMotion) {
        setDisplayValue(value);
        return;
      }

      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(Math.round(eased * value));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return <span className="tabular-nums">{displayValue}</span>;
}

export function GitHubContributionGraph({
  data,
}: GitHubContributionGraphProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const gridWrapperRef = useRef<HTMLDivElement | null>(null);
  const [theme, setTheme] = useState<GraphTheme>("violet");
  const [hoveredCell, setHoveredCell] = useState<HoveredCellState | null>(null);
  const [highlightedLevel, setHighlightedLevel] =
    useState<ContributionLevel | null>(null);

  const palette = PALETTES[theme];
  const monthHeaders = useMemo(() => getMonthHeaders(data.weeks), [data.weeks]);

  const handleCardMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const handleCellEnter = (
    day: ContributionDay,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    const wrapper = gridWrapperRef.current;
    if (!wrapper) return;
    const wrapperRect = wrapper.getBoundingClientRect();
    const cellRect = event.currentTarget.getBoundingClientRect();

    setHoveredCell({
      day,
      x: cellRect.left - wrapperRect.left + cellRect.width / 2,
      y: cellRect.top - wrapperRect.top,
    });
  };

  return (
    <section
      ref={cardRef}
      onMouseMove={handleCardMouseMove}
      aria-label="Gráfico de contribuições do GitHub"
      className="group/card relative mt-10 overflow-hidden rounded-2xl border border-line/80 bg-surface/85 p-5 transition-colors duration-300 sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{
          background: `radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), ${palette.spotlight}, transparent 68%)`,
        }}
      />

      <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <BiLogoGithub className="h-4 w-4 text-ink" />
            <span className="text-sm font-semibold tracking-tight text-ink">
              <AnimatedNumber value={data.totalContributions} /> contribuições
              no último ano
            </span>
          </div>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="block"
            className="inline-flex w-fit items-center gap-1 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
          >
            <span>@{SITE_CONFIG.githubUsername}</span>
            <ArrowTopRightIcon className="h-3 w-3 opacity-70" />
          </a>
        </div>

        <div
          role="group"
          aria-label="Tema do gráfico"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-line/80 bg-canvas/80 p-1"
        >
          {(["violet", "emerald"] as GraphTheme[]).map((option) => {
            const active = theme === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setTheme(option)}
                data-cursor="block"
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] transition-all duration-200 ease-smooth ${
                  active
                    ? "bg-surface text-ink shadow-xs ring-1 ring-line/80"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${PALETTES[option].swatch}`}
                />
                <span>{PALETTES[option].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={gridWrapperRef}
        onMouseLeave={() => setHoveredCell(null)}
        className="relative mt-6"
      >
        <div
          aria-live="polite"
          style={{
            left: hoveredCell ? `${hoveredCell.x}px` : "50%",
            top: hoveredCell ? `${hoveredCell.y - 10}px` : "0px",
          }}
          className={`pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-line/90 bg-surface/95 px-2.5 py-1.5 text-xs shadow-lg backdrop-blur-md transition-all duration-150 ease-smooth ${
            hoveredCell ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          {hoveredCell && (
            <div className="flex flex-col items-center gap-0.5">
              <span className="font-semibold text-ink">
                {formatContributionCount(hoveredCell.day.count)}
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                {formatDatePt(hoveredCell.day.date)}
              </span>
            </div>
          )}
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="inline-flex min-w-full flex-col gap-1.5">
            <div className="relative ml-8 h-4">
              {monthHeaders.map((marker) => (
                <span
                  key={`${marker.label}-${marker.weekIndex}`}
                  style={{ left: `${marker.weekIndex * 15}px` }}
                  className="absolute font-mono text-[10px] text-ink-muted/75"
                >
                  {marker.label}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <div className="grid grid-rows-7 gap-[3px] pr-1 font-mono text-[10px] text-ink-muted/65">
                {WEEKDAY_LABELS.map((label, idx) => (
                  <span
                    key={idx}
                    className="flex h-[12px] items-center justify-end leading-none"
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="flex gap-[3px]">
                {data.weeks.map((week, weekIndex) => (
                  <div
                    key={week[0]?.date ?? weekIndex}
                    className="grid grid-rows-7 gap-[3px]"
                  >
                    {week.map((day, dayIndex) => {
                      const isDimmed =
                        highlightedLevel !== null &&
                        day.level !== highlightedLevel;

                      return (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={(event) => handleCellEnter(day, event)}
                          onFocus={(event) =>
                            handleCellEnter(
                              day,
                              event as unknown as MouseEvent<HTMLButtonElement>,
                            )
                          }
                          aria-label={`${formatContributionCount(day.count)} em ${formatDatePt(day.date)}`}
                          style={{
                            animationDelay: `${weekIndex * 11 + dayIndex * 18}ms`,
                          }}
                          className={`animate-cell-wave h-[12px] w-[12px] rounded-[3px] transition-all duration-200 ease-smooth hover:z-10 hover:scale-[1.35] focus:z-10 focus:scale-[1.35] focus:outline-none ${palette.cells[day.level]} ${palette.glows[day.level]} ${
                            isDimmed ? "opacity-20 scale-90" : "opacity-100"
                          }`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-4 flex flex-col justify-between gap-4 border-t border-line/60 pt-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-ink-muted">
          <span>
            maior sequência:{" "}
            <strong className="font-semibold text-ink">
              {data.longestStreak}d
            </strong>
          </span>
          <span>
            atual:{" "}
            <strong className="font-semibold text-ink">
              {data.currentStreak}d
            </strong>
          </span>
          <span>
            pico:{" "}
            <strong className="font-semibold text-ink">
              {data.maxDailyCount}/dia
            </strong>
          </span>
        </div>

        <div
          onMouseLeave={() => setHighlightedLevel(null)}
          className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted/80"
        >
          <span>menos</span>
          <div className="flex items-center gap-1">
            {LEVELS.map((level) => (
              <button
                key={level}
                type="button"
                onMouseEnter={() => setHighlightedLevel(level)}
                aria-label={`Destacar nível ${level}`}
                className={`h-3 w-3 rounded-[3px] transition-transform duration-200 ease-smooth hover:scale-125 ${palette.cells[level]} ${
                  highlightedLevel === level ? "ring-1 ring-ink/50 scale-125" : ""
                }`}
              />
            ))}
          </div>
          <span>mais</span>
        </div>
      </div>
    </section>
  );
}
