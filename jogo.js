// Mini jogo: cinco situações de Vau do Sino, seis classes. Só no navegador; é brincadeira e não muda a história.
(() => {
  const CLASSES = {
    corda: { nome: "Puxa-Corda", emblema: "sino", texto: "Você acorda a vila inteira antes do perigo chegar. Ninguém agradece. Todo mundo sobrevive.", forca: "Avisar a tempo", fraqueza: "Não sabe cochichar" },
    lamina: { nome: "Quebra-Elo", emblema: "espada", texto: "Se tem corrente, você bate. Se não quebrar, bate de novo. Às vezes até funciona.", forca: "Coragem", fraqueza: "Conta de ferreiro" },
    pagina: { nome: "Vira-Página", emblema: "livro", texto: "Enquanto os outros correm, você lê a regra. E acha a linha que o monstro esqueceu.", forca: "Achar brecha", fraqueza: "Lê até rótulo de poção" },
    poco: { nome: "Desce-Poço", emblema: "poco", texto: "Escuro, fundo e sem placa de volta? Você já está na metade da escada.", forca: "Curiosidade", fraqueza: "Voltar para o jantar" },
    elo: { nome: "Segura-Elo", emblema: "elo", texto: "Você não solta ninguém. Se a corrente puxar, vai ter que levar os dois.", forca: "Lealdade", fraqueza: "Pedir ajuda" },
    giz: { nome: "Sem-Nome", emblema: "giz", texto: "Ninguém viu você entrar. Ninguém viu você sair. Só sobrou um desenho na parede.", forca: "Passar despercebido", fraqueza: "Ninguém guarda seu lugar na fila" }
  };
  const PERGUNTAS = [
    ["O sino toca de madrugada. O que você faz?", [["Corro para a torre e toco mais forte", "corda"], ["Pego a espada", "lamina"], ["Procuro de onde vem o som", "poco"], ["Fico quieto e observo", "giz"]]],
    ["Uma porta de pedra tem uma inscrição.", [["Leio duas vezes antes de encostar", "pagina"], ["Empurro com o ombro", "lamina"], ["Chamo o grupo para entrar junto", "elo"], ["Já entrei", "poco"]]],
    ["O tatu-de-pedra se fecha na sua frente.", [["Espero ele abrir", "pagina"], ["Bato até cansar", "lamina"], ["Passo por trás dele", "giz"], ["Faço barulho para afastar dos outros", "corda"]]],
    ["Só tem uma poção, e o grupo está ferido.", [["Dou para quem está pior", "elo"], ["Volto à vila para buscar mais", "corda"], ["Desço: deve ter outra lá embaixo", "poco"], ["Leio o rótulo. Vai que dá para dividir", "pagina"]]],
    ["O Cobrador chama o seu nome.", [["Respondo de cabeça erguida", "lamina"], ["Que nome?", "giz"], ["Peço para ver o livro", "pagina"], ["Fico na frente de quem está comigo", "elo"]]]
  ];
  const mesa = document.getElementById("mesa");
  let passo = 0, pontos = {}, ultima = "";
  const html = (s) => { mesa.innerHTML = s; };   // só textos fixos deste arquivo
  const foco = () => { const h = mesa.querySelector("h3"); h.tabIndex = -1; h.focus({ preventScroll: true }); };

  function pergunta(mover) {
    const [q, ops] = PERGUNTAS[passo];
    html(`<div class="rodada"><p class="passo">Pergunta ${passo + 1} de ${PERGUNTAS.length}</p><h3>${q}</h3><div class="respostas">${ops.map(([t, c]) => `<button type="button" data-c="${c}">${t}</button>`).join("")}</div></div>`);
    mesa.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      ultima = b.dataset.c; pontos[ultima] = (pontos[ultima] || 0) + 1;
      if (++passo < PERGUNTAS.length) pergunta(true); else resultado();
    }));
    if (mover) foco();
  }
  function resultado() {
    const max = Math.max(...Object.values(pontos)), empate = Object.keys(pontos).filter((k) => pontos[k] === max);
    const c = CLASSES[empate.includes(ultima) ? ultima : empate[0]];
    html(`<div class="resultado"><img src="img/emblema-${c.emblema}.webp" alt=""><div><p class="passo">Em Vau do Sino, você seria</p><h3>${c.nome}</h3><p>${c.texto}</p>
      <dl><div><dt>Força</dt><dd>${c.forca}</dd></div><div><dt>Fraqueza</dt><dd>${c.fraqueza}</dd></div></dl>
      <div class="acoes"><button type="button" class="botao" id="jogo-enviar">Compartilhar</button><button type="button" class="botao vazado" id="jogo-de-novo">Jogar de novo</button></div><p class="jogo-aviso" role="status"></p></div></div>`);
    const aviso = mesa.querySelector(".jogo-aviso");
    document.getElementById("jogo-de-novo").addEventListener("click", () => { passo = 0; pontos = {}; pergunta(true); });
    document.getElementById("jogo-enviar").addEventListener("click", async () => {
      const url = location.protocol.startsWith("http") ? ` ${location.origin}${location.pathname}#jogo` : "";
      const texto = `Em Vau do Sino, eu seria ${c.nome}. Força: ${c.forca.toLowerCase()}. Fraqueza: ${c.fraqueza.toLowerCase()}. E você? Vida Extra, @agjunior.ia${url}`;
      if (navigator.share) { try { await navigator.share({ text: texto }); return; } catch (e) { if (e.name === "AbortError") return; } }
      aviso.textContent = (await window.copiarTexto(texto)) ? "Resultado copiado. Cole onde quiser." : texto;
    });
    foco();
  }
  pergunta(false);
})();
