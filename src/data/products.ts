import biquiniTerracota from "@/assets/products/biquini-terracota.asset.json";
import bolsaCorrente from "@/assets/products/bolsa-corrente.asset.json";
import calcaPantalona from "@/assets/products/calca-pantalona.asset.json";
import conjuntoAlfaiataria from "@/assets/products/conjunto-alfaiataria.asset.json";
import conjuntoFitness from "@/assets/products/conjunto-fitness.asset.json";
import croppedHalter from "@/assets/products/cropped-halter.asset.json";
import kitCuecaBoxer from "@/assets/products/kit-cueca-boxer.asset.json";
import vestidoCaneladoMidi from "@/assets/products/vestido-canelado-midi.asset.json";
import vestidoPlusSize from "@/assets/products/vestido-plus-size.asset.json";

export const categorias = [
  "Todos",
  "Feminino",
  "Masculino",
  "Plus Size",
  "Fitness",
  "Acessórios",
] as const;

export type Categoria = (typeof categorias)[number];
export type CategoriaProduto = Exclude<Categoria, "Todos">;

export interface Produto {
  nome: string;
  categoria: CategoriaProduto;
  preco: number;
  precoAntigo?: number;
  avaliacao: number;
  vendidos: number;
  foto: string;
  link: string;
}

/*
 * EDITE A VITRINE AQUI
 * - preco e precoAntigo usam ponto para os centavos: 89.90 = R$ 89,90.
 * - Para tirar o desconto, apague a linha precoAntigo.
 * - vendidos é um número: 12700 aparece como "12,7 mil vendidos".
 * - Os links abaixo são os links de afiliado reais de cada produto.
 */
export const produtos: readonly Produto[] = [
  {
    nome: "Vestido canelado midi",
    categoria: "Feminino",
    preco: 54.94,
    avaliacao: 4.8,
    vendidos: 5000,
    foto: vestidoCaneladoMidi.url,
    link: "https://s.shopee.com.br/9fNSenqjeP",
  },
  {
    nome: "Conjunto alfaiataria pantalona + colete",
    categoria: "Feminino",
    preco: 79.9,
    avaliacao: 4.8,
    vendidos: 40000,
    foto: conjuntoAlfaiataria.url,
    link: "https://s.shopee.com.br/1W1kvoQAFT",
  },
  {
    nome: "Biquíni de fita suplex",
    categoria: "Feminino",
    preco: 39.9,
    avaliacao: 4.9,
    vendidos: 50000,
    foto: biquiniTerracota.url,
    link: "https://s.shopee.com.br/4LLwJ2F2iB",
  },
  {
    nome: "Cropped halter suplex",
    categoria: "Feminino",
    preco: 39.9,
    avaliacao: 4.8,
    vendidos: 5000,
    foto: croppedHalter.url,
    link: "https://s.shopee.com.br/3VmpJWiD3L",
  },
  {
    nome: "Calça jeans wide leg",
    categoria: "Feminino",
    preco: 69.9,
    avaliacao: 4.8,
    vendidos: 70000,
    foto: calcaPantalona.url,
    link: "https://s.shopee.com.br/7VIy4toVZD",
  },
  {
    nome: "Bolsa de ombro com corrente",
    categoria: "Acessórios",
    preco: 69.29,
    avaliacao: 4.9,
    vendidos: 9000,
    foto: bolsaCorrente.url,
    link: "https://s.shopee.com.br/907lrfqqi6",
  },
  {
    nome: "Vestido plus size midi alfaiataria",
    categoria: "Plus Size",
    preco: 72.99,
    avaliacao: 4.9,
    vendidos: 3000,
    foto: vestidoPlusSize.url,
    link: "https://s.shopee.com.br/30qYifMQil",
  },
  {
    nome: "Conjunto fitness yoga",
    categoria: "Fitness",
    preco: 69.99,
    avaliacao: 4.9,
    vendidos: 2000,
    foto: conjuntoFitness.url,
    link: "https://s.shopee.com.br/qm48hlwSZ",
  },
  {
    nome: "Kit 6 cuecas boxer Reebok",
    categoria: "Masculino",
    preco: 69.9,
    avaliacao: 4.8,
    vendidos: 60000,
    foto: kitCuecaBoxer.url,
    link: "https://s.shopee.com.br/LpnXnnVgn",
  },
  {
    nome: "Tênis feminino casual Vizzano",
    categoria: "Feminino",
    preco: 113.4,
    avaliacao: 5.0,
    vendidos: 10000,
    foto: conjuntoFitness.url,
    link: "https://s.shopee.com.br/2VuI81HXEN",
  },
];
