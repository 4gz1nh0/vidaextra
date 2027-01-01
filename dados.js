// VIDA EXTRA — ÚNICO arquivo para atualizar todo dia.
// Só coloque aqui o que JÁ FOI PUBLICADO. Depois de editar, abra index.html e confira.
//
// Quando sair uma parte nova:
//  1. Na parte anterior, em "episodios", preencha "venceu" com a palavra que ganhou.
//  2. Copie um bloco de episódio, cole no fim da lista e troque número, título, resumo, links e opções.
//     Capa: salve em img/capa-N.webp (486 x 864).
//  3. Troque o bloco "votacao" (pergunta, opções e hora em que fecha).
//  4. Se mudou, ajuste "nico" (vida, nível) e "personagens".
// A parte atual e os botões de voto usam sempre o ÚLTIMO episódio da lista.
window.VIDA_EXTRA = {
  totalDePartes: 20,

  nico: { nivel: 7, vida: 4, vidaMaxima: 120 },

  votacao: {
    fecha: "2027-01-02T12:00:00-03:00",       // horário de Recife/Brasília
    pergunta: "Aceitar ou recusar?",
    contexto: "O pai oferece um nome novo, e uma corrente já entrou por baixo da porta.",
    opcoes: [                                  // "imagem" é opcional
      { palavra: "ACEITAR", cor: "coral", texto: "O pai dá um nome novo ao Nico, mas a dívida enxerga e leva ele para a casa dela." },
      { palavra: "RECUSAR", cor: "azul", texto: "A dívida não acha o Nico, mas engole a casa e os dois fogem de Vau para sempre." }
    ]
  },

  episodios: [
    {
      parte: 1, titulo: "Se eu morrer aqui, perco tudo", capa: "img/capa-1.webp",
      resumo: "Nico vence o Tatu-Rei com 10 de vida e acha o sininho do pai que sumiu.",
      opcoes: ["DESCER", "VOLTAR"], venceu: "DESCER",
      instagram: "https://www.instagram.com/reel/DhQ-dO8TnmT/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7722236731055000884",
      youtube: "https://www.youtube.com/shorts/h-vp82Q81m0"
    },
    {
      parte: 2, titulo: "Meu nome no livro", capa: "img/capa-2.webp",
      resumo: "Lá embaixo, o Cobrador anota cada vida extra. O pai desceu para pagar a do filho.",
      opcoes: ["FICAR", "SUBIR"], venceu: "SUBIR",
      instagram: "https://www.instagram.com/reel/DhTi3GbBMD7/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7722607253668302088",
      youtube: "https://www.youtube.com/shorts/xxGZC1Pv_rA"
    },
    {
      parte: 3, titulo: "Abandonei meu pai", capa: "img/capa-3.webp",
      resumo: "O Cobrador apaga Vau do Sino casa por casa. Só o sino segura ele.",
      opcoes: ["TOCAR", "CALAR"], venceu: "CALAR",
      instagram: "https://www.instagram.com/reel/DhWHnj6ii-x/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7722978488872979713",
      youtube: "https://www.youtube.com/shorts/0kOonocukSI"
    },
    {
      parte: 4, titulo: "Ninguém mais volta", capa: "img/capa-4.webp",
      resumo: "O Cobrador fica preso no sino rachado. O preço: a vila inteira perde a vida extra.",
      opcoes: ["RISCAR", "QUEIMAR"], venceu: "QUEIMAR",
      instagram: "https://www.instagram.com/reel/DhYsfdxhOut/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7723349516279237909",
      youtube: "https://www.youtube.com/shorts/5G50eXc_cbk"
    },
    {
      parte: 5, titulo: "Meu pai me esqueceu", capa: "img/capa-5.webp",
      resumo: "O livro queima e todos voltam. Mas o nome do Nico queimou junto, e a dívida não.",
      opcoes: ["PAI", "LIA"], venceu: "LIA",
      instagram: "https://www.instagram.com/reel/DhbRPb7xcKZ/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7723720481144179974",
      youtube: "https://www.youtube.com/shorts/_PvVabY8oUY"
    },
    {
      parte: 6, titulo: "Sete flechas", capa: "img/capa-6.webp",
      resumo: "A corrente leva o pai. Na frente do poço, uma arqueira gasta sete flechas em cima do Nico.",
      opcoes: ["POÇO", "FLORESTA"], venceu: "FLORESTA",
      instagram: "https://www.instagram.com/reel/Dhd1948uAEG/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7724091554310212884",
      youtube: "https://www.youtube.com/shorts/hO8z4eWjiHg"
    },
    {
      parte: 7, titulo: "Falta um golpe", capa: "img/capa-7.webp",
      resumo: "Na mata, quem faz barulho morre. E o monstro não estava caçando.",
      opcoes: ["MATAR", "POUPAR"], venceu: "POUPAR",
      instagram: "https://www.instagram.com/reel/Dhga5NRg3Pt/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7724462868426427656",
      youtube: "https://www.youtube.com/shorts/ZW22v7GsxSc"
    },
    {
      parte: 8, titulo: "Eu só salvo um", capa: "img/capa-8.webp",
      resumo: "O monstro poupado salva o Nico. Aí os cupins chegam, e não dá para salvar todo mundo.",
      opcoes: ["ARQUEIRA", "FILHOTE"], venceu: "FILHOTE",
      instagram: "https://www.instagram.com/reel/Dhi_sQ4BpgN/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7724833848533552436",
      youtube: "https://www.youtube.com/shorts/p-qM9XcLkLM"
    },
    {
      parte: 9, titulo: "Eu deixei ela cair", capa: "img/capa-9.webp",
      resumo: "O Nico salva o filhote, desce atrás do pai e descobre que ele está vivo.",
      opcoes: ["NOME", "LUTAR"], venceu: "LUTAR",
      instagram: "https://www.instagram.com/reel/DhlkhKcO_t2/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7725205041635675399",
      youtube: "https://www.youtube.com/shorts/Bs3RvCL8bcY"
    },
    {
      parte: 10, titulo: "Joguei fora o meu nome", capa: "img/capa-10.webp",
      resumo: "Sem nome, o Nico desce até o fundo do poço e abre o cadeado que prendia o pai.",
      opcoes: ["VOLTAR", "DESCER"], venceu: "VOLTAR",
      instagram: "https://www.instagram.com/reel/DhoJKrJhfEb/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7725575880038239496",
      youtube: "https://www.youtube.com/shorts/6hfHOgaDRos"
    },
    {
      parte: 11, titulo: "Meu pai não me conhece", capa: "img/capa-11.webp",
      resumo: "Depois do empate, o desempate foi VOLTAR: o Nico leva o pai para casa e a dívida vai atrás.",
      opcoes: ["ACEITAR", "RECUSAR"], venceu: "",      // vazio = votação aberta
      instagram: "https://www.instagram.com/reel/DhquKB7xqWb/",
      tiktok: "https://tiktok.com/@agjunior.ia/video/7725947208922680597",
      youtube: "https://www.youtube.com/shorts/3GLTb8jXi64"
    }
  ],

  personagens: [
    { nome: "Nico", papel: "Guerreiro de Vau do Sino", imagem: "img/nico.webp", destaque: true,
      texto: "Gastou a vida extra aos doze anos. Não ganha na força: espera o monstro abrir a guarda e só então bate.",
      ficha: [["Vida extra", "Gasta"], ["Carrega", "A bandana e o sininho do pai"], ["Problema", "Quem sabia o nome dele esqueceu"]] },
    { nome: "Rui", papel: "O pai", imagem: "img/rui.webp",
      texto: "Passou pelo Portão Fundo e sumiu. Foi pagar a dívida do filho.",
      ficha: [["Vida extra", "Gasta"], ["Problema", "Desceu sem saber que tem um filho"]] },
    { nome: "Lia", papel: "Oito anos, moradora de Vau", imagem: "img/lia.webp",
      texto: "Nunca soube o nome do Nico. Por isso é a única que ainda lembra dele: “o moço da bandana”.",
      ficha: [["Carrega", "Um pano amarelo no pulso"], ["Situação", "Salva pelo Nico"]] },
    { nome: "O Cobrador", papel: "Dono do livro, ou quase", imagem: "img/cobrador.webp",
      texto: "Anota cada vida extra usada e um dia cobra. Quem é cobrado não morre: é levado.",
      ficha: [["Arma", "Corrente e livro"], ["Segredo", "O primeiro nome da lista era o dele"]] },
    { nome: "Tatu-Rei", papel: "Chefe da Toca dos Tatus", imagem: "img/tatu.webp",
      texto: "Fechado, vira uma bola de pedra e nenhum golpe entra. Para atacar, precisa abrir.",
      ficha: [["Fraqueza", "Paciência"], ["Mania", "Renasce de manhã"]] }
  ]
};
