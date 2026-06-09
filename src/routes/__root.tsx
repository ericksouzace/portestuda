import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { registerPWA } from "../lib/pwa";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="max-w-md text-center card-glass rounded-2xl p-8">
        <h1 className="text-6xl font-bold text-gold">404</h1>
        <p className="mt-3 text-muted-foreground">Página não encontrada.</p>
        <Link to="/" className="btn-primary inline-block mt-6">
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);

  return (
    <div className="flex min-h-dvh items-center justify-center px-4">
      <div className="max-w-md text-center card-glass rounded-2xl p-8">
        <h1 className="text-2xl font-semibold">Algo deu errado</h1>
        <p className="mt-2 text-sm text-muted-foreground">Tente novamente.</p>
        <button onClick={reset} className="btn-primary mt-6">
          Tentar novamente
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { name: "theme-color", content: "#f8f2df" },
      { title: "PortOrtJrd" },
      {
        name: "description",
        content:
          "Estudo rápido e fiel ao slide de Português Jurídico. Resumos, flashcards, questões e simulado.",
      },
      { property: "og:title", content: "PortOrtJrd" },
      {
        property: "og:description",
        content:
          "Estudo rápido e fiel ao slide de Português Jurídico. Resumos, flashcards, questões e simulado.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "PortOrtJrd" },
      {
        name: "twitter:description",
        content:
          "Estudo rápido e fiel ao slide de Português Jurídico. Resumos, flashcards, questões e simulado.",
      },
      {
        property: "og:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/6ac6943d-0425-4205-a32d-b1d078e9aa3b",
      },
      {
        name: "twitter:image",
        content:
          "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/6ac6943d-0425-4205-a32d-b1d078e9aa3b",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "description", content: "Jurídico Flash: PWA para estudar Português Jurídico com base em um único PDF." },
      { property: "og:description", content: "Jurídico Flash: PWA para estudar Português Jurídico com base em um único PDF." },
      { name: "twitter:description", content: "Jurídico Flash: PWA para estudar Português Jurídico com base em um único PDF." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/331efc01-afc7-470b-94f9-50568a815999/id-preview-711b4bba--bd898cc8-abd0-4754-b82a-2fb3e9d74cf6.lovable.app-1781039489156.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/331efc01-afc7-470b-94f9-50568a815999/id-preview-711b4bba--bd898cc8-abd0-4754-b82a-2fb3e9d74cf6.lovable.app-1781039489156.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "icon", href: "/icon-192.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/icon-192.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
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

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    registerPWA();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}