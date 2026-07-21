import { Link } from "@tanstack/react-router";
import { ArrowUp, Truck } from "lucide-react";
import { LogoWordmark } from "@/components/brand/Logo";
import { storeConfig, whatsappLink } from "@/config/store";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-ink text-cream">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <LogoWordmark className="text-cream" />
            <p className="mt-4 max-w-xs text-sm text-cream/70">{storeConfig.slogan}.</p>
          </div>
          <FooterCol title="Produtos">
            <FooterLink to="/infantil">Infantil</FooterLink>
            <FooterLink to="/adulto">Adulto</FooterLink>
            <FooterLink to="/chuteiras">Chuteiras</FooterLink>
            <FooterLink to="/casual">Casual</FooterLink>
            <FooterLink to="/produtos">Todos os produtos</FooterLink>
          </FooterCol>
          <FooterCol title="Atendimento">
            <FooterLink to="/atacado">Comprar no atacado</FooterLink>
            <FooterLink to="/produtos">Comprar no varejo</FooterLink>
            <FooterLink to="/sacola">Sacola e cálculo de frete</FooterLink>
            <li>
              <a
                href={whatsappLink("Olá, vim pelo site da Feição.")}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-cream/70 transition-colors hover:text-brand"
              >
                WhatsApp
              </a>
            </li>
          </FooterCol>
          <FooterCol title="Envio e contato">
            <li className="flex items-start gap-2 text-sm leading-relaxed text-cream/70">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              Somente envio. O frete é calculado na sacola antes da finalização.
            </li>
            <li className="pt-2 text-sm text-cream/70">
              Contato:{" "}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="text-cream hover:text-brand"
              >
                {storeConfig.phoneDisplay}
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Feição. Todos os direitos reservados.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-md border border-cream/20 px-3 py-2 text-cream transition-colors hover:border-brand hover:text-brand"
          >
            Voltar ao topo <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream">{title}</h4>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-sm text-cream/70 transition-colors hover:text-brand">
        {children}
      </Link>
    </li>
  );
}
