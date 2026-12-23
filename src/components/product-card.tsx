import { ExternalLink, Flame, Star } from "lucide-react";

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
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-neutral-950 px-2.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-wide text-white shadow-sm sm:left-3 sm:top-3">
          <Flame aria-hidden="true" className="size-3.5 text-primary" />
          Achadinho do dia
        </span>
        {desconto > 0 ? (
          <span className="absolute right-2.5 top-2.5 rounded-full bg-primary px-2.5 py-1 text-[0.7rem] font-extrabold text-primary-foreground shadow-sm sm:right-3 sm:top-3">
            -{desconto}%
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3.5 sm:gap-2.5 sm:p-5">
        <span className="w-fit rounded-full bg-accent px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-accent-foreground">
          {produto.categoria}
        </span>

        <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-snug text-foreground sm:min-h-12 sm:text-base">
          {produto.nome}
        </h3>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1 font-bold text-foreground">
            <Star aria-hidden="true" className="size-3.5 fill-star text-star" />
            {produto.avaliacao.toFixed(1).replace(".", ",")}
          </span>
          <span aria-hidden="true">•</span>
          <span>{formatarVendidos(produto.vendidos)} vendidos</span>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-1">
          <span className="text-lg font-extrabold tracking-tight text-primary sm:text-2xl">
            {formatarPreco(produto.preco)}
          </span>
          {produto.precoAntigo ? (
            <span className="text-xs text-muted-foreground line-through sm:text-sm">
              {formatarPreco(produto.precoAntigo)}
            </span>
          ) : null}
        </div>

        <a
          href={produto.link}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={`Ver ${produto.nome} na Shopee (abre em nova aba)`}
          className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-extrabold text-primary-foreground shadow-sm transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.99]"
        >
          Ver na Shopee
          <ExternalLink aria-hidden="true" className="size-4" />
        </a>
      </div>
    </article>
  );
}
