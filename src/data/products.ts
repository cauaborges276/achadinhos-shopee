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
 * - foto é a URL direta da foto principal do anúncio na Shopee.
 * - link é o link de afiliado real de cada produto.
 */
export const produtos: readonly Produto[] = [
  {
    nome: "Vestido canelado midi",
    categoria: "Feminino",
    preco: 54.94,
    avaliacao: 4.8,
    vendidos: 5000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820mb-mq2a2dr4mbk0d5",
    link: "https://s.shopee.com.br/9fNSenqjeP",
  },
  {
    nome: "Conjunto alfaiataria pantalona + colete",
    categoria: "Feminino",
    preco: 79.9,
    avaliacao: 4.8,
    vendidos: 40000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mh6lnpjrx2x137",
    link: "https://s.shopee.com.br/1W1kvoQAFT",
  },
  {
    nome: "Biquíni de fita suplex",
    categoria: "Feminino",
    preco: 39.9,
    avaliacao: 4.9,
    vendidos: 50000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-md0tojbgqb5t2a",
    link: "https://s.shopee.com.br/4LLwJ2F2iB",
  },
  {
    nome: "Cropped halter suplex",
    categoria: "Feminino",
    preco: 39.9,
    avaliacao: 4.8,
    vendidos: 5000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820ly-mrklwegrgq9x5d",
    link: "https://s.shopee.com.br/3VmpJWiD3L",
  },
  {
    nome: "Calça jeans wide leg",
    categoria: "Feminino",
    preco: 69.9,
    avaliacao: 4.8,
    vendidos: 70000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m7tz7imdb29uf2",
    link: "https://s.shopee.com.br/7VIy4toVZD",
  },
  {
    nome: "Bolsa de ombro com corrente",
    categoria: "Acessórios",
    preco: 69.29,
    avaliacao: 4.9,
    vendidos: 9000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820lp-mstpal90d8g683",
    link: "https://s.shopee.com.br/907lrfqqi6",
  },
  {
    nome: "Vestido plus size midi alfaiataria",
    categoria: "Plus Size",
    preco: 72.99,
    avaliacao: 4.9,
    vendidos: 3000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820mb-moua1xebw1s6c6",
    link: "https://s.shopee.com.br/30qYifMQil",
  },
  {
    nome: "Conjunto fitness yoga",
    categoria: "Fitness",
    preco: 69.99,
    avaliacao: 4.9,
    vendidos: 2000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820lf-mtsdfy218r294f",
    link: "https://s.shopee.com.br/qm48hlwSZ",
  },
  {
    nome: "Kit 6 cuecas boxer Reebok",
    categoria: "Masculino",
    preco: 69.9,
    avaliacao: 4.8,
    vendidos: 60000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-m6ppwq7siog783",
    link: "https://s.shopee.com.br/LpnXnnVgn",
  },
  {
    nome: "Tênis feminino casual Vizzano",
    categoria: "Feminino",
    preco: 113.4,
    avaliacao: 5.0,
    vendidos: 10000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820lz-mu9absqxz9j43f",
    link: "https://s.shopee.com.br/2VuI81HXEN",
  },
  {
    nome: "Bolsa ROMANTIC CROWN",
    categoria: "Feminino",
    preco: 69.99,
    avaliacao: 5.0,
    vendidos: 20000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820lk-mwaxz4a3uigxd5",
    link: "https://s.shopee.com.br/1qed0NZ1YP",
  },
  {
    nome: "Kit 3 Cropped Canelado",
    categoria: "Feminino",
    preco: 47.99,
    avaliacao: 4.9,
    vendidos: 40000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820lr-muied2gljx8i6d",
    link: "https://s.shopee.com.br/1LiMPSavZK",
  },
  {
    nome: "Kit 4 Calcinhas Plus Size Sem Costura",
    categoria: "Feminino",
    preco: 49.9,
    precoAntigo: 77.0,
    avaliacao: 4.8,
    vendidos: 6000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820lk-mqdgn6fsotmo63",
    link: "https://s.shopee.com.br/1W1mblaIEN",
  },
  {
    nome: "Vestido midi canelado de alça",
    categoria: "Feminino",
    preco: 37.92,
    precoAntigo: 49.9,
    avaliacao: 4.8,
    vendidos: 960,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-820ln-mq53clq001kx8f",
    link: "https://s.shopee.com.br/2LatbIX7XY",
  },
  {
    nome: "Macacão ribana canelada",
    categoria: "Feminino",
    preco: 48.9,
    precoAntigo: 54.9,
    avaliacao: 4.9,
    vendidos: 1000,
    foto: "https://down-br.img.susercontent.com/file/br-11134207-81ztc-mk9xzygyercx6e",
    link: "https://s.shopee.com.br/2VuJnbWUCb",
  },
];
