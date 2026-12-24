interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="mb-7 flex flex-col items-center justify-center gap-3 text-center font-bold italic">
      <h1>{title}</h1>
      {subtitle && (
        <p className="text-base font-medium text-ink-muted">{subtitle}</p>
      )}
    </div>
  );
}
