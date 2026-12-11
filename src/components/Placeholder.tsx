export function Placeholder({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center rounded-lg border border-dashed p-4 text-center text-sm ${
        dark
          ? "border-white/45 bg-[#161616] text-white/60"
          : "border-black/40 bg-[#f3f3f3] text-black/55"
      }`}
    >
      {label}
    </div>
  );
}
