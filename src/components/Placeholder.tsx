export function Placeholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface p-4 text-center text-sm text-muted">
      {label}
    </div>
  );
}
