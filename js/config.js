/* =====================================================================
   CONFIGURAÇÃO DA LOJA — edite SÓ este arquivo para mudar o site.
   - Preços: em "precos", cada faixa diz: a partir de X unidades, preço Y.
   - Fotos: coloque o arquivo em img/produtos/ e troque o caminho em "img".
   - Para tirar um produto, apague o bloco { ... } dele.
   ===================================================================== */
window.LOJA = {
  nome: "Conect Imports",               // nome da sua marca
  slogan: "Sua ideia impressa em alta definição.",
  whatsapp: "5579991228309",            // DDI + DDD + número, só dígitos
  instagram: "",                        // sem o @ (vazio = não mostra)
  cidade: "Sua cidade - UF",
  prazo: "3 a 7 dias úteis",
  entrega: "Retirada ou entrega a combinar",

  categorias: [
    { id: "todos",    nome: "Todos" },
    { id: "canecas",  nome: "Canecas" },
    { id: "vestuario", nome: "Vestuário" },
    { id: "casa",     nome: "Casa & Decor" },
    { id: "brindes",  nome: "Brindes" }
  ],

  produtos: [
    {
      id: "caneca-branca", nome: "Caneca Branca 325ml", categoria: "canecas",
      img: "img/produtos/caneca-branca.svg", tag: "Mais pedida",
      descricao: "Cerâmica de alta qualidade com estampa 360° em cores vivas. Pode ir ao micro-ondas.",
      detalhes: ["Cerâmica AAA", "Arte 360°", "Caixinha inclusa"],
      precos: [ { min: 1, preco: 35 }, { min: 10, preco: 30 }, { min: 50, preco: 25 } ]
    },
    {
      id: "caneca-magica", nome: "Caneca Mágica", categoria: "canecas",
      img: "img/produtos/caneca-magica.svg", tag: "Efeito surpresa",
      descricao: "Preta por fora — revela a estampa quando recebe bebida quente.",
      detalhes: ["Muda de cor", "325ml", "Ótima para presente"],
      precos: [ { min: 1, preco: 55 }, { min: 10, preco: 48 } ]
    },
    {
      id: "caneca-colorida", nome: "Caneca Alça Colorida", categoria: "canecas",
      img: "img/produtos/caneca-colorida.svg",
      descricao: "Interior e alça coloridos. Escolha a cor que combina com a sua arte.",
      detalhes: ["8 cores", "325ml", "Cerâmica"],
      precos: [ { min: 1, preco: 42 }, { min: 10, preco: 37 } ]
    },
    {
      id: "camiseta", nome: "Camiseta Poliéster", categoria: "vestuario",
      img: "img/produtos/camiseta.svg", tag: "Estampa total",
      descricao: "Estampa frente, costas ou total. Tecido leve que não desbota.",
      detalhes: ["P ao GG", "100% poliéster", "Toque zero"],
      precos: [ { min: 1, preco: 45 }, { min: 10, preco: 38 }, { min: 30, preco: 32 } ]
    },
    {
      id: "bone", nome: "Boné Trucker", categoria: "vestuario",
      img: "img/produtos/bone.svg",
      descricao: "Frente sublimada com sua logo ou foto. Ajuste traseiro.",
      detalhes: ["Tela traseira", "Regulável"],
      precos: [ { min: 1, preco: 38 }, { min: 20, preco: 30 } ]
    },
    {
      id: "almofada", nome: "Almofada 40x40", categoria: "casa",
      img: "img/produtos/almofada.svg",
      descricao: "Capa com zíper e enchimento. Foto em alta definição dos dois lados.",
      detalhes: ["Com refil", "Zíper", "Frente e verso"],
      precos: [ { min: 1, preco: 49 }, { min: 10, preco: 42 } ]
    },
    {
      id: "azulejo", nome: "Azulejo 20x20", categoria: "casa",
      img: "img/produtos/azulejo.svg",
      descricao: "Quadro em azulejo com brilho. Acompanha suporte de mesa.",
      detalhes: ["Com suporte", "Brilho intenso"],
      precos: [ { min: 1, preco: 39 }, { min: 10, preco: 33 } ]
    },
    {
      id: "quebra-cabeca", nome: "Quebra-cabeça", categoria: "casa",
      img: "img/produtos/quebra-cabeca.svg",
      descricao: "A sua foto virando um quebra-cabeça. Presente criativo!",
      detalhes: ["A4", "60 peças", "Embalagem"],
      precos: [ { min: 1, preco: 35 } ]
    },
    {
      id: "mousepad", nome: "Mousepad", categoria: "brindes",
      img: "img/produtos/mousepad.svg",
      descricao: "Base antiderrapante e superfície lisa para precisão.",
      detalhes: ["22x18cm", "Antiderrapante"],
      precos: [ { min: 1, preco: 25 }, { min: 20, preco: 19 } ]
    },
    {
      id: "squeeze", nome: "Squeeze Alumínio", categoria: "brindes",
      img: "img/produtos/squeeze.svg",
      descricao: "Garrafa de alumínio 500ml com tampa e mosquetão.",
      detalhes: ["500ml", "Alumínio"],
      precos: [ { min: 1, preco: 45 }, { min: 20, preco: 38 } ]
    },
    {
      id: "chaveiro", nome: "Chaveiro", categoria: "brindes",
      img: "img/produtos/chaveiro.svg", tag: "Lembrancinha",
      descricao: "Chaveiro em MDF ou acrílico, frente e verso.",
      detalhes: ["Frente e verso", "Vários formatos"],
      precos: [ { min: 1, preco: 12 }, { min: 30, preco: 8 }, { min: 100, preco: 6 } ]
    },
    {
      id: "ecobag", nome: "Ecobag", categoria: "brindes",
      img: "img/produtos/ecobag.svg",
      descricao: "Sacola resistente, ideal para eventos e brindes de empresa.",
      detalhes: ["35x40cm", "Alça longa"],
      precos: [ { min: 1, preco: 29 }, { min: 30, preco: 22 } ]
    }
  ],

  // Galeria de trabalhos já feitos — coloque fotos em img/portfolio/
  portfolio: [
    { img: "img/portfolio/trabalho-1.svg", titulo: "Lembrança de casamento" },
    { img: "img/portfolio/trabalho-2.svg", titulo: "Kit brinde empresarial" },
    { img: "img/portfolio/trabalho-3.svg", titulo: "Festa de aniversário" },
    { img: "img/portfolio/trabalho-4.svg", titulo: "Canecas do time" },
    { img: "img/portfolio/trabalho-5.svg", titulo: "Almofada do pet" },
    { img: "img/portfolio/trabalho-6.svg", titulo: "Formatura 2026" }
  ]
};
