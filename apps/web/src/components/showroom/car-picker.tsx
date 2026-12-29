import { useState } from "react";
import { Heart, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { price, profileImage, searchCars, type Car } from "@/lib/showroom/catalog";
import type { Shortlist } from "@/lib/showroom/use-shortlist";
import { m } from "@/paraglide/messages.js";
import { FavoriteButton } from "./overview";
import { Panel } from "./panel";

export function CarPicker({
  cars,
  favorites,
  onPick,
  onClose,
  title,
}: {
  cars: Car[];
  favorites?: Shortlist;
  onPick: (car: Car) => void;
  onClose: () => void;
  title?: string;
}) {
  const [search, setSearch] = useState("");
  const results = favorites?.selected ?? searchCars(cars, search);
  return (
    <Panel
      title={title ?? (favorites ? m.favorites_title() : m.model_search())}
      onClose={onClose}
    >
      {!favorites && (
        <div className="relative mb-4">
          <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            autoFocus
            aria-label={m.model_search()}
            placeholder={m.search_placeholder()}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.nativeEvent.isComposing && results[0]) {
                event.preventDefault();
                onPick(results[0]);
              }
            }}
            className="pl-10"
          />
        </div>
      )}
      <ul className="divide-y">
        {results.map((car) => (
          <li key={car.id} className="flex items-center gap-2">
            <button
              className="group flex min-w-0 flex-1 items-center gap-4 py-4 text-left"
              onClick={() => onPick(car)}
            >
              <img
                alt=""
                className="w-[24%] transition-transform group-hover:scale-105"
                src={profileImage(car)}
              />
              <div className="flex flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <div>
                  <span className="block text-xs text-muted-foreground">{car.brand}</span>
                  <strong className="font-semibold group-hover:text-primary">
                    {car.model}
                  </strong>
                </div>
                <span className="text-sm text-white/85 tabular-nums">{price(car.price)}</span>
              </div>
            </button>
            {favorites && (
              <div className="h-10">
                <FavoriteButton car={car} favorites={favorites} />
              </div>
            )}
          </li>
        ))}
      </ul>
      {!results.length && (
        <div className="py-9 text-center">
          {favorites ? (
            <>
              <Heart className="mx-auto mb-4 size-8 text-primary" />
              <p className="text-lg font-bold">{m.favorites_empty()}</p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-muted-foreground">
                {m.favorites_hint()}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{m.model_not_found()}</p>
          )}
        </div>
      )}
      {favorites && results.length > 0 && (
        <p className="pt-4 text-center text-xs text-muted-foreground">{m.favorites_local()}</p>
      )}
    </Panel>
  );
}
