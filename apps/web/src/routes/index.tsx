import { createFileRoute } from "@tanstack/react-router";
import { convexQuery } from "@convex-dev/react-query";
import { api } from "@my-better-t-app/backend/convex/_generated/api";
import { cars } from "@my-better-t-app/backend/convex/lib/cars";
import { skipToken, useQuery } from "@tanstack/react-query";
import { Showroom } from "@/components/showroom/showroom";
import { appConfig } from "@/lib/app";
import { publicMeta } from "@/lib/seo";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/")({
  validateSearch: (search): { model?: string } => ({
    model:
      typeof search.model === "string" || typeof search.model === "number"
        ? String(search.model)
        : undefined,
  }),
  head: () => publicMeta("/", `${appConfig.name} — ${m.home_tagline()}`, m.home_description()),
  component: Catalog,
});

function Catalog() {
  const { convexQueryClient } = Route.useRouteContext();
  const { model } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useQuery({
    ...convexQuery(api.showroom.list, {}),
    queryFn: convexQueryClient?.queryFn() ?? skipToken,
    placeholderData: cars,
  });
  return (
    <Showroom
      cars={data?.length ? data : cars}
      model={model}
      onSelect={(model) =>
        void navigate({ search: { model }, replace: true, resetScroll: false })
      }
    />
  );
}
