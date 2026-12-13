import {cn} from "@/lib/utils";

type AtmosphereBackgroundProps = {
  mode?: "fixed" | "section";
  grainOpacity?: number;
  className?: string;
};

export function AtmosphereBackground({
  mode = "fixed",
  grainOpacity = 0.3,
  className,
}: AtmosphereBackgroundProps) {
  const placementClass = mode === "fixed" ? "fixed z-[-1]" : "absolute z-0";

  return (
    <div
      aria-hidden="true"
      className={cn(className, placementClass, "pointer-events-none inset-0")}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "var(--bg-layers)",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url("/grain.png")',
          backgroundSize: "384px",
          backgroundRepeat: "repeat",
          opacity: grainOpacity,
        }}
      />
    </div>
  );
}
