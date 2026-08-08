import { CoffeeBean } from "./icons";

export function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const wordColor = variant === "light" ? "text-cream" : "text-espresso-900";
  const subColor = variant === "light" ? "text-cream-300/80" : "text-mocha-400";
  return (
    <span className="inline-flex items-center gap-2.5 select-none" aria-label="LEEYAN COFFEE">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-caramel text-espresso-900 shadow-sm">
        <CoffeeBean className="h-5 w-5" strokeWidth={2} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-lg font-bold tracking-tight ${wordColor}`}>
          LEEYAN
        </span>
        <span className={`text-[0.62rem] font-semibold uppercase tracking-[0.35em] ${subColor}`}>
          Coffee
        </span>
      </span>
    </span>
  );
}
