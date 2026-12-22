import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX, X } from "lucide-react";
import { z } from "zod";

import { ProductCard } from "@/components/product-card";
import { StoreHeader } from "@/components/store-header";
import { categorias, produtos, type Categoria } from "@/data/products";
import { filtrarProdutos } from "@/lib/catalog";

const buscaSchema = z.object({
  q: z.string().default("").catch(""),
  categoria: z.string().default("Todos").catch("Todos"),
});

export const Route = createFileRoute("/")({
  validateSearch: buscaSchema,
  head: () => ({
    meta: [
      { title: "Achadinhos do Cauã | Moda selecionada pra você" },
      {
        name: "description",
        content:
          "Descubra os produtos de moda mais vendidos, selecionados pelo Cauã. Encontre seu favorito e veja direto na Shopee.",
      },
      { property: "og:title", content: "Achadinhos do Cauã | Moda selecionada pra você" },
      {
        property: "og:description",
        content:
          "Os produtos mais vendidos, selecionados pra você. Confira os achadinhos de moda do Cauã.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const busca = Route.useSearch();
  const navegar = Route.useNavigate();
  const categoriaAtiva: Categoria = categorias.includes(busca.categoria as Categoria)
    ? (busca.categoria as Categoria)
    : "Todos";
  const produtosFiltrados = filtrarProdutos(produtos, busca.q, categoriaAtiva);
  const haFiltros = busca.q.length > 0 || categoriaAtiva !== "Todos";

  function alterarBusca(valor: string) {
    void navegar({
      to: ".",
      replace: true,
      search: (anterior) => ({ ...anterior, q: valor }),
    });
  }

  function alterarCategoria(categoria: Categoria) {
    void navegar({
      to: ".",
      search: (anterior) => ({ ...anterior, categoria }),
    });
  }

  function limparFiltros() {
    void navegar({ to: ".", search: { q: "", categoria: "Todos" } });
  }

  return (
    <div className="min-h-screen bg-background">
      <StoreHeader />

      <main className="mx-auto w-full max-w-6xl px-4 pb-14 pt-6 sm:px-8 sm:pt-8">
        <section aria-label="Buscar e filtrar produtos" className="mb-7">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <label htmlFor="busca-produtos" className="sr-only">
              Buscar produto pelo nome
            </label>
            <input
              id="busca-produtos"
              type="search"
              value={busca.q}
              onChange={(evento) => alterarBusca(evento.target.value)}
              placeholder="O que você está procurando?"
              autoComplete="off"
              className="min-h-14 w-full rounded-2xl border border-border bg-card py-3 pl-12 pr-12 text-base font-medium text-foreground shadow-card outline-hidden transition placeholder:text-muted-foreground/80 focus:border-primary focus:ring-3 focus:ring-primary/15"
            />
            {busca.q ? (
              <button
                type="button"
                onClick={() => alterarBusca("")}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            ) : null}
          </div>

          <div
            className="mt-4 flex gap-2.5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="group"
            aria-label="Filtrar por categoria"
          >
            {categorias.map((categoria) => {
              const ativa = categoria === categoriaAtiva;
              return (
                <button
                  key={categoria}
                  type="button"
                  aria-pressed={ativa}
                  onClick={() => alterarCategoria(categoria)}
                  className={`min-h-11 shrink-0 rounded-full border px-5 py-2.5 text-sm font-bold transition focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 sm:min-h-12 ${
                    ativa
                      ? "border-primary bg-primary text-primary-foreground shadow-brand"
                      : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent hover:text-primary"
                  }`}
                >
                  {categoria}
                </button>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="titulo-catalogo">
          <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Só coisa boa
              </p>
              <h2
                id="titulo-catalogo"
                className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl"
              >
                {categoriaAtiva === "Todos" ? "Achadinhos em destaque" : categoriaAtiva}
              </h2>
            </div>
            <p
              data-testid="total-produtos"
              aria-live="polite"
              className="shrink-0 text-sm font-semibold text-muted-foreground"
            >
              {produtosFiltrados.length} {produtosFiltrados.length === 1 ? "item" : "itens"}
            </p>
          </div>

          {produtosFiltrados.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              {produtosFiltrados.map((produto, indice) => (
                <ProductCard key={produto.nome} produto={produto} prioritaria={indice < 2} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-14 text-center shadow-card">
              <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-accent text-primary">
                <SearchX aria-hidden="true" className="size-7" />
              </div>
              <h3 className="text-xl font-extrabold text-foreground">Nenhum achadinho por aqui</h3>
              <p className="mt-2 max-w-sm text-base leading-relaxed text-muted-foreground">
                Tente buscar outro nome ou voltar para todos os produtos.
              </p>
              {haFiltros ? (
                <button
                  type="button"
                  onClick={limparFiltros}
                  className="mt-6 min-h-12 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:bg-primary-strong focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Limpar filtros
                </button>
              ) : null}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-primary/10 bg-warm">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-8 text-center sm:px-8">
          <p className="font-display text-xl font-bold text-foreground">
            Achadinhos <span className="text-primary">do Cauã</span>
          </p>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Este site contém links de afiliado. Ao comprar por eles, você ajuda o criador sem pagar
            nada a mais.
          </p>
        </div>
      </footer>
    </div>
  );
}
