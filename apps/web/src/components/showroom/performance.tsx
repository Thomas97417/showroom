import { Gauge, Timer, Zap } from "lucide-react";
import { decimal, type Car } from "@/lib/showroom/catalog";
import { m } from "@/paraglide/messages.js";

export function Performance({ car, cars }: { car: Car; cars: Car[] }) {
  const specs = [
    {
      icon: Zap,
      label: m.power(),
      value: car.power,
      unit: m.power_unit(),
      ratio: car.power / Math.max(...cars.map((item) => item.power)),
    },
    {
      icon: Timer,
      label: "0 – 100 km/h",
      value: decimal(car.sprint),
      unit: "s",
      ratio: Math.min(...cars.map((item) => item.sprint)) / car.sprint,
    },
    {
      icon: Gauge,
      label: m.top_speed(),
      value: car.speed,
      unit: "km/h",
      ratio: car.speed / Math.max(...cars.map((item) => item.speed)),
    },
  ];

  return (
    <dl className="performance">
      {specs.map(({ icon: Icon, label, value, unit, ratio }) => (
        <div key={label} className="stat">
          <dt className="flex items-center gap-2.5 font-medium text-white/80">
            <Icon strokeWidth={1.7} className="size-[1.2em]" />
            {label}
          </dt>
          <dd className="flex items-baseline gap-1.5">
            <strong className="racing-type">{value}</strong>
            <span className="font-medium text-white/70">{unit}</span>
          </dd>
          <div aria-hidden className="meter col-span-2 overflow-hidden bg-white/20">
            <div
              className="h-full origin-left bg-primary transition-transform duration-500"
              style={{ transform: `scaleX(${Math.min(ratio, 1)})` }}
            />
          </div>
        </div>
      ))}
    </dl>
  );
}
