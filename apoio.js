// Área de apoio (Pix). O bloco ORIGINAL foi copiado por script de marca/mundo/fenda/pix/index.html
// (a página de apoio vigente). Não edite a chave à mão: se ela mudar lá, copie o bloco de novo.
(() => {
// ===== ORIGINAL (início) =====
// QR Code versão 9, correção M, modo byte, máscara 2 (até 180 bytes: sobra para o Pix, ~145).
function qrMatriz(texto) {
  const N = 53, DADOS = [36, 36, 36, 37, 37], EC = 22, MASCARA = 2;
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
  const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);
  let gen = [1];
  for (let i = 0; i < EC; i++) {
    const p = new Array(gen.length + 1).fill(0);
    gen.forEach((g, j) => { p[j] ^= g; p[j + 1] ^= mul(g, EXP[i]); });
    gen = p;
  }
  // bits: modo byte, tamanho (8 bits na versão 9), dados, terminador e enchimento
  const bytes = [...new TextEncoder().encode(texto)];
  if (bytes.length > 180) throw new Error("texto grande demais");
  const total = DADOS.reduce((a, b) => a + b);
  const bits = [];
  const poe = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
  poe(4, 4); poe(bytes.length, 8); bytes.forEach((b) => poe(b, 8)); poe(0, 4);
  while (bits.length % 8) bits.push(0);
  const cw = [];
  for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let i = 0; cw.length < total; i++) cw.push(i % 2 ? 0x11 : 0xec);
  // blocos + Reed-Solomon + intercalação
  let p = 0;
  const blocos = DADOS.map((n) => cw.slice(p, (p += n)));
  const ecs = blocos.map((b) => {
    const r = [...b, ...new Array(EC).fill(0)];
    for (let i = 0; i < b.length; i++) { const f = r[i]; if (f) gen.forEach((g, j) => { r[i + j] ^= mul(g, f); }); }
    return r.slice(b.length);
  });
  const fluxo = [];
  for (let i = 0; i < 37; i++) blocos.forEach((b) => { if (i < b.length) fluxo.push(b[i]); });
  for (let i = 0; i < EC; i++) ecs.forEach((e) => fluxo.push(e[i]));
  // padrões fixos
  const m = Array.from({ length: N }, () => new Array(N).fill(null));
  const set = (r, c, v) => { m[r][c] = v ? 1 : 0; };
  for (const [R, C] of [[0, 0], [0, N - 7], [N - 7, 0]]) {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      if (R + r < 0 || R + r >= N || C + c < 0 || C + c >= N) continue;
      const d = Math.max(Math.abs(r - 3), Math.abs(c - 3));
      set(R + r, C + c, d !== 2 && d !== 4);
    }
  }
  for (const r of [6, 26, 46]) for (const c of [6, 26, 46]) {
    if (m[r][c] !== null) continue;
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) set(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);
  }
  for (let i = 8; i < N - 8; i++) { if (m[6][i] === null) set(6, i, i % 2 === 0); if (m[i][6] === null) set(i, 6, i % 2 === 0); }
  const bch = (v, g, n) => { let d = v << n; const tam = (x) => 32 - Math.clz32(x); while (tam(d) >= tam(g)) d ^= g << (tam(d) - tam(g)); return (v << n) | d; };
  const fmt = bch(MASCARA, 0x537, 10) ^ 0x5412; // bits de nível M = 00
  for (let i = 0; i < 15; i++) {
    const b = (fmt >> i) & 1;
    set(i < 6 ? i : i < 8 ? i + 1 : N - 15 + i, 8, b);
    set(8, i < 8 ? N - 1 - i : i === 8 ? 7 : 14 - i, b);
  }
  set(N - 8, 8, 1);
  const ver = bch(9, 0x1f25, 12);
  for (let i = 0; i < 18; i++) {
    const b = (ver >> i) & 1, r = Math.floor(i / 3), c = N - 11 + (i % 3);
    set(r, c, b); set(c, r, b);
  }
  // dados em zigue-zague, com a máscara
  let k = 0, sobe = true;
  for (let col = N - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let i = 0; i < N; i++) {
      const r = sobe ? N - 1 - i : i;
      for (const c of [col, col - 1]) {
        if (m[r][c] !== null) continue;
        const bit = k < fluxo.length * 8 ? (fluxo[k >> 3] >> (7 - (k & 7))) & 1 : 0;
        k++;
        set(r, c, bit ^ (c % 3 === 0 ? 1 : 0));
      }
    }
    sobe = !sobe;
  }
  return m;
}

const CHAVE="87d32e22-e67c-491d-9449-8d17a1d7a5a6";
const f=(i,v)=>i+String(v.length).padStart(2,"0")+v;
function crc(s){let c=0xFFFF;for(const ch of s){c^=ch.charCodeAt(0)<<8;for(let i=0;i<8;i++)c=(c&0x8000?(c<<1)^0x1021:c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,"0")}
function pix(v){const s=f("00","01")+f("26",f("00","br.gov.bcb.pix")+f("01",CHAVE))+f("52","0000")+f("53","986")+f("54",v)+f("58","BR")+f("59","AG JUNIOR")+f("60","BRASIL")+f("62",f("05","***"))+"6304";return s+crc(s)}
function ler(t){t=t.trim().replace(/^R\$\s*/,"");if(t.includes(",")||/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,"").replace(",",".");return Number(t)}
// ===== ORIGINAL (fim) =====
const $ = (id) => document.getElementById(id);
const botoes = [...document.querySelectorAll("[data-valor]")];
const reais = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function desenhar(t) {
  const g = $("pix-qr").getContext("2d");
  g.fillStyle = "#fff"; g.fillRect(0, 0, 366, 366); g.fillStyle = "#000";
  qrMatriz(t).forEach((l, r) => l.forEach((x, c) => { if (x) g.fillRect(24 + c * 6, 24 + r * 6, 6, 6); }));
}
function mostrar(n) {
  n = Math.round(n * 100) / 100;
  const ok = n >= 0.01 && n <= 10000;
  $("pix-codigo").value = ok ? pix(n.toFixed(2)) : "";
  $("pix-copiar").disabled = !ok;
  $("pix-copiar").textContent = ok ? "Copiar Pix de " + reais(n) : "Copiar Pix";
  $("pix-qr").classList.toggle("apagado", !ok);
  $("pix-aviso").textContent = ok ? "" : n > 10000 ? "O valor máximo aqui é R$ 10.000." : "Digite um valor, por exemplo 7,50.";
  if (ok) desenhar(pix(n.toFixed(2)));
  botoes.forEach((b) => b.setAttribute("aria-pressed", String(ok && +b.dataset.valor === n)));
}
botoes.forEach((b) => b.addEventListener("click", () => { $("pix-outro").value = ""; mostrar(+b.dataset.valor); }));
$("pix-outro").addEventListener("input", (e) => mostrar(ler(e.target.value)));
$("pix-copiar").addEventListener("click", async () => {
  const ok = await window.copiarTexto($("pix-codigo").value);
  $("pix-aviso").textContent = ok ? "Código copiado. No app do banco, abra Pix Copia e Cola." : "Não consegui copiar. Toque no código e copie à mão.";
  if (!ok) $("pix-codigo").select();
});
mostrar(10);
})();
