import { Columns2, Compass, Heart, Maximize, Search, UserRound } from "lucide-react";
import { convexConfig } from "@my-better-t-app/env/web";
import { useCurrentUser } from "@/hooks/use-current-user";
import { LocaleEntryLink } from "@/components/locale-entry-link";
import { m } from "@/paraglide/messages.js";
import { getLocale, setLocale } from "@/paraglide/runtime.js";

type HeaderProps = {
  favorites: number;
  comparing: number;
  onExplore: () => void;
  onCompare: () => void;
  onFavorites: () => void;
  onSearch: () => void;
  onExpand: () => void;
};

export function Header({
  favorites,
  comparing,
  onExplore,
  onCompare,
  onFavorites,
  onSearch,
  onExpand,
}: HeaderProps) {
  const locale = getLocale();
  const user = useCurrentUser();
  const entries = [
    { icon: Compass, label: m.explore(), action: onExplore, count: 0 },
    { icon: Columns2, label: m.compare_title(), action: onCompare, count: comparing },
    { icon: Heart, label: m.favorites_title(), action: onFavorites, count: favorites },
  ];

  return (
    <header className="showroom-header relative z-10 flex items-center justify-between border-b border-white/10">
      <button
        className="wordmark flex items-center gap-2.5"
        onClick={onExplore}
        aria-label="Showroom"
      >
        <img src="/showroom.svg" alt="" className="w-[2.18em]" />
        <span>Showroom</span>
      </button>
      <nav aria-label={m.main_navigation()} className="flex h-full items-stretch">
        {entries.map(({ icon: Icon, label, action, count }, i) => (
          <button
            key={label}
            onClick={action}
            aria-current={i === 0 ? "page" : undefined}
            aria-label={label}
            className="showroom-nav relative flex items-center justify-center gap-2 font-semibold text-white/65 transition-colors hover:text-white"
          >
            <Icon className="size-5 md:hidden" strokeWidth={1.8} />
            <span className="hidden md:inline">{label}</span>
            {count > 0 && <span className="selection-count">{count}</span>}
          </button>
        ))}
      </nav>
      <div className="flex items-center justify-end gap-1 md:gap-2">
        <button
          className="icon-action"
          onClick={onSearch}
          title={m.model_search()}
          aria-label={m.model_search()}
        >
          <Search />
        </button>
        <button
          className="icon-action"
          onClick={onExpand}
          title={m.immersive()}
          aria-label={m.immersive()}
        >
          <Maximize />
        </button>
        {convexConfig && (
          <LocaleEntryLink
            to={user ? "/dashboard" : "/sign-in"}
            className="icon-action"
            aria-label={user ? m.dashboard() : m.sign_in()}
          >
            <UserRound />
          </LocaleEntryLink>
        )}
        <span className="mx-2 hidden h-5 w-px bg-white/20 md:block" />
        <button
          className="language-choice ml-2 flex items-center text-sm font-bold uppercase"
          onClick={() => void setLocale(locale === "fr" ? "en" : "fr")}
          aria-label={m.language()}
          title={locale === "fr" ? "English" : "Français"}
        >
          {locale}
        </button>
      </div>
    </header>
  );
}
