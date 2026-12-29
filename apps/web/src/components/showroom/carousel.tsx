import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { interactiveModel, profileImage, type Car } from "@/lib/showroom/catalog";
import { m } from "@/paraglide/messages.js";

type CarouselProps = {
  cars: Car[];
  current: Car;
  filtered: boolean;
  onReset: () => void;
  onFilter: () => void;
  onSelect: (id: string) => void;
  onStep: (offset: number) => void;
};

export function ModelArrows({
  onStep,
  disabled,
}: Pick<CarouselProps, "onStep"> & { disabled: boolean }) {
  return (
    <div className="model-arrows flex items-center gap-2">
      <Button
        size="icon"
        variant="outline"
        aria-label={m.model_previous()}
        onClick={() => onStep(-1)}
        disabled={disabled}
      >
        <ChevronLeft className="size-5" />
      </Button>
      <Button
        size="icon"
        variant="outline"
        aria-label={m.model_next()}
        onClick={() => onStep(1)}
        disabled={disabled}
      >
        <ChevronRight className="size-5" />
      </Button>
    </div>
  );
}

export function Carousel({
  cars,
  current,
  filtered,
  onFilter,
  onReset,
  onSelect,
  onStep,
}: CarouselProps) {
  const active = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = active.current;
    const track = button?.parentElement;
    if (!button || !track) return;
    const left = button.offsetLeft - track.scrollLeft;
    const overflow = left + button.offsetWidth - track.clientWidth;
    if (left < 0 || overflow > 1) track.scrollBy({ left: left < 0 ? left : overflow });
  }, [current, cars]);

  return (
    <section className="carousel relative" aria-label={m.models()}>
      <div className="carousel-bar flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            className="filter-button rounded-lg border-white/20 bg-white/5 px-4"
            size="sm"
            variant="outline"
            onClick={onFilter}
            aria-pressed={filtered}
          >
            <SlidersHorizontal />
            {m.filters()}
          </Button>
          {filtered && (
            <button
              className="flex items-center gap-1 text-[13px] text-primary"
              aria-label={m.filter_reset()}
              onClick={onReset}
            >
              {cars.length === 1 ? m.model_single() : m.model_count({ count: cars.length })}
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-5">
          <span className="position-counter racing-type flex items-baseline gap-2.5 tabular-nums">
            <strong>{String(cars.indexOf(current) + 1).padStart(2, "0")}</strong>
            <span className="font-normal text-white/40">/</span>
            <span className="font-medium text-white/60">
              {String(cars.length).padStart(2, "0")}
            </span>
          </span>
          <ModelArrows onStep={onStep} disabled={cars.length < 2} />
        </div>
      </div>
      <div className="model-track relative flex overflow-x-auto">
        {cars.map((car) => (
          <button
            key={car.id}
            ref={car === current ? active : null}
            onClick={() => onSelect(car.id)}
            aria-pressed={car === current}
            className="model-card relative flex shrink-0 flex-col items-center justify-center"
          >
            {interactiveModel(car) && (
              <span className="absolute top-1.5 right-2 text-[10px] font-bold tracking-wider text-primary">
                3D
              </span>
            )}
            <img alt="" draggable={false} src={profileImage(car)} />
            <span className="model-label">
              <span>{car.brand}</span> <strong>{car.model}</strong>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
