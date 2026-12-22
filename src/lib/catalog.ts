import type { Categoria, Produto } from "@/data/products";

const precoFormatado = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const numeroCompacto = new Intl.NumberFormat("pt-BR", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLocaleLowerCase("pt-BR");
}

export function filtrarProdutos(
  lista: readonly Produto[],
  busca: string,
  categoria: Categoria,
): readonly Produto[] {
  const termo = normalizarTexto(busca);

  return lista.filter((produto) => {
    const mesmaCategoria = categoria === "Todos" || produto.categoria === categoria;
    const mesmoNome = termo.length === 0 || normalizarTexto(produto.nome).includes(termo);
    return mesmaCategoria && mesmoNome;
  });
}

export function formatarPreco(valor: number): string {
  return precoFormatado.format(valor);
}

export function formatarVendidos(quantidade: number): string {
  return `${numeroCompacto.format(quantidade)} vendidos`;
}
