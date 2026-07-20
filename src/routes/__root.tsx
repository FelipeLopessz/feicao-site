import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
} from "@tanstack/react-router";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { CartDrawer } from "@/components/cart/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-black text-ink">404</h1>
        <h2 className="mt-4 font-display text-xl font-bold uppercase tracking-widest text-ink">
          Página não encontrada
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          O endereço que você acessou não existe ou foi movido.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-ink px-5 py-3 text-sm font-semibold uppercase tracking-widest text-cream hover:bg-brand"
          >
            Ir para o início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-bold uppercase tracking-widest text-ink">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tente novamente ou volte para o início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-ink px-4 py-2 text-sm font-semibold uppercase tracking-widest text-cream"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-md border border-ink/20 bg-cream px-4 py-2 text-sm font-semibold uppercase tracking-widest text-ink"
          >
            Início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Feição Calçados | Atacado e Varejo em Perdigão" },
      {
        name: "description",
        content:
          "Conheça os calçados Feição. Tênis infantis, chuteiras de salão e modelos casuais com preços para atacado e varejo em Perdigão.",
      },
      { name: "author", content: "Feição" },
      { property: "og:site_name", content: "Feição" },
      { property: "og:title", content: "Feição Calçados | Atacado e Varejo em Perdigão" },
      {
        property: "og:description",
        content:
          "Tênis infantis, chuteiras de salão e modelos casuais. Compre no atacado ou varejo pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-cream text-ink">
          <AnnouncementBar />
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
          <Footer />
          <WhatsAppFab />
          <CartDrawer />
        </div>
      </CartProvider>
    </QueryClientProvider>
  );
}
