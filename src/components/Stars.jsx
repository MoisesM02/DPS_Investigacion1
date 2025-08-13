import { Star } from "lucide-react";

export default function Stars({ value }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-1" aria-label={`Valoración ${value.toFixed(1)} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            "h-4 w-4 " +
            (i < full ? "fill-current" : half && i === full ? "fill-current opacity-50" : "opacity-30")
          }
        />
      ))}
      <span className="text-xs text-muted-foreground">{value.toFixed(1)}</span>
    </div>
  );
}