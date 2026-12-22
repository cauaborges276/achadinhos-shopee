import biquiniTerracota from "@/assets/products/biquini-terracota.asset.json";
import bolsaCorrente from "@/assets/products/bolsa-corrente.asset.json";
import calcaPantalona from "@/assets/products/calca-pantalona.asset.json";
import camisaPoloMasculina from "@/assets/products/camisa-polo-masculina.asset.json";
import conjuntoAlfaiataria from "@/assets/products/conjunto-alfaiataria.asset.json";
import conjuntoFitness from "@/assets/products/conjunto-fitness.asset.json";
import croppedHalter from "@/assets/products/cropped-halter.asset.json";
import kitBijuteria from "@/assets/products/kit-bijuteria.asset.json";
import kitCuecaBoxer from "@/assets/products/kit-cueca-boxer.asset.json";
import oculosSolUv400 from "@/assets/products/oculos-sol-uv400.asset.json";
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
 * - Os links abaixo são demonstrações que pesquisam o item na Shopee.
 *   Substitua cada um pelo seu link de afiliado do produto.
 */
export const produtos: readonly Produto[] = [
  {
    nome: "Vestido Canelado Midi",
    categoria: "Feminino",
    preco: 89.9,
    precoAntigo: 119.9,
    avaliacao: 4.8,
    vendidos: 12700,
    foto: vestidoCaneladoMidi.url,
    link: "https://shopee.com.br/search?keyword=vestido%20canelado%20midi",
  },
  {
    nome: "Conjunto Alfaiataria Feminino",
    categoria: "Feminino",
    preco: 139.9,
    precoAntigo: 189.9,
    avaliacao: 4.9,
    vendidos: 8300,
    foto: conjuntoAlfaiataria.url,
    link: "https://shopee.com.br/search?keyword=conjunto%20alfaiataria%20feminino",
  },
  {
    nome: "Biquíni Terracota com Amarração",
    categoria: "Feminino",
    preco: 59.9,
    precoAntigo: 79.9,
    avaliacao: 4.7,
    vendidos: 15400,
    foto: biquiniTerracota.url,
    link: "https://shopee.com.br/search?keyword=biquini%20terracota%20amarracao",
  },
  {
    nome: "Cropped Halter Preto",
    categoria: "Feminino",
    preco: 35.9,
    avaliacao: 4.8,
    vendidos: 22100,
    foto: croppedHalter.url,
    link: "https://shopee.com.br/search?keyword=cropped%20halter%20preto",
  },
  {
    nome: "Calça Pantalona Verde",
    categoria: "Feminino",
    preco: 79.9,
    precoAntigo: 99.9,
    avaliacao: 4.8,
    vendidos: 9700,
    foto: calcaPantalona.url,
    link: "https://shopee.com.br/search?keyword=calca%20pantalona%20verde",
  },
  {
    nome: "Bolsa de Ombro com Corrente",
    categoria: "Acessórios",
    preco: 69.9,
    precoAntigo: 89.9,
    avaliacao: 4.9,
    vendidos: 18300,
    foto: bolsaCorrente.url,
    link: "https://shopee.com.br/search?keyword=bolsa%20ombro%20corrente",
  },
  {
    nome: "Óculos de Sol UV400 Tartaruga",
    categoria: "Acessórios",
    preco: 29.9,
    avaliacao: 4.7,
    vendidos: 31200,
    foto: oculosSolUv400.url,
    link: "https://shopee.com.br/search?keyword=oculos%20sol%20uv400%20tartaruga",
  },
  {
    nome: "Vestido Plus Size Floral Midi",
    categoria: "Plus Size",
    preco: 99.9,
    precoAntigo: 129.9,
    avaliacao: 4.9,
    vendidos: 6400,
    foto: vestidoPlusSize.url,
    link: "https://shopee.com.br/search?keyword=vestido%20plus%20size%20floral%20midi",
  },
  {
    nome: "Conjunto Fitness Coral",
    categoria: "Fitness",
    preco: 74.9,
    precoAntigo: 99.9,
    avaliacao: 4.8,
    vendidos: 11200,
    foto: conjuntoFitness.url,
    link: "https://shopee.com.br/search?keyword=conjunto%20fitness%20coral",
  },
  {
    nome: "Kit Cueca Boxer com 3",
    categoria: "Masculino",
    preco: 49.9,
    avaliacao: 4.9,
    vendidos: 27600,
    foto: kitCuecaBoxer.url,
    link: "https://shopee.com.br/search?keyword=kit%20cueca%20boxer%203",
  },
  {
    nome: "Camisa Polo Masculina Azul",
    categoria: "Masculino",
    preco: 69.9,
    precoAntigo: 89.9,
    avaliacao: 4.8,
    vendidos: 19800,
    foto: camisaPoloMasculina.url,
    link: "https://shopee.com.br/search?keyword=camisa%20polo%20masculina%20azul",
  },
  {
    nome: "Kit Bijuteria Dourada",
    categoria: "Acessórios",
    preco: 39.9,
    avaliacao: 4.7,
    vendidos: 14700,
    foto: kitBijuteria.url,
    link: "https://shopee.com.br/search?keyword=kit%20bijuteria%20dourada",
  },
];
