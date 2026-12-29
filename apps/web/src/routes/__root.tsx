import type { ConvexQueryClient } from "@convex-dev/react-query";
import type { QueryClient } from "@tanstack/react-query";

import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouteContext,
  useMatches,
} from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { lazy, Suspense } from "react";

import { Toaster } from "@/components/ui/toast";
import CurrentUserProvider from "@/components/current-user-provider";
import { RouterDevtoolsProvider } from "@/components/router-devtools-provider";
import { authClient } from "@/lib/auth-client";
import { analytics, appConfig } from "@/lib/app";
import { getInitialToken } from "@/lib/auth-server";
import { baseLocale, getLocale } from "@/paraglide/runtime.js";

import Header from "../components/header";
import ErrorBoundary from "../components/error-boundary";
import NotFound from "../components/not-found";
import appCss from "../index.css?url";
import { ThemeProvider } from "@/components/theme-provider";

// Only the initial document needs a server token. The provider owns it after hydration.
const readInitialToken = createIsomorphicFn()
  .server(() => getInitialToken())
  .client(() => null);

const PostHogProvider = lazy(() =>
  import("posthog-js/react").then((module) => ({ default: module.PostHogProvider })),
);

function Analytics({ children }: React.PropsWithChildren) {
  if (!analytics) return children;
  return (
    <Suspense fallback={children}>
      <PostHogProvider {...analytics}>{children}</PostHogProvider>
    </Suspense>
  );
}

interface RouterAppContext {
  queryClient: QueryClient;
  convexQueryClient: ConvexQueryClient | null;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: appConfig.name,
      },
    ],
    links: [
      { rel: "icon", href: appConfig.logo },
      {
        rel: "icon",
        href: "/generated/icon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        rel: "apple-touch-icon",
        href: "/generated/icon-180.png",
        sizes: "180x180",
      },
      {
        rel: "manifest",
        href:
          getLocale() === baseLocale
            ? "/generated/site.webmanifest"
            : `/generated/site-${getLocale()}.webmanifest`,
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  component: RootDocument,
  beforeLoad: async ({ context }) => {
    const initialToken = await readInitialToken();
    if (initialToken) {
      context.convexQueryClient?.serverHttpClient?.setAuth(initialToken);
    }
    return { initialToken };
  },
  errorComponent: ErrorBoundary,
  notFoundComponent: NotFound,
});

function SessionProvider({ children }: React.PropsWithChildren) {
  const context = useRouteContext({ from: Route.id });
  if (!context.convexQueryClient) return children;
  return (
    <ConvexBetterAuthProvider
      client={context.convexQueryClient.convexClient}
      authClient={authClient}
      initialToken={context.initialToken}
    >
      <CurrentUserProvider>{children}</CurrentUserProvider>
    </ConvexBetterAuthProvider>
  );
}

function RootDocument() {
  const context = useRouteContext({ from: Route.id });
  const inShowroom = useMatches({ select: (matches) => matches.at(-1)?.routeId === "/" });
  return (
    <html lang={getLocale()} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <Analytics>
          <ThemeProvider
            attribute="class"
            defaultTheme={appConfig.theme.default}
            disableTransitionOnChange
            storageKey={appConfig.theme.storageKey}
          >
            <SessionProvider>
              <RouterDevtoolsProvider>
                {!inShowroom && context.convexQueryClient && <Header />}
                <main id="main">
                  <Outlet />
                </main>
              </RouterDevtoolsProvider>
            </SessionProvider>
            <Toaster />
            <Scripts />
          </ThemeProvider>
        </Analytics>
      </body>
    </html>
  );
}
