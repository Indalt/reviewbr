"""Figura 1 do manuscrito: fluxograma PRISMA-ScR desenhado a partir dos artefatos do projeto.

Nenhum número é digitado: os do funil vêm de prisma_flow.json (gravado por compute_flow_counts); a divisão dos
excluídos antes do texto completo vem da contagem dos dois arquivos que o próprio compute_flow_counts soma; o número
de estudos vem da tabela de características da F5. O script para se as contas não fecharem.

Uso (da raiz do projeto): python -I 05_synthesis/figura1/gerar_figura1.py
Saída: 05_synthesis/figura1/figura1_prisma_scr.svg
"""
import csv
import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape

RAIZ = Path(__file__).resolve().parents[2]
SAIDA = Path(__file__).resolve().parent / "figura1_prisma_scr.svg"


def contar(rel):
    dados = json.loads((RAIZ / rel).read_text(encoding="utf-8"))
    return len(dados if isinstance(dados, list) else dados.get("records", []))


def numeros():
    f = json.loads((RAIZ / "prisma_flow.json").read_text(encoding="utf-8"))
    camada = contar("03_screening/excluded_keywords.json")
    ta = contar("03_screening/excluded_ta.json")
    with open(RAIZ / "04_extraction/study_characteristics_table.csv", encoding="utf-8") as h:
        estudos = len({linha["study_id"] for linha in csv.DictReader(h) if linha.get("study_id")})
    conferencias = {
        "identificados - duplicatas = triados":
            f["identified_db"] + f["identified_other"] - f["duplicates_removed"] == f["screened"],
        "camada + título/resumo = excluídos antes do texto completo":
            camada + ta == f["title_abstract_excluded"],
        "triados - excluídos = buscados no texto completo":
            f["screened"] - f["title_abstract_excluded"] == f["retrieved_fulltext"],
        "buscados - não recuperados = avaliados":
            f["retrieved_fulltext"] - f["fulltext_not_retrieved"] == f["fulltext_assessed"],
        "avaliados - excluídos = incluídos":
            f["fulltext_assessed"] - f["fulltext_excluded"] == f["included"],
        "incluídos = included.json": contar("03_screening/included.json") == f["included"],
        "excluídos no texto completo = excluded_fulltext.json":
            contar("03_screening/excluded_fulltext.json") == f["fulltext_excluded"],
    }
    falhas = [k for k, ok in conferencias.items() if not ok]
    if falhas:
        sys.exit("Contas não fecham: " + "; ".join(falhas))
    return f, camada, ta, estudos


def caixa(x, y, w, linhas, negrito=0, fundo="#ffffff"):
    lh = 17
    h = 14 + lh * len(linhas)
    partes = [f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fundo}" stroke="#222" stroke-width="1.2"/>']
    for i, t in enumerate(linhas):
        peso = "bold" if i < negrito else "normal"
        partes.append(
            f'<text x="{x + w / 2}" y="{y + 20 + lh * i}" text-anchor="middle" font-weight="{peso}">{escape(t)}</text>'
        )
    return "\n".join(partes), h


def seta(x1, y1, x2, y2):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#222" stroke-width="1.2" marker-end="url(#p)"/>'


def faixa(y, h, rotulo):
    cy = y + h / 2
    if h < 100:
        y, h = cy - 50, 100
    return (f'<rect x="10" y="{y}" width="28" height="{h}" fill="#dfe7ef" stroke="#222" stroke-width="1"/>'
            f'<text transform="translate({28},{cy}) rotate(-90)" text-anchor="middle" font-weight="bold" font-size="12">'
            f'{escape(rotulo)}</text>')


def main():
    f, camada, ta, estudos = numeros()
    n = lambda v: f"{v:d}"  # noqa: E731
    xe, we = 60, 360      # coluna principal
    xd, wd = 470, 380     # coluna dos excluídos
    el = []
    y = 20
    b, h1 = caixa(xe, y, we, ["Registros identificados nas bases", "e repositórios (n = " + n(f["identified_db"]) + ")",
                              "Registros identificados por outros", "métodos (n = " + n(f["identified_other"]) + ")"])
    el.append(b)
    b, hd = caixa(xd, y + h1 / 2 - 24, wd, ["Duplicatas removidas", "(n = " + n(f["duplicates_removed"]) + ")"])
    el.append(b)
    el.append(seta(xe + we, y + h1 / 2, xd, y + h1 / 2))
    ident = (y, h1)
    y += h1 + 40
    el.append(seta(xe + we / 2, y - 40, xe + we / 2, y))
    b, h2 = caixa(xe, y, we, ["Registros triados", "(n = " + n(f["screened"]) + ")"])
    el.append(b)
    b, h3 = caixa(xd, y + h2 / 2 - 41, wd, ["Excluídos (n = " + n(f["title_abstract_excluded"]) + ")",
                                  "camada por palavras: " + n(camada),
                                  "leitura por título e resumo", "(dois revisores): " + n(ta)])
    el.append(b)
    el.append(seta(xe + we, y + h2 / 2, xd, y + h2 / 2))
    tri_y = y
    y += h2 + 50
    el.append(seta(xe + we / 2, tri_y + h2, xe + we / 2, y))
    b, h4 = caixa(xe, y, we, ["Relatos buscados no texto completo", "(n = " + n(f["retrieved_fulltext"]) + ")"])
    el.append(b)
    b, h5 = caixa(xd, y, wd, ["Não recuperados", "(n = " + n(f["fulltext_not_retrieved"]) + ")"])
    el.append(b)
    el.append(seta(xe + we, y + h4 / 2, xd, y + h5 / 2))
    y += h4 + 40
    el.append(seta(xe + we / 2, y - 40, xe + we / 2, y))
    b, h6 = caixa(xe, y, we, ["Relatos avaliados no texto completo", "(n = " + n(f["fulltext_assessed"]) + ")"])
    el.append(b)
    b, h7 = caixa(xd, y, wd, ["Relatos excluídos (n = " + n(f["fulltext_excluded"]) + ")",
                              "motivos no Quadro S2"])
    el.append(b)
    el.append(seta(xe + we, y + h6 / 2, xd, y + h7 / 2))
    sel = (tri_y, y + h6 - tri_y)
    y += h6 + 40
    el.append(seta(xe + we / 2, y - 40, xe + we / 2, y))
    b, h8 = caixa(xe, y, we, ["Relatos incluídos (n = " + n(f["included"]) + ")",
                              "correspondentes a " + n(estudos) + " estudos"], negrito=1, fundo="#f3f3f3")
    el.append(b)
    inc = (y, h8)
    altura = y + h8 + 50
    el.insert(0, faixa(ident[0], ident[1], "Identificação"))
    el.insert(0, faixa(sel[0], sel[1], "Seleção"))
    el.insert(0, faixa(inc[0], inc[1], "Inclusão"))
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="870" height="{altura}" viewBox="0 0 870 {altura}"
     font-family="Arial, Helvetica, sans-serif" font-size="13" fill="#111">
<defs><marker id="p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
<path d="M0,0 L10,5 L0,10 z" fill="#222"/></marker></defs>
<rect width="100%" height="100%" fill="#fff"/>
{chr(10).join(el)}
</svg>
'''
    SAIDA.write_text(svg, encoding="utf-8")
    print("gravado", SAIDA.relative_to(RAIZ), dict(f, camada=camada, ta=ta, estudos=estudos))


if __name__ == "__main__":
    main()
