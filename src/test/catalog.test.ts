import { describe, expect, it } from "vitest";

import { produtos } from "@/data/products";
import { filtrarProdutos, formatarPreco, formatarVendidos } from "@/lib/catalog";

describe("catálogo", () => {
  it("filtra pelo nome sem diferenciar maiúsculas ou acentos", () => {
    const resultado = filtrarProdutos(produtos, "BIQUINI", "Todos");

    expect(resultado.map((produto) => produto.nome)).toEqual(["Biquíni Terracota com Amarração"]);
  });

  it("mostra somente produtos da categoria escolhida", () => {
    const resultado = filtrarProdutos(produtos, "", "Masculino");

    expect(resultado).toHaveLength(2);
    expect(resultado.every((produto) => produto.categoria === "Masculino")).toBe(true);
  });

  it("combina categoria e busca pelo nome", () => {
    const resultado = filtrarProdutos(produtos, "vestido", "Plus Size");

    expect(resultado.map((produto) => produto.nome)).toEqual(["Vestido Plus Size Floral Midi"]);
  });

  it("formata preço e quantidade vendida em português", () => {
    expect(formatarPreco(89.9)).toBe("R$ 89,90");
    expect(formatarVendidos(12700)).toBe("12,7 mil vendidos");
  });
});
