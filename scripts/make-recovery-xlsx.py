"""Builds public/recovery-sheet-distributor.xlsx (needs openpyxl). Run: python scripts/make-recovery-xlsx.py"""
from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

LAST = 501  # 500 bills
GREEN = PatternFill("solid", fgColor="0E6B45")
GREY = PatternFill("solid", fgColor="F0F3F1")
RED = PatternFill("solid", bgColor="F8D7D3")
LINE = Border(bottom=Side(style="thin", color="C8D0CC"))
HEAD = Font(bold=True, color="FFFFFF")


def header(ws, row, titles, widths=None):
    for i, title in enumerate(titles, 1):
        c = ws.cell(row, i, title)
        c.font, c.fill = HEAD, GREEN
        c.alignment = Alignment(wrap_text=True, vertical="center")
        if widths:
            ws.column_dimensions[c.column_letter].width = widths[i - 1]
    ws.row_dimensions[row].height = 32


wb = Workbook()
ws = wb.active
ws.title = "Bills"
header(ws, 1, ["Shop / Dukan", "Area / Route", "Salesman", "Bill date", "Bill amount", "Received", "Baqaya", "Days", "Age", "Next date / note"],
       [28, 16, 16, 13, 14, 13, 14, 8, 11, 24])
examples = [("Example General Store", "Route 1", "Salesman A", 41, 20000, 1500), ("Example Karyana", "Route 1", "Salesman A", 12, 7200, 0),
            ("Example Bakers", "Route 2", "Salesman B", 23, 26000, 0)]
for r in range(2, LAST + 1):
    if r - 2 < len(examples):
        shop, area, man, days, bill, got = examples[r - 2]
        for col, value in enumerate([shop, area, man, f"=TODAY()-{days}", bill, got], 1):
            ws.cell(r, col, value)
    ws.cell(r, 7, f'=IF(E{r}="","",E{r}-F{r})')
    ws.cell(r, 8, f'=IF(OR(D{r}="",E{r}="",G{r}<=0),-1,MAX(0,TODAY()-D{r}))')  # -1 is hidden: paid and empty rows sort last
    ws.cell(r, 9, f'=IF(E{r}="","",IF(G{r}<=0,"Clear",IF(D{r}="","No date",IF(H{r}<=7,"0-7 days",IF(H{r}<=15,"8-15 days",IF(H{r}<=30,"16-30 days","30+ days"))))))')
    ws.cell(r, 4).number_format = "dd-mmm-yyyy"
    ws.cell(r, 8).number_format = "0;;0"
    for col in (5, 6, 7):
        ws.cell(r, col).number_format = "#,##0"
    for col in range(1, 11):
        ws.cell(r, col).border = LINE
        if col in (7, 8, 9):
            ws.cell(r, col).fill = GREY
ws.freeze_panes = "B2"
ws.auto_filter.ref = f"A1:J{LAST}"
ws.conditional_formatting.add(f"A2:J{LAST}", FormulaRule(formula=['$I2="30+ days"'], fill=RED))
dates = DataValidation(type="date", operator="greaterThan", formula1="36526", allow_blank=True, showErrorMessage=True, errorTitle="Date", error="Tareekh likhein, jaise 05-Jan-2027")
money = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True, showErrorMessage=True, errorTitle="Amount", error="Sirf raqam likhein, jaise 12500")
for rule, area in ((dates, f"D2:D{LAST}"), (money, f"E2:F{LAST}")):
    ws.add_data_validation(rule)
    rule.add(area)
ws.page_setup.orientation, ws.page_setup.paperSize, ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = "landscape", 9, 1, 0
ws.sheet_properties.pageSetUpPr.fitToPage = True
ws.print_title_rows = "1:1"

s = wb.create_sheet("Summary")
ages = ["0-7 days", "8-15 days", "16-30 days", "30+ days", "No date"]
header(s, 1, ["Baqaya by age", "PKR"], [26, 16])
for i, age in enumerate(ages, 2):
    s.cell(i, 1, age)
    s.cell(i, 2, f"=SUMIFS(Bills!$G$2:$G${LAST},Bills!$I$2:$I${LAST},A{i})")
s.cell(7, 1, "Total").font = s.cell(7, 2, "=SUM(B2:B6)").font = Font(bold=True)
header(s, 10, ["Salesman (naam likhein)", "Total baqaya", "30+ days"])
s.column_dimensions["C"].width = 16
for r in range(11, 31):
    if r < 13:
        s.cell(r, 1, ["Salesman A", "Salesman B"][r - 11])
    s.cell(r, 2, f'=IF(A{r}="","",SUMIFS(Bills!$G$2:$G${LAST},Bills!$C$2:$C${LAST},A{r},Bills!$G$2:$G${LAST},">0"))')
    s.cell(r, 3, f'=IF(A{r}="","",SUMIFS(Bills!$G$2:$G${LAST},Bills!$C$2:$C${LAST},A{r},Bills!$I$2:$I${LAST},"30+ days"))')
for row in s.iter_rows(min_row=2, max_row=30, min_col=2, max_col=3):
    for c in row:
        if c.row != 10:
            c.number_format = "#,##0"

h = wb.create_sheet("Kaise istemal karein")
h.column_dimensions["A"].width = 100
for i, text in enumerate([
    "1. 'Bills' sheet mein teen example lines mita dein, phir apni dukanein likhein: ek bill, ek line. Grey columns khud bharte hain.",
    "2. Payment aaye to 'Received' mein ab tak ki kul wasool raqam likhein. Baqaya khud kam ho jata hai.",
    "3. Filter se salesman chunein, 'Days' ko bare se chota sort karein, aur list print kar ke salesman ko dein.",
    "4. 30 din se purane baqaye laal ho jate hain. Agla maal dene se pehle us dukan se khud baat karein.",
    "5. 'Summary' mein kul baqaya umar aur salesman ke hisaab se dekhein. Salesman ka naam dono sheets mein aik jaisa likhein.",
    "Is sheet mein 500 bills ki jagah hai. Isay apne paas rakhein; file kisi ko data nahi bhejti.",
    "Free sheet by Muhammad Abdullah, www.m-abdullah.me/recovery-sheet",
], 1):
    h.cell(i, 1, text).alignment = Alignment(wrap_text=True, vertical="top")

wb.properties.creator, wb.properties.title = "Muhammad Abdullah", "Distributor recovery sheet"
wb.save(Path(__file__).resolve().parent.parent / "public" / "recovery-sheet-distributor.xlsx")
