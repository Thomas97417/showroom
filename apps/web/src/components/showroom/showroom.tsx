import { useEffect, useMemo, useState } from "react";
import { filterCars, type Car, type Filters } from "@/lib/showroom/catalog";
import { useShortlist } from "@/lib/showroom/use-shortlist";
import { Carousel } from "./carousel";
import { Header } from "./header";
import { Overview } from "./overview";
import { Stage } from "./stage";
import { FilterPanel } from "./filter-panel";
import { CarPicker } from "./car-picker";
import { Comparison, Details } from "./panels";
import "./showroom.css";

type Panel = "search" | "favorites" | "filters" | "compare" | "details";

type ShowroomProps = {
  cars: Car[];
  model?: string;
  onSelect: (id: string) => void;
};

export function Showroom({ cars, model, onSelect }: ShowroomProps) {
  const favorites = useShortlist("showroom.favorites", cars);
  const comparison = useShortlist("showroom.compare", cars, 3);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [filters, setFilters] = useState<Filters>({});
  const matches = useMemo(() => filterCars(cars, filters), [cars, filters]);
  const visible = matches.length > 0 ? matches : cars;
  const car = visible.find((item) => item.id === model) ?? visible[0];

  function step(offset: number) {
    if (visible.length < 2) return;
    const index = (visible.indexOf(car) + offset + visible.length) % visible.length;
    onSelect(visible[index].id);
  }

  function showCar(picked: Car) {
    if (!visible.includes(picked)) setFilters({});
    onSelect(picked.id);
    setPanel(null);
  }

  function apply(next: Filters) {
    setFilters(next);
    const results = filterCars(cars, next);
    if (results.length === 0) return;
    if (!results.includes(car) || filters.sort !== next.sort) onSelect(results[0].id);
    setPanel(null);
  }

  function openComparison() {
    if (comparison.selected.length === 0 || (panel === "details" && !comparison.has(car)))
      comparison.toggle(car);
    setPanel("compare");
  }

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (panel || event.defaultPrevented || event.altKey || event.shiftKey) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k" && !expanded) {
        event.preventDefault();
        setPanel("search");
      }
      if (event.ctrlKey || event.metaKey) return;
      if (event.key === "Escape") setExpanded(false);
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  });

  return (
    <div className="showroom showroom-theme" data-expanded={expanded}>
      <Stage
        car={car}
        expanded={expanded}
        canStep={visible.length > 1}
        onStep={step}
        onExpand={() => setExpanded(true)}
        onExit={() => setExpanded(false)}
      />
      {!expanded && (
        <>
          <Header
            favorites={favorites.selected.length}
            comparing={comparison.selected.length}
            onExplore={() => {
              setFilters({});
              onSelect(cars[0].id);
            }}
            onSearch={() => setPanel("search")}
            onFavorites={() => setPanel("favorites")}
            onExpand={() => setExpanded(true)}
            onCompare={openComparison}
          />
          <Overview
            cars={cars}
            car={car}
            favorites={favorites}
            onDetails={() => setPanel("details")}
          />
          <Carousel
            cars={visible}
            current={car}
            onSelect={onSelect}
            onStep={step}
            filtered={Object.values(filters).some((value) => value !== undefined)}
            onFilter={() => setPanel("filters")}
            onReset={() => apply({})}
          />
        </>
      )}
      {panel === "filters" && (
        <FilterPanel
          cars={cars}
          filters={filters}
          onApply={apply}
          onClose={() => setPanel(null)}
        />
      )}
      {(panel === "search" || panel === "favorites") && (
        <CarPicker
          favorites={panel === "favorites" ? favorites : undefined}
          cars={cars}
          onPick={showCar}
          onClose={() => setPanel(null)}
        />
      )}
      {panel === "details" && (
        <Details
          car={car}
          favorites={favorites}
          comparison={comparison}
          onCompare={openComparison}
          onClose={() => setPanel(null)}
        />
      )}
      {panel === "compare" && (
        <Comparison
          cars={cars}
          comparison={comparison}
          onPick={showCar}
          onClose={() => setPanel(null)}
        />
      )}
    </div>
  );
}
