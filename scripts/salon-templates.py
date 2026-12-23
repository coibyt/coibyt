"""Builds the files on /wiki/salon-toolkit/templates into public/salon-files.
Run: python scripts/salon-templates.py   (needs openpyxl)"""
import os, zipfile
from xml.sax.saxutils import escape
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "salon-files")
LANGS = ("vi", "en", "fi")
HEAD, INPUT, TOTAL = (PatternFill("solid", fgColor=c) for c in ("4B3A78", "FFF9EA", "EFEAF8"))
LINE = Border(*[Side(style="thin", color="D9D5E3")] * 4)
NUM, PCT, DATE = "#,##0.##", "0.0%", "dd.mm.yyyy"

def book(): 
    wb = Workbook(); wb.remove(wb.active); return wb

def sheet(wb, name, title, note, widths):
    ws = wb.create_sheet(name)
    ws["A1"] = title; ws["A1"].font = Font(size=16, bold=True, color="2A1F3D")
    ws["A2"] = note; ws["A2"].font = Font(color="6B6B7B"); ws["A2"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=len(widths)); ws.row_dimensions[2].height = 48
    for i, w in enumerate(widths, 1): ws.column_dimensions[L(i)].width = w
    ws.sheet_view.showGridLines = False
    ws.page_setup.orientation = "landscape"; ws.page_setup.paperSize = 9; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    return ws

def header(ws, r, names):
    for i, n in enumerate(names, 1):
        c = ws.cell(r, i, n); c.fill = HEAD; c.font = Font(bold=True, color="FFFFFF"); c.border = LINE
        c.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
    ws.row_dimensions[r].height = 44

def cell(ws, r, c, v=None, fmt=None, kind="input"):
    x = ws.cell(r, c, v); x.border = LINE
    if fmt: x.number_format = fmt
    if kind == "input": x.fill = INPUT
    if kind == "total": x.fill = TOTAL; x.font = Font(bold=True)
    return x

def save(wb, slug, lang):
    wb.properties.creator = "VaraaAi"
    wb.save(os.path.join(OUT, f"{slug}-{lang}.xlsx"))

HINT = {"vi": "Chỉ điền ô màu vàng, các ô khác tự tính. varaaai.com", "en": "Fill in the yellow cells only, the rest is worked out. varaaai.com", "fi": "Täytä vain keltaiset solut, muut lasketaan. varaaai.com"}

# ── opening budget ───────────────────────────────────────────
BUDGET = {
 "vi": ("Dự toán mở tiệm", "Dự toán mở tiệm", ["Khoản chi", "Dự kiến", "Báo giá thật", "Đã trả", "Còn phải trả", "Ghi chú"], "Chi một lần", "Chi mỗi tháng", "Cộng", "Số tháng dự phòng", "Tổng vốn cần chuẩn bị",
   ["Tiền cọc mặt bằng", "Sửa chữa, sơn", "Điện, nước, thông gió", "Ghế, bàn, giường", "Máy móc, đèn", "Khử khuẩn dụng cụ", "Vật tư ban đầu", "Đăng ký, giấy tờ", "Biển hiệu, bảng giá", "Ảnh, khai trương", "Khác"],
   ["Tiền thuê", "Điện, nước, mạng", "Lương nhân viên", "Tiền công của bạn", "Bảo hiểm", "Kế toán, phần mềm", "Quảng cáo", "Trả nợ vay", "Khác"]),
 "en": ("Opening budget", "Opening budget", ["Item", "Estimate", "Real quote", "Paid", "Still to pay", "Notes"], "One-off costs", "Costs each month", "Total", "Months of reserve", "Money to have ready",
   ["Deposit for the premises", "Renovation, paint", "Power, water, ventilation", "Chairs, desks, beds", "Machines, lamps", "Disinfection equipment", "First supplies", "Registration, papers", "Sign, price list", "Photos, opening", "Other"],
   ["Rent", "Power, water, internet", "Staff wages", "Your own pay", "Insurance", "Accounting, software", "Advertising", "Loan payments", "Other"]),
 "fi": ("Aloitusbudjetti", "Aloitusbudjetti", ["Kulu", "Arvio", "Oikea tarjous", "Maksettu", "Maksamatta", "Huomioita"], "Kertakulut", "Kulut kuukaudessa", "Yhteensä", "Puskuri kuukausina", "Tarvittava pääoma",
   ["Tilan vakuus", "Remontti, maalaus", "Sähkö, vesi, ilmanvaihto", "Tuolit, pöydät, hoitopöydät", "Laitteet, lamput", "Välineiden desinfiointi", "Ensimmäiset tarvikkeet", "Rekisteröinti, paperit", "Kyltti, hinnasto", "Kuvat, avajaiset", "Muu"],
   ["Vuokra", "Sähkö, vesi, netti", "Palkat", "Oma palkkasi", "Vakuutukset", "Kirjanpito, ohjelmistot", "Mainonta", "Lainan hoito", "Muu"]),
}
def budget(lang):
    name, title, cols, once, month, total, months, capital, a, b = BUDGET[lang]
    wb = book(); ws = sheet(wb, name, title, HINT[lang], [34, 16, 16, 16, 16, 34])
    r, sums = 4, []
    for label, items in ((once, a), (month, b)):
        header(ws, r, [label] + cols[1:]); first = r + 1
        for it in items:
            r += 1; cell(ws, r, 1, it)
            for c in (2, 3, 4): cell(ws, r, c, None, NUM)
            cell(ws, r, 5, f'=IF(C{r}<>"",C{r},B{r})-D{r}', NUM, "calc"); cell(ws, r, 6)
        r += 1; cell(ws, r, 1, total, kind="total")
        for c in (2, 3, 4, 5): cell(ws, r, c, f"=SUM({L(c)}{first}:{L(c)}{r-1})", NUM, "total")
        cell(ws, r, 6, kind="total")
        # what counts: the real quote when there is one, else the estimate
        sums.append(f'SUMPRODUCT((C{first}:C{r-1}<>"")*C{first}:C{r-1}+(C{first}:C{r-1}="")*B{first}:B{r-1})')
        r += 2
    cell(ws, r, 1, months, kind="calc"); cell(ws, r, 2, 3, "0")
    cell(ws, r + 1, 1, capital, kind="total"); cell(ws, r + 1, 2, f"={sums[0]}+B{r}*{sums[1]}", NUM, "total")
    ws.freeze_panes = "B4"; save(wb, "opening-budget", lang)

# ── payroll and commission ───────────────────────────────────
PAY = {
 "vi": ("Bảng lương", "Bảng lương, hoa hồng và thưởng", "Tháng", ["Họ tên", "Lương cứng", "Số giờ", "Lương mỗi giờ", "Doanh thu dịch vụ (chưa thuế)", "Hoa hồng %", "Tiền bán hàng", "Hoa hồng bán hàng %", "Mức doanh thu để thưởng", "Tiền thưởng khi đạt", "Tiền tip", "Trừ, đã ứng", "Tổng tính được"], "Cộng", "Tổng này chưa trừ thuế và bảo hiểm. Kế toán tính phần đó theo luật của nước bạn."),
 "en": ("Payroll", "Pay, commission and bonus", "Month", ["Name", "Base pay", "Hours", "Hourly pay", "Service sales (without VAT)", "Commission %", "Product sales", "Product commission %", "Sales target for bonus", "Bonus when reached", "Tips", "Deductions, advances", "Total worked out"], "Total", "The total is before tax and insurance. Your accountant works those out under the law of your country."),
 "fi": ("Palkat", "Palkka, provisio ja bonus", "Kuukausi", ["Nimi", "Peruspalkka", "Tunnit", "Tuntipalkka", "Palvelumyynti (alv 0 %)", "Provisio %", "Tuotemyynti", "Tuoteprovisio %", "Bonuksen myyntiraja", "Bonus rajan täyttyessä", "Tipit", "Vähennykset, ennakot", "Laskettu summa"], "Yhteensä", "Summa on ennen veroja ja vakuutusmaksuja. Kirjanpitäjä laskee ne maasi lain mukaan."),
}
def payroll(lang):
    name, title, month, cols, total, note = PAY[lang]
    wb = book(); ws = sheet(wb, name, title, HINT[lang] + "\n" + note, [24] + [14] * 12)
    ws["A3"] = month; cell(ws, 3, 2)
    header(ws, 4, cols); ws.row_dimensions[4].height = 62
    for r in range(5, 17):
        for c in range(1, 13): cell(ws, r, c, None, {1: None, 6: PCT, 8: PCT}.get(c, NUM))
        cell(ws, r, 13, f"=B{r}+C{r}*D{r}+E{r}*F{r}+G{r}*H{r}+IF(AND(I{r}>0,E{r}>=I{r}),J{r},0)+K{r}-L{r}", NUM, "total")
    cell(ws, 17, 1, total, kind="total")
    for c in range(2, 14): cell(ws, 17, c, None if c in (4, 6, 8, 9) else f"=SUM({L(c)}5:{L(c)}16)", NUM, "total")
    ws.freeze_panes = "B5"; save(wb, "payroll", lang)

# ── cash book ────────────────────────────────────────────────
CASH = {
 "vi": ("Thu chi", "Tổng hợp tháng", "Sổ thu chi của tiệm", ["Ngày", "Nội dung", "Nhóm", "Thu", "Chi", "Cách trả", "Số chứng từ"], ["Dịch vụ", "Bán hàng", "Thẻ quà tặng", "Vật tư", "Tiền thuê", "Lương", "Điện nước", "Quảng cáo", "Thuế, bảo hiểm", "Khác"], ["Tiền mặt", "Thẻ", "Chuyển khoản", "Ví điện tử"], ["Nhóm", "Thu", "Chi"], ["Tháng", "Thu", "Chi", "Còn lại"], "Năm", "Cộng"),
 "en": ("Cash book", "Summary", "Salon cash book", ["Date", "What", "Group", "In", "Out", "Paid by", "Receipt no."], ["Services", "Products", "Gift cards", "Supplies", "Rent", "Wages", "Utilities", "Advertising", "Tax, insurance", "Other"], ["Cash", "Card", "Bank transfer", "Mobile pay"], ["Group", "In", "Out"], ["Month", "In", "Out", "Left"], "Year", "Total"),
 "fi": ("Kassakirja", "Yhteenveto", "Salongin kassakirja", ["Päivä", "Selite", "Ryhmä", "Tulo", "Meno", "Maksutapa", "Tositenro"], ["Palvelut", "Tuotteet", "Lahjakortit", "Tarvikkeet", "Vuokra", "Palkat", "Sähkö ja vesi", "Mainonta", "Verot, vakuutukset", "Muu"], ["Käteinen", "Kortti", "Tilisiirto", "Mobiilimaksu"], ["Ryhmä", "Tulo", "Meno"], ["Kuukausi", "Tulo", "Meno", "Jää"], "Vuosi", "Yhteensä"),
}
def cash(lang):
    n1, n2, title, cols, groups, ways, h1, h2, year, total = CASH[lang]
    wb = book(); ws = sheet(wb, n1, title, HINT[lang], [13, 38, 20, 15, 15, 18, 16]); header(ws, 4, cols); end = 1004
    for r in range(5, end + 1):
        for c in range(1, 8): cell(ws, r, c, None, {1: DATE, 4: NUM, 5: NUM}.get(c))
    su = sheet(wb, n2, n2, HINT[lang], [22, 16, 16, 16])
    su["A3"] = year; cell(su, 3, 2, 2027, "0"); header(su, 4, h2); q = f"'{n1}'!"
    A, C, D, E = (f"{q}${x}$5:${x}${end}" for x in "ACDE")
    for m in range(1, 13):
        r = 4 + m; cell(su, r, 1, m, "0", "calc")
        for c, col in ((2, D), (3, E)): cell(su, r, c, f'=SUMIFS({col},{A},">="&DATE($B$3,A{r},1),{A},"<"&DATE($B$3,A{r}+1,1))', NUM, "calc")
        cell(su, r, 4, f"=B{r}-C{r}", NUM, "calc")
    cell(su, 17, 1, total, kind="total")
    for c in (2, 3, 4): cell(su, 17, c, f"=SUM({L(c)}5:{L(c)}16)", NUM, "total")
    header(su, 20, h1)
    for i, g in enumerate(groups):
        r = 21 + i; cell(su, r, 1, g)
        for c, col in ((2, D), (3, E)): cell(su, r, c, f'=SUMIFS({col},{C},A{r},{A},">="&DATE($B$3,1,1),{A},"<"&DATE($B$3+1,1,1))', NUM, "calc")
    dv = DataValidation(type="list", formula1=f"'{n2}'!$A$21:$A${20+len(groups)}", allow_blank=True); ws.add_data_validation(dv); dv.add(f"C5:C{end}")
    dw = DataValidation(type="list", formula1='"' + ",".join(ways) + '"', allow_blank=True); ws.add_data_validation(dw); dw.add(f"F5:F{end}")
    ws.freeze_panes = "A5"; save(wb, "cash-book", lang)

# ── stock ────────────────────────────────────────────────────
STOCK = {
 "vi": ("Danh mục", "Nhập xuất", "Sổ kho vật tư", ["Mặt hàng", "Đơn vị", "Nơi mua", "Giá mua", "Tồn đầu", "Đã nhập", "Đã dùng", "Còn lại", "Mức cần mua thêm", "Việc cần làm", "Giá trị còn lại", "Hạn dùng"], ["Ngày", "Mặt hàng", "Nhập", "Dùng", "Người ghi"], "Mua thêm"),
 "en": ("Items", "In and out", "Stock list", ["Item", "Unit", "Supplier", "Unit price", "Opening stock", "Bought", "Used", "Left", "Reorder at", "To do", "Value left", "Use by"], ["Date", "Item", "In", "Used", "Noted by"], "Buy more"),
 "fi": ("Tuotteet", "Tapahtumat", "Varastolista", ["Tuote", "Yksikkö", "Toimittaja", "Ostohinta", "Alkusaldo", "Ostettu", "Käytetty", "Jäljellä", "Tilausraja", "Toimenpide", "Varaston arvo", "Viimeinen käyttöpäivä"], ["Päivä", "Tuote", "Sisään", "Käytetty", "Merkitsijä"], "Osta lisää"),
}
def stock(lang):
    n1, n2, title, c1, c2, buy = STOCK[lang]
    wb = book(); ws = sheet(wb, n1, title, HINT[lang], [30, 10, 22, 12, 11, 11, 11, 11, 12, 14, 15, 15]); header(ws, 4, c1)
    lg = sheet(wb, n2, n2, HINT[lang], [13, 32, 12, 12, 20]); header(lg, 4, c2); q = f"'{n2}'!"
    for r in range(5, 105):
        for c in (1, 2, 3, 4, 5, 9, 12): cell(ws, r, c, None, {4: NUM, 5: NUM, 9: NUM, 12: DATE}.get(c))
        for c, col in ((6, "C"), (7, "D")): cell(ws, r, c, f'=IF(A{r}="","",SUMIFS({q}${col}$5:${col}$804,{q}$B$5:$B$804,A{r}))', NUM, "calc")
        cell(ws, r, 8, f'=IF(A{r}="","",E{r}+F{r}-G{r})', NUM, "total")
        cell(ws, r, 10, f'=IF(OR(A{r}="",I{r}=""),"",IF(H{r}<=I{r},"{buy}",""))', None, "calc").font = Font(bold=True, color="B3261E")
        cell(ws, r, 11, f'=IF(A{r}="","",H{r}*D{r})', NUM, "calc")
    for r in range(5, 805):
        for c in range(1, 6): cell(lg, r, c, None, {1: DATE, 3: NUM, 4: NUM}.get(c))
    dv = DataValidation(type="list", formula1=f"'{n1}'!$A$5:$A$104", allow_blank=True); lg.add_data_validation(dv); dv.add("B5:B804")
    ws.freeze_panes = "B5"; lg.freeze_panes = "A5"; save(wb, "stock-list", lang)

# ── Word files ───────────────────────────────────────────────
NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
D = "………………………"
def run(t, bold=False, size=None, color=None):
    pr = ("<w:b/>" if bold else "") + (f'<w:color w:val="{color}"/>' if color else "") + (f'<w:sz w:val="{size}"/>' if size else "")
    return f'<w:r>{f"<w:rPr>{pr}</w:rPr>" if pr else ""}<w:t xml:space="preserve">{escape(t)}</w:t></w:r>'
def para(t, bold=False, size=None, before=0, after=90, left=0, hang=0, keep=False, color=None):
    p = ("<w:keepNext/>" if keep else "") + f'<w:spacing w:before="{before}" w:after="{after}"/>' + (f'<w:ind w:left="{left}" w:hanging="{hang}"/>' if left else "")
    return f"<w:p><w:pPr>{p}</w:pPr>{run(t, bold, size, color)}</w:p>"
def table(rows, widths, borders=True, head=True):
    b = "".join(f'<w:{s} w:val="single" w:sz="4" w:space="0" w:color="B9B4C7"/>' for s in ("top", "left", "bottom", "right", "insideH", "insideV"))
    o = f'<w:tbl><w:tblPr><w:tblW w:w="{sum(widths)}" w:type="dxa"/>{f"<w:tblBorders>{b}</w:tblBorders>" if borders else ""}<w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid>' + "".join(f'<w:gridCol w:w="{w}"/>' for w in widths) + "</w:tblGrid>"
    for i, r in enumerate(rows):
        o += "<w:tr><w:trPr><w:cantSplit/></w:trPr>" + "".join(f'<w:tc><w:tcPr><w:tcW w:w="{w}" w:type="dxa"/></w:tcPr>{para(c, bold=head and i == 0, before=50, after=50)}</w:tc>' for c, w in zip(r, widths)) + "</w:tr>"
    return o + "</w:tbl>" + para("", after=60)
def docx(slug, lang, text):
    """# title, ## heading, - bullet, ! note, "? question" rows become a table with an answer column, ~ a | b signatures"""
    body, rows = [], []
    ans = {"vi": ["Câu hỏi", "Trả lời, ghi chú"], "en": ["Question", "Answer, notes"], "fi": ["Kysymys", "Vastaus, huomiot"]}[lang]
    sign = {"vi": "Ngày, ký, ghi rõ họ tên", "en": "Date, signature, printed name", "fi": "Päivä, allekirjoitus, nimenselvennys"}[lang]
    for ln in text.strip().split("\n") + [""]:
        if ln.startswith("? "): rows.append([ln[2:], ""]); continue
        if rows: body.append(table([ans] + rows, [5600, 3800])); rows = []
        if ln.startswith("## "): body.append(para(ln[3:], True, 26, 200, keep=True))
        elif ln.startswith("# "): body.append(para(ln[2:], True, 36, after=120))
        elif ln.startswith("! "): body.append(para(ln[2:], color="7A5A1A", after=160))
        elif ln.startswith("- "): body.append(para("–  " + ln[2:], left=360, hang=240))
        elif ln.startswith("~ "): 
            a = [x.strip() for x in ln[2:].split("|")]
            body.append(para("", before=240)); body.append(table([a, ["", ""], ["…………………………"] * 2, [sign] * 2], [4700, 4700], False))
        elif ln: body.append(para(ln))
    P = "http://schemas.openxmlformats.org/"; X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
    loc = {"vi": "vi-VN", "en": "en-GB", "fi": "fi-FI"}[lang]
    files = {
        "[Content_Types].xml": f'{X}<Types xmlns="{P}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>',
        "_rels/.rels": f'{X}<Relationships xmlns="{P}package/2006/relationships"><Relationship Id="rId1" Type="{P}officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
        "word/_rels/document.xml.rels": f'{X}<Relationships xmlns="{P}package/2006/relationships"><Relationship Id="rId1" Type="{P}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
        "word/document.xml": f'{X}<w:document {NS}><w:body>{"".join(body)}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1200" w:bottom="1134" w:left="1300" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>',
        "word/styles.xml": f'{X}<w:styles {NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="22"/><w:lang w:val="{loc}"/></w:rPr></w:rPrDefault><w:pPrDefault/></w:docDefaults></w:styles>',
    }
    with zipfile.ZipFile(os.path.join(OUT, f"{slug}-{lang}.docx"), "w", zipfile.ZIP_DEFLATED) as z:
        for n, c in files.items(): z.writestr(zipfile.ZipInfo(n, (2026, 12, 23, 0, 0, 0)), c, zipfile.ZIP_DEFLATED)

DOCS = {
"lease-review": {
"vi": """# Phiếu kiểm tra hợp đồng thuê mặt bằng
! Hỏi từng câu trước khi đặt cọc. Câu nào chủ nhà chỉ trả lời miệng thì đề nghị ghi vào hợp đồng.
## Mặt bằng và người cho thuê
? Người ký có đúng là chủ hoặc được ủy quyền cho thuê không?
? Mặt bằng có được phép dùng làm tiệm nail, tóc hoặc spa không?
? Diện tích ghi trong hợp đồng có đúng với thực tế không?
? Ai làm giấy phép nếu phải đổi công năng hoặc sửa lớn?
## Tiền
? Tiền thuê đã gồm thuế, phí quản lý, nước, sưởi, rác chưa?
? Tiền thuê tăng khi nào, theo cách tính nào, tối đa bao nhiêu?
? Tiền cọc bao nhiêu, trả lại trong bao nhiêu ngày, được trừ những gì?
? Có được miễn tiền thuê trong thời gian sửa chữa không, mấy tuần?
## Sửa chữa
? Được lắp thông gió, thêm đường nước, treo biển hiệu ở đâu?
? Ai trả khi hỏng mái, ống nước, hệ thống điện chính, máy lạnh?
? Khi trả mặt bằng phải tháo những gì, để lại những gì?
## Thời hạn và rút lui
? Thuê mấy năm, có quyền thuê tiếp không?
? Muốn trả sớm thì báo trước bao lâu, mất bao nhiêu tiền?
? Có được sang lại tiệm hoặc cho người khác thuê ghế không?
? Chủ bán nhà hoặc xây lại thì tiệm được báo trước bao lâu, được bồi thường gì?
## Điều khoản dễ mất tiền
- Bạn chịu mọi sửa chữa, kể cả mái, móng, đường ống chính.
- Chủ được tăng giá bất cứ lúc nào mà không có mức tối đa.
- Bị phạt cả tiền thuê đến hết hạn nếu trả sớm.
- Bạn phải lấy tài sản cá nhân bảo lãnh không giới hạn cho công ty.
- Cấm sang nhượng trong mọi trường hợp.
! Phiếu này giúp bạn chuẩn bị câu hỏi, không thay cho luật sư. Hãy nhờ luật sư đọc hợp đồng trước khi ký.""",
"en": """# Lease review sheet
! Ask every question before you pay a deposit. If the landlord answers only by word of mouth, ask to have it written into the lease.
## The premises and the landlord
? Is the person signing the owner, or authorised to let?
? May the premises be used as a nail, hair or beauty salon?
? Does the floor area in the lease match the real one?
? Who applies for permits if the use changes or the work is major?
## Money
? Does the rent include VAT, service charges, water, heating and waste?
? When does the rent go up, how is it worked out and what is the cap?
? How much is the deposit, when is it returned and what may be deducted?
? Is there a rent-free period while you renovate, and how long?
## Repairs
? Where may you add ventilation, water points and a sign?
? Who pays if the roof, pipes, main wiring or cooling break?
? What must you remove when you leave, and what stays?
## Term and way out
? How long is the lease, and may you renew it?
? How much notice do you give to leave early, and what does it cost?
? May you transfer the salon or rent out a chair?
? If the owner sells or rebuilds, how much notice and compensation do you get?
## Terms that often cost money
- You pay for all repairs, even the roof, foundations and main pipes.
- The landlord may raise the rent at any time with no cap.
- You owe the rent to the end of the term if you leave early.
- You give an unlimited personal guarantee for the company.
- Any transfer is forbidden.
! This sheet helps you prepare questions and does not replace a lawyer. Have a lawyer read the lease before you sign.""",
"fi": """# Liikehuoneiston vuokrasopimuksen tarkistuslista
! Kysy kaikki kohdat ennen vakuuden maksamista. Jos vuokranantaja vastaa vain suullisesti, pyydä kirjaamaan asia sopimukseen.
## Tila ja vuokranantaja
? Onko allekirjoittaja omistaja tai valtuutettu vuokraamaan tilan?
? Saako tilaa käyttää kynsi-, hius- tai kauneussalonkina?
? Vastaako sopimuksen pinta-ala todellista?
? Kuka hakee luvat, jos käyttötarkoitus muuttuu tai remontti on suuri?
## Raha
? Sisältyvätkö vuokraan arvonlisävero, hoitokulut, vesi, lämmitys ja jätehuolto?
? Milloin vuokra nousee, miten korotus lasketaan ja mikä on yläraja?
? Paljonko vakuus on, milloin se palautetaan ja mitä siitä saa vähentää?
? Onko remontin aika vuokravapaa, ja kuinka pitkään?
## Korjaukset
? Minne saat asentaa ilmanvaihtoa, vesipisteitä ja kyltin?
? Kuka maksaa, jos katto, putket, pääsähköt tai jäähdytys rikkoutuvat?
? Mitä on purettava lähtiessä ja mikä jää?
## Kesto ja irtautuminen
? Kuinka pitkä sopimus on, ja voiko sitä jatkaa?
? Mikä on irtisanomisaika, ja mitä ennenaikainen lähtö maksaa?
? Saatko siirtää salongin toiselle tai vuokrata tuolin?
? Jos omistaja myy tai rakentaa uudelleen, milloin siitä ilmoitetaan ja mitä korvataan?
## Ehdot, jotka tulevat usein kalliiksi
- Maksat kaikki korjaukset, myös katon, perustukset ja pääputket.
- Vuokranantaja voi korottaa vuokraa milloin tahansa ilman ylärajaa.
- Maksat vuokran kauden loppuun, jos lähdet aikaisemmin.
- Annat yhtiön puolesta rajattoman henkilökohtaisen takauksen.
- Sopimuksen siirto on aina kielletty.
! Lista auttaa valmistelemaan kysymyksiä eikä korvaa juristia. Pyydä juristia lukemaan sopimus ennen allekirjoitusta."""},
"chair-rental": {
"vi": f"""# Thỏa thuận thuê ghế trong tiệm (bản nháp)
! Bản nháp để hai bên bàn với nhau, chưa có luật sư đọc. Dùng cho người thuê ghế tự kinh doanh, không dùng thay hợp đồng lao động.
## 1. Hai bên
Chủ tiệm (tên, mã số kinh doanh, địa chỉ, điện thoại): {D}{D}
Người thuê ghế (tên, mã số kinh doanh, địa chỉ, điện thoại): {D}{D}
## 2. Chỗ thuê
- Địa chỉ tiệm và vị trí ghế, bàn hoặc phòng: {D}
- Ngày và giờ được dùng: {D}
- Đồ của tiệm được dùng chung (bồn gội, máy hấp, khăn, mạng): {D}
- Đồ người thuê tự mang: {D}
## 3. Tiền thuê
Chọn một cách và gạch bỏ cách còn lại.
- Tiền cố định: {D} mỗi tháng / tuần / ngày.
- Phần trăm: tiệm nhận ……% doanh thu chưa thuế của người thuê.
- Tiền thuê đã gồm điện, nước, thuế chưa: {D}
- Ngày trả và cách trả: {D}. Tiền cọc: {D}
## 4. Khách và tiền khách trả
- Người thuê tự đặt giá, tự nhận lịch và tự nhận tiền của khách mình.
- Nếu tiệm thu hộ thì trả lại cho người thuê vào ngày: {D}
- Khi hết thỏa thuận, khách của ai do người đó giữ liên lạc, theo luật bảo vệ dữ liệu cá nhân.
## 5. Trách nhiệm
- Mỗi bên tự khai thuế, tự đóng bảo hiểm và tự giữ sổ sách của mình.
- Người thuê chịu trách nhiệm về dịch vụ mình làm và có bảo hiểm trách nhiệm: {D}
- Hai bên khử khuẩn dụng cụ và giữ chỗ làm sạch sau mỗi khách.
- Ai làm hỏng đồ thì người đó sửa hoặc đền.
## 6. Thời hạn
- Bắt đầu ngày {D}, kết thúc ngày {D} hoặc không có ngày kết thúc.
- Mỗi bên báo trước …… ngày bằng văn bản nếu muốn dừng.
- Được dừng ngay nếu bên kia không trả tiền quá …… ngày hoặc vi phạm nặng.
## 7. Khi có tranh chấp
Hai bên nói chuyện trước. Nếu không xong thì giải quyết theo luật của nước và tòa án nơi có tiệm.
Thỏa thuận làm thành 2 bản, mỗi bên giữ 1 bản.
~ Chủ tiệm | Người thuê ghế""",
"en": f"""# Chair rental agreement (draft)
! A draft to help both sides talk it through. No lawyer has read it. It is for a self-employed person who rents a chair and does not replace an employment contract.
## 1. The parties
Salon owner (name, business ID, address, phone): {D}{D}
Chair renter (name, business ID, address, phone): {D}{D}
## 2. The place
- Salon address and which chair, desk or room: {D}
- Days and hours of use: {D}
- Shared salon equipment (basins, steriliser, towels, internet): {D}
- What the renter brings: {D}
## 3. The rent
Choose one and cross out the other.
- Fixed: {D} a month / week / day.
- Percentage: the salon receives ……% of the renter's sales without VAT.
- Are power, water and VAT included: {D}
- Payment day and method: {D}. Deposit: {D}
## 4. Customers and payments
- The renter sets their own prices, takes their own bookings and is paid directly by their own customers.
- If the salon collects payments, it passes them to the renter on: {D}
- When the agreement ends, each side keeps in touch with its own customers, within data protection law.
## 5. Responsibility
- Each side files its own taxes, pays its own insurance and keeps its own books.
- The renter answers for the services they provide and has liability insurance: {D}
- Both sides disinfect tools and leave the place clean after each customer.
- Whoever breaks something repairs or replaces it.
## 6. Term
- Starts on {D}, ends on {D} or runs until further notice.
- Either side may end it with …… days' written notice.
- It may be ended at once if the other side is more than …… days late with payment or breaks it seriously.
## 7. Disputes
The parties talk first. If that fails, the law of the country and the court where the salon is located apply.
Made in 2 copies, one for each side.
~ Salon owner | Chair renter""",
"fi": f"""# Tuolivuokrasopimus (luonnos)
! Luonnos osapuolten keskustelun pohjaksi. Juristi ei ole lukenut sitä. Se on tarkoitettu itsenäiselle yrittäjälle, joka vuokraa tuolin, eikä se korvaa työsopimusta.
## 1. Osapuolet
Salongin omistaja (nimi, Y-tunnus, osoite, puhelin): {D}{D}
Tuolin vuokraaja (nimi, Y-tunnus, osoite, puhelin): {D}{D}
## 2. Paikka
- Salongin osoite ja vuokrattava tuoli, pöytä tai huone: {D}
- Käyttöpäivät ja -ajat: {D}
- Yhteisessä käytössä (pesupaikat, sterilointilaite, pyyhkeet, netti): {D}
- Vuokraajan omat välineet: {D}
## 3. Vuokra
Valitse toinen ja yliviivaa toinen.
- Kiinteä: {D} kuukaudessa / viikossa / päivässä.
- Prosentti: salonki saa ……% vuokraajan arvonlisäverottomasta myynnistä.
- Sisältyvätkö sähkö, vesi ja arvonlisävero: {D}
- Maksupäivä ja -tapa: {D}. Vakuus: {D}
## 4. Asiakkaat ja maksut
- Vuokraaja päättää omat hintansa, ottaa omat varauksensa ja saa maksut suoraan omilta asiakkailtaan.
- Jos salonki ottaa maksut vastaan, se tilittää ne vuokraajalle: {D}
- Sopimuksen päättyessä kumpikin pitää yhteyttä omiin asiakkaisiinsa tietosuojalain mukaisesti.
## 5. Vastuu
- Kumpikin hoitaa omat veronsa, vakuutuksensa ja kirjanpitonsa.
- Vuokraaja vastaa omista palveluistaan ja hänellä on vastuuvakuutus: {D}
- Kumpikin desinfioi välineet ja siistii paikan jokaisen asiakkaan jälkeen.
- Se, joka rikkoo jotain, korjaa tai korvaa sen.
## 6. Kesto
- Alkaa {D}, päättyy {D} tai on voimassa toistaiseksi.
- Kumpikin voi irtisanoa sopimuksen kirjallisesti …… päivän irtisanomisajalla.
- Sopimuksen voi purkaa heti, jos toisen maksu on yli …… päivää myöhässä tai hän rikkoo sopimusta vakavasti.
## 7. Erimielisyydet
Osapuolet neuvottelevat ensin. Jos sopua ei synny, sovelletaan salongin sijaintimaan lakia ja paikallista tuomioistuinta.
Sopimusta on tehty 2 kappaletta, yksi kummallekin.
~ Salongin omistaja | Tuolin vuokraaja"""},
"staff-terms": {
"vi": f"""# Phiếu chốt điều kiện làm việc với thợ
! Điền phiếu này trước khi soạn hợp đồng lao động, để hai bên hiểu giống nhau. Phiếu này không phải hợp đồng. Hợp đồng phải theo luật và thỏa ước ngành của nước nơi có tiệm.
## Công việc
? Tên tiệm, tên thợ, ngày bắt đầu
? Công việc chính và dịch vụ được làm
? Nơi làm việc
? Có thời hạn hay không, lý do nếu có thời hạn
? Thử việc bao lâu
## Giờ làm
? Số giờ mỗi tuần, ca sáng, ca tối, cuối tuần
? Lịch làm được báo trước mấy ngày
? Làm thêm giờ tính tiền thế nào
? Ngày nghỉ và nghỉ phép năm
## Lương
? Lương cứng hoặc lương giờ
? Hoa hồng bao nhiêu phần trăm, tính trên giá đã hay chưa trừ thuế và vật tư
? Mức tối thiểu được bảo đảm khi vắng khách
? Thưởng khi đạt mức nào
? Tiền tip thuộc về ai, chia thế nào
? Ngày trả lương
## Trong tiệm
? Ai mua dụng cụ, đồng phục, găng tay, khẩu trang
? Khách không hài lòng, làm lại thì tính công thế nào
? Khách bỏ hẹn thì thợ có được trả tiền không
? Học thêm nghề: ai trả tiền, có tính giờ làm không
## Khi nghỉ
? Báo trước bao lâu
? Trả lại chìa khóa, dụng cụ, dữ liệu khách ra sao
~ Chủ tiệm | Thợ""",
"en": """# Working terms sheet for salon staff
! Fill this in before you draw up the employment contract, so both sides mean the same thing. It is not a contract. The contract must follow the law and the collective agreement of the country where the salon is.
## The job
? Salon, employee, start date
? Main tasks and services the person may do
? Place of work
? Permanent or fixed-term, and the reason if fixed-term
? Length of the trial period
## Hours
? Hours a week, mornings, evenings, weekends
? How many days ahead the rota is given
? How overtime is paid
? Days off and annual leave
## Pay
? Base or hourly pay
? Commission rate, and whether it is counted before or after VAT and materials
? Guaranteed minimum on quiet days
? Bonus, and the target for it
? Who the tips belong to and how they are shared
? Pay day
## In the salon
? Who buys tools, uniforms, gloves and masks
? How a redo for an unhappy customer is paid
? Whether staff are paid when a customer does not show up
? Training: who pays, and does it count as working time
## Leaving
? Notice period
? How keys, tools and customer data are returned
~ Salon owner | Employee""",
"fi": """# Työehtojen muistio salongin työntekijälle
! Täytä tämä ennen työsopimuksen laatimista, jotta kumpikin ymmärtää ehdot samalla tavalla. Tämä ei ole sopimus. Työsopimuksen on noudatettava salongin sijaintimaan lakia ja työehtosopimusta.
## Työ
? Salonki, työntekijä, aloituspäivä
? Päätehtävät ja palvelut, joita saa tehdä
? Työpaikka
? Toistaiseksi vai määräaikainen, ja määräaikaisuuden peruste
? Koeajan pituus
## Työaika
? Tunnit viikossa, aamut, illat, viikonloput
? Montako päivää etukäteen työvuorot kerrotaan
? Miten ylityö korvataan
? Vapaapäivät ja vuosiloma
## Palkka
? Peruspalkka tai tuntipalkka
? Provisioprosentti, ja lasketaanko se ennen vai jälkeen arvonlisäveron ja tarvikkeiden
? Taattu vähimmäispalkka hiljaisina päivinä
? Bonus ja sen raja
? Kenelle tipit kuuluvat ja miten ne jaetaan
? Palkkapäivä
## Salongissa
? Kuka ostaa välineet, työvaatteet, käsineet ja maskit
? Miten korvataan uusintatyö tyytymättömälle asiakkaalle
? Maksetaanko työntekijälle, jos asiakas ei saavu
? Koulutus: kuka maksaa ja lasketaanko se työajaksi
## Työsuhteen päättyessä
? Irtisanomisaika
? Miten avaimet, välineet ja asiakastiedot palautetaan
~ Salongin omistaja | Työntekijä"""},
}

os.makedirs(OUT, exist_ok=True)
for lg in LANGS:
    budget(lg); payroll(lg); cash(lg); stock(lg)
    for slug, t in DOCS.items(): docx(slug, lg, t[lg])
print(len(os.listdir(OUT)), "files")
