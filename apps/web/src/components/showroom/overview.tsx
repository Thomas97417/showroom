import { ArrowUpRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bodies, drives, fuels, price, type Car } from "@/lib/showroom/catalog";
import type { Shortlist } from "@/lib/showroom/use-shortlist";
import { m } from "@/paraglide/messages.js";
import { cn } from "@/lib/utils";
import { Performance } from "./performance";

export function FavoriteButton({ car, favorites }: { car: Car; favorites: Shortlist }) {
  const saved = favorites.has(car);
  const label = saved ? m.favorites_remove() : m.favorites_add();
  return (
    <Button
      variant="outline"
      aria-pressed={saved}
      title={label}
      aria-label={label}
      className="favorite-button h-full w-auto aspect-square rounded-lg bg-white/5 p-0 text-foreground backdrop-blur-md aria-pressed:border-primary/60 aria-pressed:text-primary"
      onClick={() => favorites.toggle(car)}
    >
      <Heart className={cn("size-[1.35rem]", saved && "fill-current")} />
    </Button>
  );
}

export function Overview({
  car,
  cars,
  favorites,
  onDetails,
}: {
  car: Car;
  cars: Car[];
  favorites: Shortlist;
  onDetails: () => void;
}) {
  return (
    <div className="overview">
      <div className="identity" aria-live="polite" aria-atomic="true">
        <div className="brand-line flex items-center">
          <img
            src={"/showroom/brands/" + car.badge + ".webp"}
            alt=""
            className={cn(
              "max-w-[2.75em] object-contain",
              ["audi", "renault"].includes(car.badge) && "invert",
            )}
          />
          <span className="font-bold uppercase tracking-[0.2em]">{car.brand}</span>
          <span className="border-l border-white/30 pl-[1em] text-[0.86em] leading-tight font-medium tracking-wide text-white/65">
            {car.year}
          </span>
        </div>
        <h1
          key={car.id}
          className={cn(
            "racing-type model-title",
            car.model.length > 10 ? "long" : car.model.length > 7 ? "medium" : "",
          )}
        >
          {car.model}
        </h1>
        <p className="model-tags flex items-center font-medium text-white/70">
          <span>{bodies[car.body]()}</span>
          <span>{fuels[car.fuel]()}</span>
          <span>{drives[car.drive]()}</span>
        </p>
      </div>
      <Performance car={car} cars={cars} />
      <div className="purchase">
        <div className="model-price flex items-baseline gap-3">
          <span className="font-medium text-white/70">{m.from_price()}</span>
          <span className="font-bold tracking-tight tabular-nums">{price(car.price)}</span>
        </div>
        <div className="model-actions flex gap-2.5">
          <Button
            className="h-full flex-1 justify-between rounded-lg px-5 font-bold"
            onClick={onDetails}
          >
            {m.details_open()}
            <ArrowUpRight strokeWidth={2.2} className="size-5" />
          </Button>
          <FavoriteButton car={car} favorites={favorites} />
        </div>
      </div>
    </div>
  );
}
