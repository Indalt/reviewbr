// Versão .docx do manuscrito para o orientador (04/12/2026).
// Lê ../manuscript.md; tira o azul (âncoras e avisos, uso interno) e o comentário HTML; o vermelho (propostas,
// roteiro e comentários propostos) vira comentário do Word na margem; [[PENDENTE]] fica destacado em amarelo.
// Corrige na cópia a contagem das fontes (15 -> 12). O manuscript.md não é alterado.
// Uso: node gerar_docx.js  (precisa do pacote npm "docx"; se faltar, npm install docx)
const fs = require("fs");
const path = require("path");
const d = require("docx");

const AQUI = __dirname;
const MD = path.join(AQUI, "..", "manuscript.md");
const SAIDA = path.join(AQUI, "manuscrito_cajuina_para_orientador_2026-12-04.docx");
const FIG = path.join(AQUI, "figura1_300.png");
const DATA = "04/12/2026";
const AUTOR_COM = "Proposta em aberto";

let md = fs.readFileSync(MD, "utf8").replace(/\r\n/g, "\n");

// 1. tirar o que é de uso interno
md = md.replace(/<!--[\s\S]*?-->/g, "");
md = md.replace(/<div style="color:blue">[\s\S]*?<\/div>/g, "");
md = md.replace(/<div style="color:red">\s*\*\*\[EM VERMELHO — propostas de redação[\s\S]*?<\/div>/, "");

// 2. correções na cópia (conferidas: plano de busca e Quadro S1 têm 12 fontes, 9 abertas e 3 por assinatura)
const trocas = [
  ["em 12 fontes abertas e em Scopus", "em 9 fontes abertas e em Scopus"],
  ["Doze fontes abertas, buscadas", "Nove fontes abertas, buscadas"],
  ["nas 15 bases e repositórios buscados e que tratam de aroma ou sabor, não\nhá", "nas 12 bases e repositórios buscados e que tratam de aroma ou sabor, não\nhá"],
  // comentário 7: a certidão do IPHAN não fala de cor (conferido 04/12)
  ["o que\ncontrasta com a cor âmbar que o registro do IPHAN e o documento da Embrapa atribuem à caramelização no banho-maria",
   "o que\ncontrasta com a caramelização no banho-maria que o registro do IPHAN descreve (sem falar de cor) e com a cor âmbar que o documento da Embrapa atribui a ela"],
  // rótulos dirigidos ao Vicente, reescritos para o leitor externo
  ["[ROTEIRO 04/12 — pontos e fontes para a discussão, a partir da sua reflexão. Não é texto: a redação é sua.]",
   "Roteiro da discussão (04/12): pontos e fontes, ainda sem texto."],
  ["A ênfase que você pediu:", "Ênfase:"],
  ["A sua reflexão sobre o painel de que o seu mentor participou (acima) entra aqui, se ele gerou publicação.",
   "A reflexão anotada acima (painel de cajuína) entra aqui, se ele gerou publicação."],
  ["[a razão é sua; uma possível:", "[a razão a escrever; uma possível:"],
  ["Se você quiser manter a posição dos autores,", "Para manter a posição dos autores,"],
  [" (responde ao ⚠ acima, sobre os controles)", ""],
  ["a discussão usa os comentários propostos em `05_synthesis/comentarios_propostos.md`\nsomente os que ele escolher",
   "a discussão usa somente os comentários propostos (na margem) que ele\nescolher"],
  ["se este contraste entra; é observação nova desta sessão, não estava no E2]]", "se este contraste entra]]"],
  ["- ⚠ A nota do mesmo verbete", "- Atenção: a nota do mesmo verbete"],
];
for (const [a, b] of trocas) {
  const n = md.split(a).length - 1;
  if (n !== 1) throw new Error(`troca aparece ${n} vezes: ${a.slice(0, 60)}`);
  md = md.replace(a, b);
}
md = md.replace(/, se você aprovar/g, "");
md = md.replace(/\[PROPOSTA 04\/12 — /g, "Proposta de redação (04/12) — ").replace(/\[PROPOSTA 04\/12\]/g, "Proposta de redação (04/12).");
md = md.replace(/\*\*\[EM VERMELHO — comentários propostos \(E2, 03\/12\/2026\)[\s\S]*?Nada aqui é contribuição do Vicente\.\]\*\*/,
  "**Comentários propostos para a discussão (03/12/2026), ainda não escolhidos. O que for escolhido vira texto da discussão; o resto sai.**");

// 3. inline -> runs
const FONTE = "Times New Roman";
function runs(texto, base = {}) {
  const out = [];
  const re = /\[\[[\s\S]*?\]\]|\*\*[\s\S]+?\*\*|<b>[\s\S]*?<\/b>|`[^`]+`|(?<![\w*])\*(?=\S)[^*]+?(?<=\S)\*(?![\w*])/g;
  let i = 0, m;
  const plano = (t, extra = {}) => { if (t) out.push(new d.TextRun({ text: t, font: FONTE, ...base, ...extra })); };
  while ((m = re.exec(texto))) {
    plano(texto.slice(i, m.index));
    const t = m[0];
    if (t.startsWith("[[")) plano("[" + t.slice(2, -2).replace(/`/g, "") + "]", { highlight: "yellow" });
    else if (t.startsWith("**")) out.push(...runs(t.slice(2, -2), { ...base, bold: true }));
    else if (t.startsWith("<b>")) out.push(...runs(t.slice(3, -4), { ...base, bold: true }));
    else if (t.startsWith("`")) plano(t.slice(1, -1), { font: "Consolas", size: base.size ? base.size - 2 : 20 });
    else out.push(...runs(t.slice(1, -1), { ...base, italics: true }));
    i = m.index + t.length;
  }
  plano(texto.slice(i));
  return out;
}

// 4. comentários
const comentarios = [];
function novoComentario(textoBloco) {
  const id = comentarios.length;
  textoBloco = textoBloco.replace(/(<br>)?<span style="color:blue">[\s\S]*?<\/span>/g, "");
  const paras = [];
  for (const bloco of textoBloco.split(/\n\s*\n/)) {
    const linhas = bloco.split("\n");
    let atual = [];
    const fecha = () => { if (atual.length) { paras.push(atual.join(" ")); atual = []; } };
    for (const l of linhas) {
      if (/^- /.test(l)) { fecha(); atual.push("– " + l.slice(2)); }
      else if (l.trim()) atual.push(l.trim());
    }
    fecha();
  }
  comentarios.push({
    id, author: AUTOR_COM, initials: "PA", date: new Date("2026-12-04T09:00:00"),
    children: paras.map(p => new d.Paragraph({ children: runs(p, { size: 18 }) })),
  });
  return id;
}

// 5. blocos
const linhas = md.split("\n");
const blocos = []; // {tipo, ...}
let ultimoAncoravel = null;
let secao = "";

function limparParagrafo(txt) {
  const reds = [];
  txt = txt.replace(/(<br>)?<span style="color:blue">[\s\S]*?<\/span>/g, "");
  txt = txt.replace(/(<br>)?\s*<span style="color:red">([\s\S]*?)<\/span>/g, (_, __, r) => { reds.push(r); return ""; });
  txt = txt.replace(/<br>/g, " ").replace(/\s+/g, " ").trim();
  return { txt, reds };
}
function anexar(ids) {
  if (!ids.length) return;
  if (!ultimoAncoravel) throw new Error("comentário sem lugar");
  ultimoAncoravel.coms.push(...ids);
}
function addTexto(tipo, bruto, extra = {}) {
  const { txt, reds } = limparParagrafo(bruto);
  const ids = reds.map(novoComentario);
  if (!txt) { anexar(ids); return; }
  const b = { tipo, txt, coms: ids, secao, ...extra };
  blocos.push(b);
  ultimoAncoravel = b;
}

let i = 0, buf = [];
const flushPar = () => { if (buf.length) { addTexto("p", buf.join(" ")); buf = []; } };
while (i < linhas.length) {
  const l = linhas[i];
  if (l.trim() === "") { flushPar(); i++; continue; }
  if (l.startsWith('<div style="color:red">')) {
    flushPar();
    const corpo = [];
    i++;
    while (!linhas[i].startsWith("</div>")) corpo.push(linhas[i++]);
    i++;
    const texto = corpo.join("\n").trim();
    let partes = [texto];
    if (texto.includes("**Comentário proposto 1")) partes = texto.split(/\n\s*\n(?=\*\*Comentário proposto \d)/);
    anexar(partes.map(novoComentario));
    continue;
  }
  let m;
  if ((m = l.match(/^(#{1,3}) (.*)$/))) {
    flushPar();
    secao = m[2];
    addTexto("h" + m[1].length, m[2]);
    i++; continue;
  }
  if (l.startsWith("|")) {
    flushPar();
    const rows = [];
    while (i < linhas.length && linhas[i].startsWith("|")) {
      const cells = linhas[i].trim().replace(/^\||\|$/g, "").split(" | ").map(c => c.trim());
      if (!/^\|[\s|:-]+$/.test(linhas[i].trim())) rows.push(cells);
      i++;
    }
    blocos.push({ tipo: "tabela", rows, secao });
    continue;
  }
  if ((m = l.match(/^!\[.*\]\((.*)\)$/))) { flushPar(); blocos.push({ tipo: "figura" }); i++; continue; }
  if (l.trim() === "---") { flushPar(); blocos.push({ tipo: "quebra" }); i++; continue; }
  if (l.startsWith("- ")) {
    flushPar();
    const item = [l.slice(2)];
    i++;
    while (i < linhas.length && /^  \S/.test(linhas[i])) item.push(linhas[i++].trim());
    addTexto("li", item.join(" "));
    continue;
  }
  if (/^\*\*(Autoria|Instituição|Contato):/.test(l)) { flushPar(); addTexto("p", l, { esquerda: true }); i++; continue; }
  buf.push(l.trim());
  i++;
}
flushPar();

// 6. montar o documento
const LARG = 9070; // A4 menos 2,5 cm de cada lado (DXA)
function comComentarios(filhos, coms) {
  if (!coms || !coms.length) return filhos;
  const ini = coms.map(id => new d.CommentRangeStart(id));
  const fim = coms.map(id => new d.CommentRangeEnd(id));
  const refs = coms.map(id => new d.TextRun({ children: [new d.CommentReference(id)] }));
  return [...ini, ...filhos, ...fim, ...refs];
}
const borda = { style: d.BorderStyle.SINGLE, size: 4, color: "808080" };
function tabela(b) {
  const ncol = b.rows[0].length;
  const peso = Array(ncol).fill(0);
  for (const r of b.rows) r.forEach((c, k) => { peso[k] = Math.max(peso[k], Math.sqrt(limparParagrafo(c).txt.length + 8)); });
  const soma = peso.reduce((a, x) => a + x, 0);
  const larg = peso.map(p => Math.floor((p / soma) * LARG));
  larg[ncol - 1] += LARG - larg.reduce((a, x) => a + x, 0);
  return new d.Table({
    width: { size: LARG, type: d.WidthType.DXA },
    columnWidths: larg,
    rows: b.rows.map((r, ri) => new d.TableRow({
      tableHeader: ri === 0,
      children: r.map((c, k) => {
        const { txt, reds } = limparParagrafo(c);
        const ids = reds.map(novoComentario);
        return new d.TableCell({
          width: { size: larg[k], type: d.WidthType.DXA },
          borders: { top: borda, bottom: borda, left: borda, right: borda },
          shading: ri === 0 ? { type: d.ShadingType.CLEAR, color: "auto", fill: "E7E6E6" } : undefined,
          margins: { top: 40, bottom: 40, left: 80, right: 80 },
          children: [new d.Paragraph({
            spacing: { line: 240, after: 0 },
            children: comComentarios(runs(txt, { size: 18, bold: ri === 0 }), ids),
          })],
        });
      }),
    })),
  });
}

const filhos = [];
for (const b of blocos) {
  if (b.tipo === "h1") filhos.push(new d.Paragraph({ heading: d.HeadingLevel.TITLE, alignment: d.AlignmentType.CENTER, children: comComentarios(runs(b.txt), b.coms) }));
  else if (b.tipo === "h2") filhos.push(new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, children: comComentarios(runs(b.txt), b.coms) }));
  else if (b.tipo === "h3") filhos.push(new d.Paragraph({ heading: d.HeadingLevel.HEADING_2, children: comComentarios(runs(b.txt), b.coms) }));
  else if (b.tipo === "li") filhos.push(new d.Paragraph({ numbering: { reference: "marcas", level: 0 }, alignment: d.AlignmentType.JUSTIFIED, children: comComentarios(runs(b.txt), b.coms) }));
  else if (b.tipo === "p") {
    const ref = b.secao === "Referências";
    filhos.push(new d.Paragraph({
      alignment: ref || b.esquerda ? d.AlignmentType.LEFT : d.AlignmentType.JUSTIFIED,
      spacing: ref ? { line: 240, after: 240 } : b.esquerda ? { after: 0 } : undefined,
      keepNext: /^\*\*(Figura|Quadro) \d/.test(b.txt),
      children: comComentarios(runs(b.txt), b.coms),
    }));
  } else if (b.tipo === "tabela") { filhos.push(tabela(b)); filhos.push(new d.Paragraph({ children: [] })); }
  else if (b.tipo === "figura") filhos.push(new d.Paragraph({
    alignment: d.AlignmentType.CENTER,
    children: [new d.ImageRun({ type: "png", data: fs.readFileSync(FIG), transformation: { width: 600, height: Math.round(600 * 1542 / 2610) } })],
  }));
  else if (b.tipo === "quebra") filhos.push(new d.Paragraph({ children: [new d.PageBreak()] }));
}

const pequeno = (t) => new d.TextRun({ text: t, font: FONTE, size: 18, color: "666666" });
const doc = new d.Document({
  creator: "Vicente",
  title: "Rodas de aroma e descritores sensoriais da cajuína: revisão de escopo (rascunho)",
  comments: { children: comentarios },
  styles: {
    default: { document: { run: { font: FONTE, size: 24 }, paragraph: { spacing: { line: 360, after: 120 } } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal", next: "Normal", run: { font: FONTE, size: 32, bold: true }, paragraph: { spacing: { before: 0, after: 240 }, keepNext: true } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONTE, size: 28, bold: true }, paragraph: { spacing: { before: 360, after: 120 }, keepNext: true, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONTE, size: 24, bold: true }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [{ reference: "marcas", levels: [{ level: 0, format: d.LevelFormat.BULLET, text: "•", alignment: d.AlignmentType.LEFT, style: { paragraph: { indent: { left: 567, hanging: 284 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1418, bottom: 1418, left: 1418, right: 1418 } } },
    headers: { default: new d.Header({ children: [new d.Paragraph({ alignment: d.AlignmentType.RIGHT, children: [pequeno(`Rascunho para leitura, ${DATA}. Propostas em aberto nos comentários da margem; [PENDENTE] = trecho por fazer.`)] })] }) },
    footers: { default: new d.Footer({ children: [new d.Paragraph({ alignment: d.AlignmentType.CENTER, children: [new d.TextRun({ children: [d.PageNumber.CURRENT], font: FONTE, size: 18 })] })] }) },
    children: filhos,
  }],
});

d.Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(SAIDA, buf);
  console.log("gravado", path.basename(SAIDA), "| blocos:", blocos.length, "| comentários:", comentarios.length);
});
