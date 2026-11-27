/* */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import "../styles.css";
import { reportLovableError } from "../lib/lovable-error-reporting";
import GlobalSectionBlobs from "@/components/rckt/GlobalSectionBlobs";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { CookieConsentBanner, SiteAnalytics } from "@/components/rckt/SiteMeasurement";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o se ha movido.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página no se cargó
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo falló de nuestro lado. Prueba a recargar o vuelve al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "RCKT — Sistemas que convierten demanda en ventas" },
      { name: "description", content: "Diseñamos y operamos sistemas que convierten demanda en ventas: campañas, conversaciones de WhatsApp, CRM e IA supervisada, medidos hasta el ingreso." },
      { name: "author", content: "RCKT" },
      { property: "og:title", content: "RCKT — Sistemas que convierten demanda en ventas" },
      { property: "og:description", content: "Diseñamos y operamos sistemas que convierten demanda en ventas: campañas, conversaciones de WhatsApp, CRM e IA supervisada, medidos hasta el ingreso." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Inter+Tight:wght@400;500;600;700&family=Homemade+Apple&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://api.fontshare.com/v2/css?f[]=switzer@400,500,600,700,800,900&display=swap",
      },
    ],
    scripts: [
      {
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});(function(){var choice=null;try{var saved=localStorage.getItem('rckt-cookie-consent');if(saved==='granted'||saved==='denied')choice=saved;var a=JSON.parse(localStorage.getItem('cookie_consent_analytics')||'null');var m=JSON.parse(localStorage.getItem('cookie_consent_advertising')||'null');if(a&&m&&a.choice===m.choice&&(a.choice==='granted'||a.choice==='denied')&&typeof a.at==='number'&&(a.choice==='denied'||Date.now()-a.at<365*86400000))choice=a.choice;}catch(e){}if(navigator.globalPrivacyControl===true)choice='denied';if(choice)gtag('consent','update',{analytics_storage:choice,ad_storage:choice,ad_user_data:choice,ad_personalization:choice});})();`,
      },
      {
        children: `(function(){var d=false;try{var t=localStorage.getItem('rckt-theme');if(t==='dark'){d=true;}else if(t!=='light'){d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;}}catch(e){d=false;}var r=document.documentElement;r.classList.toggle('dark',!!d);r.setAttribute('data-theme',d?'dark':'light');})();`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es-419" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

// Landings de campaña con diseño propio: no llevan los blobs ni el fondo editorial del sitio.
const LANDING_NO_BLOBS_PREFIXES = [
  "/lp/clinicas-esteticas-ia",
  "/lp/chatgpt-ads-clinicas-esteticas",
  "/lp/chatgpt-ads-academias",
];

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (l) => l.pathname });
  const hideBlobs = LANDING_NO_BLOBS_PREFIXES.some((p) => pathname.startsWith(p));
  const isInternalRoute = pathname === "/rckt-equipo" || pathname.startsWith("/ops");

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <LanguageProvider>
        <Outlet />
        {!hideBlobs && <GlobalSectionBlobs />}
        <SiteAnalytics />
        {!isInternalRoute && <CookieConsentBanner />}
      </LanguageProvider>
    </QueryClientProvider>
  );
}
