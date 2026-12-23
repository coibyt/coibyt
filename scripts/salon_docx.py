"""Small Word writer shared by salon-forms.py and salon-contracts.py (no extra packages)."""
import os, zipfile
from xml.sax.saxutils import escape

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "salon-files")
LANGS = ("vi", "en", "fi", "de", "pl", "cs")
LOC = dict(vi="vi-VN", en="en-GB", fi="fi-FI", de="de-DE", pl="pl-PL", cs="cs-CZ")
NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
W = 9500

def run(t, bold=False, size=None, color=None):
    p = ("<w:b/>" if bold else "") + (f'<w:color w:val="{color}"/>' if color else "") + (f'<w:sz w:val="{size}"/>' if size else "")
    return f'<w:r><w:rPr>{p}</w:rPr><w:t xml:space="preserve">{escape(t)}</w:t></w:r>'

def para(t, bold=False, size=None, before=0, after=90, left=0, keep=False, color=None):
    p = ("<w:keepNext/>" if keep else "") + f'<w:spacing w:before="{before}" w:after="{after}"/>' + (f'<w:ind w:left="{left}" w:hanging="{left}"/>' if left else "")
    return f"<w:p><w:pPr>{p}</w:pPr>{run(t, bold, size, color)}</w:p>"

title = lambda t: para(t, True, 36, after=120)
head = lambda t: para(t, True, 26, 200, keep=True)
note = lambda t: para(t, color="7A5A1A", after=160)
bullet = lambda t: para("–  " + t, left=260)

def table(rows, widths, borders=True, header=True, height=0):
    """rows: lists of strings, or of lists of strings (several paragraphs in one cell)."""
    k = W / sum(widths); widths = [int(w * k) for w in widths]
    b = "".join(f'<w:{s} w:val="single" w:sz="4" w:space="0" w:color="B9B4C7"/>' for s in ("top", "left", "bottom", "right", "insideH", "insideV"))
    o = f'<w:tbl><w:tblPr><w:tblW w:w="{sum(widths)}" w:type="dxa"/>{f"<w:tblBorders>{b}</w:tblBorders>" if borders else ""}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>' + "".join(f'<w:gridCol w:w="{w}"/>' for w in widths) + "</w:tblGrid>"
    for i, r in enumerate(rows):
        h = header and i == 0
        tr = "<w:cantSplit/>" + (f'<w:trHeight w:val="{height}"/>' if height and not h else "") + ("<w:tblHeader/>" if h else "")
        o += f"<w:tr><w:trPr>{tr}</w:trPr>"
        for c, w in zip(r, widths):
            shade = '<w:shd w:val="clear" w:color="auto" w:fill="EFEAF8"/>' if h else ""
            o += f'<w:tc><w:tcPr><w:tcW w:w="{w}" w:type="dxa"/>{shade}</w:tcPr>' + "".join(para(x, bold=h, before=50, after=50) for x in ([c] if isinstance(c, str) else c)) + "</w:tc>"
        o += "</w:tr>"
    return o + "</w:tbl>" + para("", after=60)

SIGN = dict(vi="Ngày, ký, ghi rõ họ tên", en="Date, signature, printed name", fi="Päivä, allekirjoitus, nimenselvennys", de="Datum, Unterschrift, Name", pl="Data, podpis, imię i nazwisko", cs="Datum, podpis, jméno a příjmení")
def sign(a, b, line):
    return para("", before=240) + table([[a, b], ["", ""], ["…………………………"] * 2, [line] * 2], [1, 1], False, False)

def save(name, lang, body):
    P = "http://schemas.openxmlformats.org/"; X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    files = {
        "[Content_Types].xml": f'{X}<Types xmlns="{P}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
        "_rels/.rels": f'{X}<Relationships xmlns="{P}package/2006/relationships"><Relationship Id="rId1" Type="{P}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
        "word/_rels/document.xml.rels": f'{X}<Relationships xmlns="{P}package/2006/relationships"><Relationship Id="rId1" Type="{P}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
        "word/document.xml": f'{X}<w:document {NS}><w:body>{"".join(body)}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1200" w:bottom="1134" w:left="1200" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>',
        "word/styles.xml": f'{X}<w:styles {NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="22"/><w:lang w:val="{LOC[lang]}"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults></w:styles>',
    }
    os.makedirs(OUT, exist_ok=True)
    with zipfile.ZipFile(os.path.join(OUT, name + ".docx"), "w", zipfile.ZIP_DEFLATED) as z:
        for n, c in files.items(): z.writestr(zipfile.ZipInfo(n, (2026, 12, 23, 0, 0, 0)), c, zipfile.ZIP_DEFLATED)
