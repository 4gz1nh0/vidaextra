// Monta a página a partir de dados.js. Nada é enviado para lugar nenhum.
(() => {
  const D = window.VIDA_EXTRA, $ = (id) => document.getElementById(id);
  const ultimo = D.episodios[D.episodios.length - 1];
  const REDES = [["instagram", "Instagram"], ["tiktok", "TikTok"], ["youtube", "YouTube"]];
  // cria elemento: el("p", { class: "x" }, "texto", outroElemento)
  const el = (tag, at = {}, ...filhos) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(at)) if (v !== null && v !== undefined) e.setAttribute(k, v);
    e.append(...filhos.filter((f) => f !== null)); return e;
  };
  const links = (ep, prefixo) => REDES.filter(([k]) => ep[k]).map(([k, n]) =>
    el("a", { href: ep[k], target: "_blank", rel: "noopener", "aria-label": `${n}: ${prefixo} Parte ${ep.parte}` }, n));

  window.copiarTexto = async (t) => {
    try { await navigator.clipboard.writeText(t); return true; } catch { /* arquivo local ou navegador antigo */ }
    const a = el("textarea", { readonly: "", style: "position:fixed;top:0;opacity:0" }); a.value = t; document.body.append(a); a.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch { /* sem permissão */ }
    a.remove(); return ok;
  };

  // painel do Nico
  $("nivel").append(el("small", {}, "Nível"), String(D.nico.nivel));
  $("vida-num").textContent = `${D.nico.vida}/${D.nico.vidaMaxima}`;
  $("vida-barra").style.width = `${(100 * D.nico.vida) / D.nico.vidaMaxima}%`;
  $("temporada-num").textContent = `Parte ${ultimo.parte} de ${D.totalDePartes}`;
  for (let i = 1; i <= D.totalDePartes; i++) $("temporada-barra").append(el("i", { class: i < ultimo.parte ? "feita" : i === ultimo.parte ? "atual" : null }));

  // votação
  const V = D.votacao, fecha = new Date(V.fecha);
  $("voto-pergunta").textContent = V.pergunta;
  $("voto-contexto").textContent = V.contexto;
  const aberta = () => Date.now() < fecha && !ultimo.venceu;
  const prazo = () => {
    const falta = fecha - Date.now(), h = Math.floor(falta / 36e5), m = Math.floor((falta % 36e5) / 6e4);
    $("voto-prazo").textContent = aberta() ? `A votação fecha em ${h ? `${h} h ` : ""}${m} min` : "Votação encerrada. O resultado aparece na próxima parte.";
    if (!aberta()) { $("voto-aviso").textContent = "Assista à última parte e siga para ver o que ganhou."; document.querySelectorAll(".opcao").forEach((b) => (b.disabled = true)); }
  };
  V.opcoes.forEach((o) => {
    const b = el("button", { type: "button", class: `opcao ${o.cor || ""}`, "aria-pressed": "false" },
      o.imagem ? el("img", { src: o.imagem, alt: "" }) : null, el("strong", {}, o.palavra), el("span", {}, o.texto));
    b.addEventListener("click", async () => {
      document.querySelectorAll(".opcao").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      const ok = await window.copiarTexto(o.palavra);
      $("voto-aviso").textContent = ok ? `${o.palavra} copiado. Abra o vídeo e cole nos comentários:` : `Abra o vídeo e comente ${o.palavra}:`;
    });
    $("opcoes").append(b);
  });
  $("voto-redes").append(...links(ultimo, "comentar na"));
  prazo(); setInterval(prazo, 30000);

  // partes publicadas
  D.episodios.forEach((ep) => {
    const perdeu = ep.opcoes.find((o) => o !== ep.venceu);
    const capa = el("a", { class: "capa", href: ep.instagram || ep.youtube || ep.tiktok, target: "_blank", rel: "noopener" },
      el("img", { src: ep.capa, alt: `Capa da Parte ${ep.parte}: ${ep.titulo}`, width: 486, height: 864, loading: "lazy" }));
    $("trilho").append(el("article", { class: "parte" }, capa,
      el("p", { class: ep.venceu ? "elo" : "elo aberto" }, ...(ep.venceu ? [el("b", {}, ep.venceu), el("s", {}, perdeu)] : [el("b", {}, ep.opcoes.join(" ou ") + "?")])),
      el("h3", {}, `Parte ${ep.parte}. ${ep.titulo}`), el("p", {}, ep.resumo), el("div", { class: "redes" }, ...links(ep, "assistir à"))));
  });

  // fichas
  D.personagens.forEach((p) => $("fichas").append(el("article", { class: p.destaque ? "ficha destaque" : "ficha" },
    el("div", { class: "retrato" }, el("img", { src: p.imagem, alt: p.nome, loading: "lazy" })),
    el("div", { class: "ficha-texto" }, el("h3", {}, p.nome), el("p", { class: "papel" }, p.papel), el("p", {}, p.texto),
      el("dl", {}, ...p.ficha.map(([a, b]) => el("div", {}, el("dt", {}, a), el("dd", {}, b))))))));
})();

// Rodapé sem a marca antiga (vale também para a cópia publicada no Netlify, que carrega este arquivo)
document.querySelectorAll("p").forEach(p => { if (p.textContent.includes("de A Fenda, ")) p.textContent = p.textContent.replace("de A Fenda, por", "de"); });
