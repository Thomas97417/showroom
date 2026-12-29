import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  bodies,
  fuels,
  filterCars,
  price,
  sortLabels,
  type Car,
  type Filters,
} from "@/lib/showroom/catalog";
import { m } from "@/paraglide/messages.js";
import { Panel } from "./panel";

function Choices<Key extends string>({
  legend,
  labels,
  selected,
  onChange,
}: {
  legend: string;
  labels: Record<Key, () => string>;
  selected?: Key;
  onChange: (value: Key | undefined) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(labels) as Key[]).map((id) => (
          <Button
            key={id}
            size="sm"
            variant="outline"
            aria-pressed={selected === id}
            className="rounded-lg font-medium aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary"
            onClick={() => onChange(selected === id ? undefined : id)}
          >
            {labels[id]()}
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

export function FilterPanel({
  cars,
  filters,
  onApply,
  onClose,
}: {
  cars: Car[];
  filters: Filters;
  onApply: (next: Filters) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState(filters);
  const max = Math.ceil(Math.max(...cars.map((car) => car.price)) / 5000) * 5000;
  const count = filterCars(cars, draft).length;
  return (
    <Panel title={m.filters()} onClose={onClose}>
      <div className="space-y-6">
        <label className="block text-sm font-semibold">
          <span className="mb-2 flex items-center justify-between">
            {m.budget_max()}
            <span className="text-base text-primary tabular-nums">
              {price(draft.budget ?? max)}
            </span>
          </span>
          <input
            type="range"
            min={0}
            step={1000}
            max={max}
            value={draft.budget ?? max}
            aria-label={m.budget_max()}
            className="block h-6 w-full cursor-pointer accent-primary"
            onChange={(event) => {
              const value = event.currentTarget.valueAsNumber;
              setDraft({ ...draft, budget: value === max ? undefined : value });
            }}
          />
        </label>
        <Choices
          labels={fuels}
          legend={m.spec_fuel()}
          selected={draft.fuel}
          onChange={(fuel) => setDraft({ ...draft, fuel })}
        />
        <Choices
          labels={bodies}
          legend={m.spec_body()}
          selected={draft.body}
          onChange={(body) => setDraft({ ...draft, body })}
        />
        <Choices
          labels={sortLabels}
          legend={m.sort_label()}
          selected={draft.sort ?? "featured"}
          onChange={(sort) =>
            setDraft({ ...draft, sort: sort === "featured" ? undefined : sort })
          }
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
          <Button size="sm" variant="ghost" onClick={() => setDraft({})}>
            {m.filter_reset()}
          </Button>
          <Button className="rounded-lg" disabled={!count} onClick={() => onApply(draft)}>
            {count === 0
              ? m.filter_none()
              : count === 1
                ? m.filter_one()
                : m.filter_results({ count })}
          </Button>
        </div>
      </div>
    </Panel>
  );
}
