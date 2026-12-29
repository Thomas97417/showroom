import { ArrowUpRight, Columns2, Plus, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  buyingNotes,
  interactiveModel,
  profileImage,
  specifications,
  type Car,
} from "@/lib/showroom/catalog";
import type { Shortlist } from "@/lib/showroom/use-shortlist";
import { m } from "@/paraglide/messages.js";
import { FavoriteButton } from "./overview";
import { CarPicker } from "./car-picker";
import { Panel } from "./panel";

function SpecRows({ cars }: { cars: Car[] }) {
  const columns = cars.map(specifications);
  return (
    <tbody>
      {columns[0]?.map(([label], i) => (
        <tr className="border-t" key={label}>
          <th scope="row" className="py-2.5 pr-2 text-left font-normal text-muted-foreground">
            {label}
          </th>
          {columns.map((values, index) => (
            <td
              key={cars[index].id}
              className="py-2.5 pl-2 text-right font-semibold tabular-nums"
            >
              {values[i][1]}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

type PanelProps = {
  onClose: () => void;
  comparison: Shortlist;
};

export function Details({
  car,
  favorites,
  comparison,
  onCompare,
  onClose,
}: PanelProps & {
  car: Car;
  favorites: Shortlist;
  onCompare: () => void;
}) {
  const full = comparison.full && !comparison.has(car);
  const model = interactiveModel(car);
  return (
    <Panel title={m.details_title()} onClose={onClose} wide>
      <div className="grid gap-6 md:grid-cols-[2fr_3fr] md:gap-9">
        <div className="flex flex-col gap-5">
          <img
            alt=""
            src={profileImage(car)}
            className="mx-auto my-2 w-3/4 max-w-66 md:my-8 md:w-full"
          />
          <div>
            <div className="text-xs font-semibold tracking-widest text-primary uppercase">
              {car.brand}
            </div>
            <h3 className="racing-type text-3xl">{car.model}</h3>
            <p className="text-sm text-muted-foreground">
              {car.version} · {car.year}
            </p>
          </div>
          <div className="flex h-11 gap-2">
            <Button className="flex-1 rounded-lg" onClick={onCompare}>
              <Columns2 />
              {comparison.has(car) || full ? m.compare_title() : m.compare_action()}
            </Button>
            <FavoriteButton car={car} favorites={favorites} />
          </div>
          {buyingNotes[car.id] && (
            <div className="space-y-1.5">
              <h4 className="text-sm font-bold">{m.note_title()}</h4>
              <p className="text-sm leading-relaxed text-white/70">{buyingNotes[car.id]()}</p>
            </div>
          )}
          {full && <p className="text-sm text-muted-foreground">{m.compare_full()}</p>}
          <div className="flex flex-col items-start gap-2 text-sm">
            <a
              className="flex items-center gap-1.5 hover:text-primary"
              href={car.source}
              target="_blank"
              rel="noreferrer"
            >
              {m.source_specs()} <ArrowUpRight className="size-4" />
            </a>
            {car.priceSource && (
              <a
                className="flex items-center gap-1.5 hover:text-primary"
                href={car.priceSource}
                target="_blank"
                rel="noreferrer"
              >
                {m.source_price()} <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
        <table className="w-full text-sm">
          <SpecRows cars={[car]} />
        </table>
      </div>
      <p className="mt-4 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
        {m.price_note()}
        {model && (
          <span className="mt-1 block">
            <a className="underline" href={model.source} target="_blank" rel="noreferrer">
              {model.title}
            </a>{" "}
            © {model.author} ·{" "}
            <a className="underline" href={model.license} target="_blank" rel="noreferrer">
              CC BY 4.0
            </a>{" "}
            · {m.model_adapted()}
          </span>
        )}
      </p>
    </Panel>
  );
}

export function Comparison({
  cars,
  comparison,
  onPick,
  onClose,
}: PanelProps & {
  cars: Car[];
  onPick: (car: Car) => void;
}) {
  const [picking, setPicking] = useState(false);
  const { selected, has, toggle } = comparison;

  if (picking)
    return (
      <CarPicker
        title={m.compare_pick()}
        cars={cars.filter((car) => !has(car))}
        onPick={(car) => {
          toggle(car);
          setPicking(false);
        }}
        onClose={() => setPicking(false)}
      />
    );

  return (
    <Panel title={m.compare_title()} onClose={onClose} wide>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{m.compare_hint()}</p>
        {!comparison.full && (
          <Button className="rounded-lg" onClick={() => setPicking(true)}>
            <Plus />
            {m.compare_pick()}
          </Button>
        )}
      </div>
      {selected.length > 0 && (
        <>
          <div className="overflow-x-auto">
            <table
              data-columns={selected.length}
              className="comparison-table w-full table-fixed text-sm"
            >
              <thead>
                <tr>
                  <td />
                  {selected.map((car) => (
                    <th key={car.id} className="relative px-1 pb-5 text-right" scope="col">
                      <button
                        onClick={() => toggle(car)}
                        className="icon-action ml-auto"
                        aria-label={m.compare_remove({ name: car.model })}
                      >
                        <X />
                      </button>
                      <button
                        className="w-full text-right hover:text-primary"
                        onClick={() => onPick(car)}
                      >
                        <img
                          alt=""
                          className="mb-3 ml-auto h-16 w-40 max-w-full object-contain object-right"
                          src={profileImage(car)}
                        />
                        <span className="block text-xs font-medium text-muted-foreground">
                          {car.brand}
                        </span>
                        {car.model}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <SpecRows cars={selected} />
            </table>
          </div>
          <p className="mt-4 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
            {m.price_note()}
          </p>
        </>
      )}
    </Panel>
  );
}
