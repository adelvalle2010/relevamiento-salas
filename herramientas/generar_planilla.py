import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule, FormulaRule, ColorScaleRule
from openpyxl.utils import get_column_letter as L

PERIOD = "Año" if "--anio" in sys.argv else "Mes"
SAMPLE = "--sample" in sys.argv
OUT = sys.argv[1]
N = 300  # filas preparadas en Relevamiento
NM = 200
NS = 25  # salas máximas

HDR = PatternFill("solid", fgColor="1F4E78")
HFONT = Font(bold=True, color="FFFFFF")
SUB = PatternFill("solid", fgColor="DDEBF7")
CALC = PatternFill("solid", fgColor="F2F2F2")
thin = Side(style="thin", color="BFBFBF")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
GREEN = PatternFill("solid", fgColor="C6EFCE")
YELLOW = PatternFill("solid", fgColor="FFEB9C")
RED = PatternFill("solid", fgColor="FFC7CE")

wb = Workbook()

def header(ws, row, cols, widths=None):
    for i, c in enumerate(cols, 1):
        cell = ws.cell(row=row, column=i, value=c)
        cell.fill = HDR; cell.font = HFONT; cell.border = BOX
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
    if widths:
        for i, w in enumerate(widths, 1):
            ws.column_dimensions[L(i)].width = w
    ws.row_dimensions[row].height = 45
    ws.freeze_panes = ws.cell(row=row + 1, column=1)

def dv_list(ws, items, rng, prompt=None):
    dv = DataValidation(type="list", formula1='"' + ",".join(items) + '"', allow_blank=True)
    dv.error = "Elegí una opción de la lista"; dv.showErrorMessage = True
    if prompt:
        dv.prompt = prompt; dv.showInputMessage = True
    ws.add_data_validation(dv); dv.add(rng)

def dv_ref(ws, ref, rng):
    dv = DataValidation(type="list", formula1=ref, allow_blank=True)
    dv.error = "Elegí una opción de la lista (se carga en la hoja Salas)"; dv.showErrorMessage = True
    ws.add_data_validation(dv); dv.add(rng)

def dv_int(ws, rng, lo=0, hi=999):
    dv = DataValidation(type="whole", operator="between", formula1=str(lo), formula2=str(hi), allow_blank=True)
    dv.error = f"Ingresá un número entero entre {lo} y {hi}"; dv.showErrorMessage = True
    ws.add_data_validation(dv); dv.add(rng)

def brm(ws, rng):
    ws.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Bueno"'], fill=GREEN))
    ws.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Regular"'], fill=YELLOW))
    ws.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Malo"'], fill=RED))

BRM = ["Bueno", "Regular", "Malo"]
SN = ["Sí", "No"]

# ---------------- Instrucciones ----------------
ins = wb.active; ins.title = "Instrucciones"
ins.column_dimensions["A"].width = 110
lines = [
    ("Planilla de relevamiento de salas informáticas", "title"),
    ("", None),
    ("Cómo usarla", "h"),
    ("1. Hoja «Salas»: cargá una vez cada escuela y sala, con su cantidad de equipos y numeración. Alimenta los desplegables.", None),
    ("2. Hoja «Relevamiento»: una fila por sala por día. Elegí escuela y sala del desplegable y completá cada columna. Las columnas grises (Puntaje y Estado) se calculan solas.", None),
    ("3. Hoja «Mantenimiento»: anotá cada reposición, reparación o mejora realizada (con costo si lo hubo).", None),
    ("4. Hoja «Pendientes»: lo que hay que hacer. Cambiá el Estado a «Resuelto» y poné la fecha cuando se termine.", None),
    ("5. Hoja «Reportes»: elegí Tipo (Mes / Semestre / Año), el año, y el mes o semestre. La tabla por sala y el resumen mes a mes se actualizan solos.", None),
    ("", None),
    ("Cómo se calcula el Puntaje (0 a 100)", "h"),
    ("Se parte de 100 y se descuenta:", None),
    ("• Equipos que no funcionan: hasta 30 puntos, proporcional (si 5 de 20 no funcionan, se descuentan 7,5).", None),
    ("• Cada teclado o ratón faltante: 2 puntos (máximo 10).  • Teclados con teclas faltantes: 5 puntos.", None),
    ("• Internet: Parcial 7 puntos, No 15 puntos.", None),
    ("• Cables de poder, cables de video, limpieza y orden: Regular 4 puntos, Malo 8 puntos cada uno.", None),
    ("• Mobiliario rayado: 3 puntos.", None),
    ("Estado: Bueno (80 o más), Regular (60 a 79), Crítico (menos de 60).", None),
    ("", None),
    ("Consejos", "h"),
    ("• No borres ni muevas las columnas grises: tienen fórmulas.", None),
    ("• En «N.º de equipos con problemas» anotá los números separados por coma (ej. 3, 7, 12) y en Observaciones el detalle.", None),
    ("• Si hay que agregar más filas, copiá la última fila completa hacia abajo para conservar fórmulas y desplegables.", None),
]
for i, (t, kind) in enumerate(lines, 1):
    c = ins.cell(row=i, column=1, value=t)
    c.alignment = Alignment(wrap_text=True)
    if kind == "title": c.font = Font(bold=True, size=16, color="1F4E78")
    if kind == "h": c.font = Font(bold=True, size=12, color="1F4E78")

# ---------------- Salas ----------------
sa = wb.create_sheet("Salas")
header(sa, 1, ["Escuela", "Sala", "Cantidad de equipos", "Numeración (ej. PC01 a PC20)", "Referente / responsable", "Notas"],
       [30, 22, 14, 26, 24, 40])
dv_int(sa, f"C2:C{NS+1}", 0, 200)
if SAMPLE:
    for r, row in enumerate([("Escuela N.º 1", "Sala 1", 20, "PC01 a PC20", "", ""),
                             ("Escuela N.º 1", "Sala 2", 15, "PC01 a PC15", "", ""),
                             ("Escuela N.º 2", "Sala A", 25, "1 a 25", "", "")], 2):
        for c, v in enumerate(row, 1): sa.cell(row=r, column=c, value=v)

ESC_REF = f"Salas!$A$2:$A${NS+1}"
SALA_REF = f"Salas!$B$2:$B${NS+1}"

# ---------------- Relevamiento ----------------
rv = wb.create_sheet("Relevamiento")
cols = ["Fecha", "Hora", "Escuela", "Sala", "Responsable", "Equipos totales", "Equipos que funcionan",
        "N.º de equipos con problemas", "Teclados faltantes", "Ratones faltantes", "¿Faltan teclas?",
        "Cantidad de teclas faltantes", "Internet", "Cables de poder", "Cables VGA / HDMI / DisplayPort",
        "Limpieza", "Orden de sillas y equipos", "Mobiliario rayado", "Observaciones", "Puntaje (0-100)", "Estado"]
header(rv, 1, cols, [11, 8, 24, 16, 16, 9, 10, 16, 9, 9, 9, 10, 10, 11, 13, 11, 12, 10, 36, 10, 10])
last = N + 1
for r in range(2, last + 1):
    rv.cell(row=r, column=1).number_format = "DD/MM/YYYY"
    rv.cell(row=r, column=2).number_format = "HH:MM"
    # Equipos totales: si se deja vacío, se toma de Salas
    score = (f'=IF(D{r}="","",MAX(0,ROUND(100'
             f'-IF(N(F{r})>0,30*MAX(0,N(F{r})-N(G{r}))/N(F{r}),0)'
             f'-MIN(10,2*(N(I{r})+N(J{r})))'
             f'-IF(K{r}="Sí",5,0)'
             f'-IF(M{r}="No",15,IF(M{r}="Parcial",7,0))'
             f'-4*(COUNTIF(N{r}:Q{r},"Regular")+2*COUNTIF(N{r}:Q{r},"Malo"))'
             f'-IF(R{r}="Sí",3,0),0)))')
    rv.cell(row=r, column=20, value=score)
    rv.cell(row=r, column=21, value=f'=IF(T{r}="","",IF(T{r}>=80,"Bueno",IF(T{r}>=60,"Regular","Crítico")))')
    for c in (20, 21):
        rv.cell(row=r, column=c).fill = CALC
        rv.cell(row=r, column=c).alignment = Alignment(horizontal="center")
dvd = DataValidation(type="date", operator="greaterThan", formula1="36526", allow_blank=True)
dvd.error = "Ingresá una fecha válida (dd/mm/aaaa)"; dvd.showErrorMessage = True
rv.add_data_validation(dvd); dvd.add(f"A2:A{last}")
dv_ref(rv, ESC_REF, f"C2:C{last}")
dv_ref(rv, SALA_REF, f"D2:D{last}")
dv_int(rv, f"F2:G{last}", 0, 200)
dv_int(rv, f"I2:J{last}", 0, 200)
dv_int(rv, f"L2:L{last}", 0, 500)
dv_list(rv, SN, f"K2:K{last}")
dv_list(rv, SN, f"R2:R{last}")
dv_list(rv, ["Sí", "Parcial", "No"], f"M2:M{last}")
dv_list(rv, BRM, f"N2:Q{last}")
brm(rv, f"N2:Q{last}")
rv.conditional_formatting.add(f"M2:M{last}", CellIsRule(operator="equal", formula=['"Sí"'], fill=GREEN))
rv.conditional_formatting.add(f"M2:M{last}", CellIsRule(operator="equal", formula=['"Parcial"'], fill=YELLOW))
rv.conditional_formatting.add(f"M2:M{last}", CellIsRule(operator="equal", formula=['"No"'], fill=RED))
for rng in (f"K2:K{last}", f"R2:R{last}"):
    rv.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=['"Sí"'], fill=YELLOW))
rv.conditional_formatting.add(f"U2:U{last}", CellIsRule(operator="equal", formula=['"Bueno"'], fill=GREEN))
rv.conditional_formatting.add(f"U2:U{last}", CellIsRule(operator="equal", formula=['"Regular"'], fill=YELLOW))
rv.conditional_formatting.add(f"U2:U{last}", CellIsRule(operator="equal", formula=['"Crítico"'], fill=RED))
rv.conditional_formatting.add(f"T2:T{last}", ColorScaleRule(start_type="num", start_value=40, start_color="F8696B",
                              mid_type="num", mid_value=70, mid_color="FFEB84", end_type="num", end_value=100, end_color="63BE7B"))
if SAMPLE:
    import datetime as d
    rows = [
        (d.date(2026, 3, 2), "Escuela N.º 1", "Sala 1", 20, 18, "4, 9", 1, 0, "Sí", 3, "Sí", "Bueno", "Regular", "Bueno", "Bueno", "No"),
        (d.date(2026, 3, 3), "Escuela N.º 1", "Sala 1", 20, 20, "", 0, 0, "No", 0, "No", "Bueno", "Bueno", "Malo", "Regular", "Sí"),
        (d.date(2026, 3, 3), "Escuela N.º 1", "Sala 2", 15, 15, "", 0, 0, "No", 0, "Sí", "Bueno", "Bueno", "Bueno", "Bueno", "No"),
        (d.date(2026, 8, 10), "Escuela N.º 2", "Sala A", 25, 20, "1,2,3,4,5", 2, 3, "Sí", 6, "Parcial", "Malo", "Malo", "Regular", "Malo", "Sí"),
    ]
    for i, t in enumerate(rows, 2):
        vals = [t[0], None, t[1], t[2], "", t[3], t[4], t[5], t[6], t[7], t[8], t[9], t[10], t[11], t[12], t[13], t[14], t[15]]
        for c, v in enumerate(vals, 1):
            if v is not None: rv.cell(row=i, column=c, value=v)

# ---------------- Mantenimiento ----------------
mt = wb.create_sheet("Mantenimiento")
header(mt, 1, ["Fecha", "Escuela", "Sala", "Tipo", "Elemento", "Equipo n.º", "Descripción", "Cantidad",
               "Costo ($)", "Realizado por", "Observaciones"], [11, 24, 16, 13, 16, 10, 40, 9, 11, 18, 30])
ml = NM + 1
for r in range(2, ml + 1):
    mt.cell(row=r, column=1).number_format = "DD/MM/YYYY"
    mt.cell(row=r, column=9).number_format = '"$" #,##0'
dvd2 = DataValidation(type="date", operator="greaterThan", formula1="36526", allow_blank=True)
mt.add_data_validation(dvd2); dvd2.add(f"A2:A{ml}")
dv_ref(mt, ESC_REF, f"B2:B{ml}")
dv_ref(mt, SALA_REF, f"C2:C{ml}")
dv_list(mt, ["Reposición", "Reparación", "Mejora"], f"D2:D{ml}")
dv_list(mt, ["Teclado", "Ratón", "Monitor", "CPU / gabinete", "Cable de poder", "Cable de video",
             "Red / internet", "Software", "Mobiliario", "Limpieza", "Otro"], f"E2:E{ml}")
dv_int(mt, f"H2:H{ml}", 0, 9999)
if SAMPLE:
    import datetime as d
    for i, t in enumerate([(d.date(2026, 3, 4), "Escuela N.º 1", "Sala 1", "Reposición", "Ratón", "4", "Ratón nuevo", 1, 450),
                           (d.date(2026, 8, 12), "Escuela N.º 2", "Sala A", "Reparación", "Cable de poder", "", "Cambio de zapatilla", 1, 900),
                           (d.date(2026, 8, 20), "Escuela N.º 2", "Sala A", "Mejora", "Red / internet", "", "Repetidor wifi", 1, 2500)], 2):
        for c, v in enumerate(t, 1): mt.cell(row=i, column=c, value=v)

# ---------------- Pendientes ----------------
pe = wb.create_sheet("Pendientes")
header(pe, 1, ["Fecha detectado", "Escuela", "Sala", "Equipo n.º", "Qué hay que hacer", "Prioridad", "Estado",
               "Responsable", "Fecha resuelto", "Días abierto"], [12, 24, 16, 10, 44, 10, 12, 18, 12, 10])
for r in range(2, ml + 1):
    pe.cell(row=r, column=1).number_format = "DD/MM/YYYY"
    pe.cell(row=r, column=9).number_format = "DD/MM/YYYY"
    c = pe.cell(row=r, column=10, value=f'=IF(A{r}="","",IF(I{r}="",TODAY(),I{r})-A{r})')
    c.fill = CALC; c.number_format = "0"
dv_ref(pe, ESC_REF, f"B2:B{ml}")
dv_ref(pe, SALA_REF, f"C2:C{ml}")
dv_list(pe, ["Alta", "Media", "Baja"], f"F2:F{ml}")
dv_list(pe, ["Pendiente", "En curso", "Resuelto"], f"G2:G{ml}")
pe.conditional_formatting.add(f"F2:F{ml}", CellIsRule(operator="equal", formula=['"Alta"'], fill=RED))
pe.conditional_formatting.add(f"F2:F{ml}", CellIsRule(operator="equal", formula=['"Media"'], fill=YELLOW))
pe.conditional_formatting.add(f"G2:G{ml}", CellIsRule(operator="equal", formula=['"Resuelto"'], fill=GREEN))
pe.conditional_formatting.add(f"G2:G{ml}", CellIsRule(operator="equal", formula=['"Pendiente"'], fill=RED))
pe.conditional_formatting.add(f"G2:G{ml}", CellIsRule(operator="equal", formula=['"En curso"'], fill=YELLOW))
# lista sugerida de tareas habituales en Instrucciones? se dejan ejemplos de filas
tareas = [
    ("Alta", "Reponer teclados / ratones faltantes"),
    ("Alta", "Revisar conexión a internet de la sala"),
    ("Media", "Cambiar cables de poder o zapatillas dañadas"),
    ("Media", "Reemplazar cables VGA/HDMI flojos o dañados"),
    ("Media", "Limpieza profunda de teclados, pantallas y gabinetes"),
    ("Baja", "Actualizar sistema operativo y antivirus"),
    ("Baja", "Etiquetar equipos con su número"),
    ("Baja", "Ordenar y sujetar cableado (precintos / canaletas)"),
]

# ---------------- Reportes ----------------
rp = wb.create_sheet("Reportes")
rp["A1"] = "Reporte por período"; rp["A1"].font = Font(bold=True, size=16, color="1F4E78")
labels = [("A3", "Tipo de período"), ("A4", "Año"), ("A5", "Mes (1 a 12)"), ("A6", "Semestre (1 o 2)"),
          ("A8", "Desde"), ("A9", "Hasta")]
for a, t in labels:
    rp[a] = t; rp[a].font = Font(bold=True)
rp["B3"] = PERIOD; rp["B4"] = 2026; rp["B5"] = 11; rp["B6"] = 2
for a in ("B3", "B4", "B5", "B6"):
    rp[a].fill = PatternFill("solid", fgColor="FFF2CC"); rp[a].border = BOX
rp["C3"] = "← cambiá estas celdas amarillas"
rp["C3"].font = Font(italic=True, color="808080")
dv_list(rp, ["Mes", "Semestre", "Año"], "B3")
dv_int(rp, "B4", 2020, 2100); dv_int(rp, "B5", 1, 12); dv_int(rp, "B6", 1, 2)
rp["B8"] = '=IF(B3="Mes",DATE(B4,B5,1),IF(B3="Semestre",DATE(B4,IF(B6=1,1,7),1),DATE(B4,1,1)))'
rp["B9"] = '=IF(B3="Mes",EOMONTH(B8,0),IF(B3="Semestre",EOMONTH(B8,5),DATE(B4,12,31)))'
for a in ("B8", "B9"):
    rp[a].number_format = "DD/MM/YYYY"; rp[a].fill = CALC

H0 = 11
rcols = ["Escuela", "Sala", "Relevamientos", "Puntaje promedio", "Puntaje mínimo", "Prom. equipos que no funcionan",
         "Días sin internet", "% días sin internet total", "Días con cables en mal estado", "Días limpieza Regular/Malo",
         "Días orden Regular/Malo", "Días con teclas faltantes", "Reposiciones", "Reparaciones", "Mejoras", "Gasto ($)",
         "Pendientes abiertos"]
rp.cell(row=H0 - 1, column=1, value="Por sala").font = Font(bold=True, size=12, color="1F4E78")
for i, c in enumerate(rcols, 1):
    cell = rp.cell(row=H0, column=i, value=c)
    cell.fill = HDR; cell.font = HFONT; cell.border = BOX
    cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
rp.row_dimensions[H0].height = 48
widths = [24, 16, 12, 11, 10, 13, 10, 11, 12, 12, 11, 11, 11, 11, 9, 11, 11]
for i, w in enumerate(widths, 1):
    rp.column_dimensions[L(i)].width = max(w, rp.column_dimensions[L(i)].width or 0)
rp.column_dimensions["A"].width = 24
NAMES=set()
RV = f"Relevamiento!$A$2:$A${last}"
def rc(col): NAMES.add(("rv_"+col,f"Relevamiento!${col}$2:${col}${last}")); return "rv_"+col
def mc(col): NAMES.add(("mt_"+col,f"Mantenimiento!${col}$2:${col}${ml}")); return "mt_"+col
def pc(col): NAMES.add(("pe_"+col,f"Pendientes!${col}$2:${col}${ml}")); return "pe_"+col
per = '{rng},">="&$B$8,{rng},"<="&$B$9'
first = H0 + 1
lastr = H0 + NS
for k in range(NS):
    r = first + k
    s = k + 2
    rp.cell(row=r, column=1, value=f'=IF(Salas!A{s}="","",Salas!A{s})')
    rp.cell(row=r, column=2, value=f'=IF(Salas!B{s}="","",Salas!B{s})')
    base = f'{rc("C")},$A{r},{rc("D")},$B{r},{rc("A")},">="&$B$8,{rc("A")},"<="&$B$9'
    mbase = f'{mc("B")},$A{r},{mc("C")},$B{r},{mc("A")},">="&$B$8,{mc("A")},"<="&$B$9'
    g = f'IF($A{r}="",""'
    f = {
        3: f'={g},COUNTIFS({base}))',
        4: f'={g},IF(C{r}=0,"-",ROUND(AVERAGEIFS({rc("T")},{base}),1)))',
        5: f'={g},IF(C{r}=0,"-",_xlfn.MINIFS({rc("T")},{base})))',
        6: f'={g},IF(C{r}=0,"-",ROUND((SUMIFS({rc("F")},{base})-SUMIFS({rc("G")},{base}))/C{r},1)))',
        7: f'={g},COUNTIFS({base},{rc("M")},"No"))',
        8: f'={g},IF(C{r}=0,"-",G{r}/C{r}))',
        9: f'={g},COUNTIFS({base},{rc("N")},"Malo")+COUNTIFS({base},{rc("O")},"Malo")-COUNTIFS({base},{rc("N")},"Malo",{rc("O")},"Malo"))',
        10: f'={g},C{r}-COUNTIFS({base},{rc("P")},"Bueno"))',
        11: f'={g},C{r}-COUNTIFS({base},{rc("Q")},"Bueno"))',
        12: f'={g},COUNTIFS({base},{rc("K")},"Sí"))',
        13: f'={g},COUNTIFS({mbase},{mc("D")},"Reposición"))',
        14: f'={g},COUNTIFS({mbase},{mc("D")},"Reparación"))',
        15: f'={g},COUNTIFS({mbase},{mc("D")},"Mejora"))',
        16: f'={g},SUMIFS({mc("I")},{mbase}))',
        17: f'={g},COUNTIFS({pc("B")},$A{r},{pc("C")},$B{r},{pc("G")},"<>Resuelto",{pc("A")},"<>"))',
    }
    for c, v in f.items():
        cell = rp.cell(row=r, column=c, value=v)
        cell.alignment = Alignment(horizontal="center")
    rp.cell(row=r, column=8).number_format = "0%"
    rp.cell(row=r, column=16).number_format = '"$" #,##0'
    rp.row_dimensions[r].hidden = False
rp.conditional_formatting.add(f"D{first}:D{lastr}", ColorScaleRule(start_type="num", start_value=40, start_color="F8696B",
                              mid_type="num", mid_value=70, mid_color="FFEB84", end_type="num", end_value=100, end_color="63BE7B"))
# Totales
tr = lastr + 1
rp.cell(row=tr, column=1, value="TOTAL / PROMEDIO GENERAL").font = Font(bold=True)
pbase = f'{rc("A")},">="&$B$8,{rc("A")},"<="&$B$9,{rc("D")},"<>"'
tot = {
    3: f'=SUM(C{first}:C{lastr})',
    4: f'=IF(C{tr}=0,"-",ROUND(AVERAGEIFS({rc("T")},{pbase}),1))',
    5: f'=IF(C{tr}=0,"-",_xlfn.MINIFS({rc("T")},{pbase}))',
    7: f'=SUM(G{first}:G{lastr})',
    8: f'=IF(C{tr}=0,"-",G{tr}/C{tr})',
    9: f'=SUM(I{first}:I{lastr})', 10: f'=SUM(J{first}:J{lastr})', 11: f'=SUM(K{first}:K{lastr})',
    12: f'=SUM(L{first}:L{lastr})', 13: f'=SUM(M{first}:M{lastr})', 14: f'=SUM(N{first}:N{lastr})',
    15: f'=SUM(O{first}:O{lastr})', 16: f'=SUM(P{first}:P{lastr})', 17: f'=SUM(Q{first}:Q{lastr})',
}
for c, v in tot.items():
    cell = rp.cell(row=tr, column=c, value=v)
    cell.font = Font(bold=True); cell.alignment = Alignment(horizontal="center")
for c in range(1, 18):
    rp.cell(row=tr, column=c).fill = SUB; rp.cell(row=tr, column=c).border = BOX
rp.cell(row=tr, column=8).number_format = "0%"
rp.cell(row=tr, column=16).number_format = '"$" #,##0'
rp.freeze_panes = rp.cell(row=H0 + 1, column=3)

# Resumen mes a mes del año elegido
m0 = tr + 3
rp.cell(row=m0 - 1, column=1, value="Evolución mes a mes del año elegido (todas las salas)").font = Font(bold=True, size=12, color="1F4E78")
mcols = ["Mes", "Semestre", "Relevamientos", "Puntaje promedio", "Días sin internet", "Reposiciones", "Reparaciones", "Mejoras", "Gasto ($)"]
for i, c in enumerate(mcols, 1):
    cell = rp.cell(row=m0, column=i, value=c)
    cell.fill = HDR; cell.font = HFONT; cell.border = BOX
    cell.alignment = Alignment(wrap_text=True, horizontal="center", vertical="center")
rp.row_dimensions[m0].height = 32
meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Setiembre", "Octubre", "Noviembre", "Diciembre"]
for k, mname in enumerate(meses):
    r = m0 + 1 + k
    d0 = f'DATE($B$4,{k+1},1)'; d1 = f'EOMONTH(DATE($B$4,{k+1},1),0)'
    rb = f'{rc("A")},">="&{d0},{rc("A")},"<="&{d1},{rc("D")},"<>"'
    mb = f'{mc("A")},">="&{d0},{mc("A")},"<="&{d1}'
    vals = [mname, 1 if k < 6 else 2,
            f'=COUNTIFS({rb})',
            f'=IF(C{r}=0,"-",ROUND(AVERAGEIFS({rc("T")},{rb}),1))',
            f'=COUNTIFS({rb},{rc("M")},"No")',
            f'=COUNTIFS({mb},{mc("D")},"Reposición")',
            f'=COUNTIFS({mb},{mc("D")},"Reparación")',
            f'=COUNTIFS({mb},{mc("D")},"Mejora")',
            f'=SUMIFS({mc("I")},{mb})']
    for c, v in enumerate(vals, 1):
        cell = rp.cell(row=r, column=c, value=v); cell.border = BOX
        cell.alignment = Alignment(horizontal="center")
    rp.cell(row=r, column=9).number_format = '"$" #,##0'
# subtotales semestre y año
lm = m0 + 12
for j, (lab, a, b) in enumerate([("1.er semestre", m0 + 1, m0 + 6), ("2.º semestre", m0 + 7, m0 + 12), ("Año completo", m0 + 1, m0 + 12)]):
    r = lm + 1 + j
    rp.cell(row=r, column=1, value=lab)
    rp.cell(row=r, column=3, value=f'=SUM(C{a}:C{b})')
    num = "+".join(f'IF(ISNUMBER(D{x}),D{x}*C{x},0)' for x in range(a, b + 1))
    rp.cell(row=r, column=4, value=f'=IF(C{r}=0,"-",ROUND(({num})/C{r},1))')
    for c, col in ((5, "E"), (6, "F"), (7, "G"), (8, "H"), (9, "I")):
        rp.cell(row=r, column=c, value=f'=SUM({col}{a}:{col}{b})')
    for c in range(1, 10):
        cell = rp.cell(row=r, column=c); cell.font = Font(bold=True); cell.fill = SUB; cell.border = BOX
        cell.alignment = Alignment(horizontal="center")
    rp.cell(row=r, column=9).number_format = '"$" #,##0'

# Tareas sugeridas
t0 = lm + 6
rp.cell(row=t0, column=1, value="Tareas de mantenimiento sugeridas").font = Font(bold=True, size=12, color="1F4E78")
sug = [
    ("Diaria", "Relevar cada sala al inicio o cierre del turno y anotar equipos con problemas."),
    ("Semanal", "Limpieza superficial de teclados, ratones y pantallas; ordenar cableado y sillas."),
    ("Mensual", "Revisar cables de poder, zapatillas y cables de video; probar internet en todos los equipos."),
    ("Mensual", "Revisar la hoja Pendientes y cerrar lo resuelto; sacar el reporte del mes."),
    ("Semestral", "Limpieza interna de gabinetes (polvo), actualizar sistema y antivirus, inventario de periféricos."),
    ("Anual", "Inventario completo, plan de reposición y presupuesto del año siguiente según el gasto registrado."),
]
for k, (fr, t) in enumerate(sug, 1):
    rp.cell(row=t0 + k, column=1, value=fr).font = Font(bold=True)
    rp.cell(row=t0 + k, column=2, value=t)

# Ordenar hojas: Instrucciones, Relevamiento, Mantenimiento, Pendientes, Reportes, Salas
wb._sheets = [wb["Instrucciones"], wb["Relevamiento"], wb["Mantenimiento"], wb["Pendientes"], wb["Reportes"], wb["Salas"]]
wb.active = 1
for ws in wb.worksheets:
    ws.sheet_view.zoomScale = 100
from openpyxl.workbook.defined_name import DefinedName
for n,ref in sorted(NAMES):
    wb.defined_names[n]=DefinedName(n,attr_text=ref)
wb.save(OUT)
print("ok", OUT)
