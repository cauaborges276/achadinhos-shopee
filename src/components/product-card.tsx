import { ExternalLink, Star } from "lucide-react";

import { formatarPreco, formatarVendidos } from "@/lib/catalog";
import type { Produto } from "@/data/products";

interface ProductCardProps {
  produto: Produto;
  prioritaria?: boolean;
}

export function ProductCard({ produto, prioritaria = false }: ProductCardProps) {
  const desconto = produto.precoAntigo
    ? Math.round((1 - produto.preco / produto.precoAntigo) * 100)
    : 0;

  return (
    <article
      aria-label={produto.nome}
      className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border/70 bg-card text-card-foreground shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="relative aspect-square overflow-hidden bg-warm">
        <img
          src={produto.foto}
          alt={produto.nome}
          width={720}
          height={720}
          loading={prioritaria ? "eager" : "lazy"}
          fetchPriority={prioritaria ? "high" : "auto"}
          className="size-full object-cover transition duration-500 group-hover:scale-[1.035]"
        />
        {desconto > 0 ? (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-primary px-2.5 py-1 text-[0.7rem] font-extrabold text-primary-foreground shadow-sm sm:left-3 sm:top-3">
            -{desconto}%
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="mb-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-primary sm:text-xs">
          {produto.categoria}
        </p>
        <h2 className="min-h-10 text-sm font-bold leading-5 text-foreground sm:min-h-12 sm:text-base sm:leading-6">
          {produto.nome}
        </h2>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="text-lg font-extrabold tracking-tight text-primary sm:text-xl">
            {formatarPreco(produto.preco)}
          </p>
          {produto.precoAntigo ? (
            <p className="text-xs font-medium text-muted-foreground line-through sm:text-sm">
              {formatarPreco(produto.precoAntigo)}
            </p>
          ) : null}
        </div>

        <div
          className="mt-2.5 flex items-center gap-1"
          aria-label={`${produto.avaliacao} de 5 estrelas`}
        >
          <div className="flex items-center gap-0.5 text-star" aria-hidden="true">
            {Array.from({ length: 5 }, (_, indice) => (
              <Star key={indice} className="size-3 fill-current sm:size-3.5" strokeWidth={1.8} />
            ))}
          </div>
          <span className="ml-0.5 text-xs font-bold text-foreground">
            {produto.avaliacao.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}
          </span>
        </div>
        <p className="mt-1 text-xs font-medium text-muted-foreground sm:text-sm">
          {formatarVendidos(produto.vendidos)}
        </p>

        <a
          href={produto.link}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={`Ver ${produto.nome} na Shopee (abre em nova aba)`}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-2 py-2.5 text-center text-sm font-extrabold text-primary-foreground shadow-brand transition hover:bg-primary-strong focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] sm:min-h-12 sm:text-base"
        >
          <span>Ver na Shopee</span>
          <ExternalLink aria-hidden="true" className="size-4 shrink-0" strokeWidth={2.3} />
        </a>
      </div>
    </article>
  );
}
