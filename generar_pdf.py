# -*- coding: utf-8 -*-
"""
Genera el PDF profesional del banco de preguntas PRE-ESBAS:
  assets/pdf/Banco_Preguntas_Aspirantes_CGBVP.pdf

Contenido: portada, cómo usar el banco, plan de 4 semanas, mapa del banco,
100 preguntas, hoja de respuestas, clave rápida, solucionario comentado y cierre.
Uso:  python generar_pdf.py
"""
import json
from collections import Counter, OrderedDict
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, Flowable, Frame, KeepTogether, NextPageTemplate,
                                PageBreak, PageTemplate, Paragraph, Spacer, Table, TableStyle)

BASE = Path(__file__).resolve().parent
DATA = json.loads((BASE / 'datos' / 'preguntas.json').read_text(encoding='utf-8'))
OUT = BASE / 'assets' / 'pdf' / 'Banco_Preguntas_Aspirantes_CGBVP.pdf'
FONTS = BASE / 'assets' / 'fonts' / 'ttf'
COVER_ART = BASE / 'assets' / 'pdf' / '_portada_bombero.png'
BRAND_MARK = BASE / 'assets' / 'pdf' / '_marca.png'

# ----------------------------------------------------------------------------
# Paleta y tipografías
# ----------------------------------------------------------------------------
INK_H, INK2_H, MUTED_H, MUTED2_H = '#101820', '#1B2A3D', '#64707F', '#8D97A4'
EMBER_H, EMBER_DARK_H, GOLD_H, GOLD_DEEP_H = '#E5482D', '#C43A22', '#F6C453', '#D99A1C'
TEAL_H, BLUE_H, VIOLET_H, GREEN_H = '#0E9384', '#2F6FED', '#7A5AF8', '#128A5E'
LINE_H, LINE2_H, PAPER_H = '#E4DCCD', '#D2C8B5', '#F5F0E6'
INK, INK2 = HexColor(INK_H), HexColor(INK2_H)
MUTED, MUTED2 = HexColor(MUTED_H), HexColor(MUTED2_H)
EMBER, EMBER_DARK, GOLD, GOLD_DEEP = HexColor(EMBER_H), HexColor(EMBER_DARK_H), HexColor(GOLD_H), HexColor(GOLD_DEEP_H)
TEAL, BLUE, VIOLET, GREEN = HexColor(TEAL_H), HexColor(BLUE_H), HexColor(VIOLET_H), HexColor(GREEN_H)
LINE, LINE2 = HexColor(LINE_H), HexColor(LINE2_H)
GOLD_SOFT, TEAL_SOFT, RED_SOFT, GREEN_SOFT, PAPER = HexColor('#FEF4DC'), HexColor('#E2F5F1'), HexColor('#FDE8E3'), HexColor('#E3F5ED'), HexColor(PAPER_H)

TINTS = {'m1': '#FDEDE7', 'm2': '#FEF4DC', 'm3': '#E8F0FE', 'm4': '#E2F5F1', 'm5': '#EEEAFE', 'm6': '#FCE8F0'}
LETTERS = ['A', 'B', 'C', 'D']
LEVEL_ORDER = ['Básico', 'Intermedio', 'Avanzado']

for name, fn in [('Manrope', 'Manrope-Regular.ttf'), ('Manrope-Medium', 'Manrope-Medium.ttf'),
                 ('Manrope-SemiBold', 'Manrope-SemiBold.ttf'), ('Manrope-Bold', 'Manrope-Bold.ttf'),
                 ('Manrope-ExtraBold', 'Manrope-ExtraBold.ttf'), ('Barlow-SemiBold', 'BarlowCondensed-SemiBold.ttf'),
                 ('Barlow-Bold', 'BarlowCondensed-Bold.ttf'), ('Barlow-ExtraBold', 'BarlowCondensed-ExtraBold.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(FONTS / fn)))
pdfmetrics.registerFontFamily('Manrope', normal='Manrope', bold='Manrope-Bold', italic='Manrope', boldItalic='Manrope-Bold')
pdfmetrics.registerFontFamily('Barlow', normal='Barlow-SemiBold', bold='Barlow-Bold', italic='Barlow-SemiBold', boldItalic='Barlow-Bold')

W, H = A4
ML, MR, MT, MB = 46, 46, 64, 60
CW = W - ML - MR

# ----------------------------------------------------------------------------
# Datos
# ----------------------------------------------------------------------------
META = DATA['meta']
MODULES = DATA['modules']
QS = DATA['questions']
MODBY = {m['id']: m for m in MODULES}
BYMOD = OrderedDict((m['id'], [q for q in QS if q['module'] == m['id']]) for m in MODULES)
QNUM, NUMBY = {}, {}
n = 0
for m in MODULES:
    for q in BYMOD[m['id']]:
        n += 1
        QNUM[q['id']] = n
        NUMBY[n] = q
TOTAL = n
LEVEL_COUNT = Counter(q['level'] for q in QS)
ANS_COUNT = Counter(q['answer'] for q in QS)
assert TOTAL == 100 and len(QS) == 100, TOTAL


def hexof(color):
    return color


# ----------------------------------------------------------------------------
# Estilos de párrafo
# ----------------------------------------------------------------------------
def PS(name, **kw):
    base = dict(fontName='Manrope', fontSize=9.4, leading=14, textColor=HexColor('#2B3847'))
    base.update(kw)
    return ParagraphStyle(name, **base)


S = {
    'eyebrow': PS('eyebrow', fontName='Manrope-ExtraBold', fontSize=8.2, leading=10, textColor=EMBER_DARK, spaceAfter=5),
    'h1': PS('h1', fontName='Barlow-ExtraBold', fontSize=33, leading=32, textColor=INK, spaceAfter=8),
    'h2': PS('h2', fontName='Barlow-Bold', fontSize=19, leading=20, textColor=INK, spaceBefore=12, spaceAfter=7),
    'intro': PS('intro', fontName='Manrope-Medium', fontSize=10.0, leading=15.4, textColor=HexColor('#3B4858'), spaceAfter=10),
    'body': PS('body', fontSize=9.5, leading=14.2, textColor=HexColor('#2B3847'), spaceAfter=6),
    'small': PS('small', fontSize=8.2, leading=12, textColor=MUTED),
    'bullet': PS('bullet', fontSize=9.4, leading=13.8, textColor=HexColor('#2B3847'), leftIndent=12, bulletIndent=2, spaceAfter=4),
    'th': PS('th', fontName='Barlow-Bold', fontSize=10.5, leading=12, textColor=colors.white),
    'td': PS('td', fontName='Manrope-SemiBold', fontSize=8.6, leading=11.8, textColor=HexColor('#2B3847')),
    'tdb': PS('tdb', fontName='Manrope-ExtraBold', fontSize=8.8, leading=11.8, textColor=INK),
    'tdm': PS('tdm', fontName='Manrope-Bold', fontSize=8.8, leading=11.8, textColor=HexColor('#1E4FBF')),
    'tdc': PS('tdc', fontName='Manrope-Bold', fontSize=9, leading=11.8, textColor=INK, alignment=1),
    'qtext': PS('qtext', fontName='Manrope-Bold', fontSize=10.2, leading=14.6, textColor=INK),
    'meta': PS('meta', fontName='Manrope-SemiBold', fontSize=7.2, leading=9, textColor=MUTED),
    'opt': PS('opt', fontName='Manrope-Medium', fontSize=9.3, leading=13, textColor=HexColor('#2B3847')),
    'sheet_n': PS('sheet_n', fontName='Manrope-SemiBold', fontSize=8.4, leading=10, textColor=MUTED, alignment=1),
    'key_n': PS('key_n', fontName='Manrope-SemiBold', fontSize=8.6, leading=10, textColor=MUTED, alignment=1),
}

# ----------------------------------------------------------------------------
# Lienzo numerado (pie de página "Página X de Y")
# ----------------------------------------------------------------------------
class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        canvas.Canvas.__init__(self, *args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self._draw_footer(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def _draw_footer(self, page_count):
        if self._pageNumber <= 1:
            return
        self.saveState()
        self.setStrokeColor(LINE)
        self.setLineWidth(0.7)
        self.line(ML, 44, W - MR, 44)
        self.setFont('Manrope-Medium', 7.4)
        self.setFillColor(MUTED)
        self.drawString(ML, 31, 'Guía de Preparación para Aspirantes a Bombero · R.D. N.° 006-2025 CGBVP/DIGEFA')
        self.setFont('Manrope-Bold', 7.6)
        self.setFillColor(INK)
        self.drawRightString(W - MR, 31, 'Página %d de %d' % (self._pageNumber, page_count))
        self.restoreState()


def draw_spaced(c, x, y, text, font, size, color, space=0.0, align='left'):
    """Dibuja texto con espaciado entre letras (el lienzo de ReportLab no expone setCharSpace)."""
    w = sum(pdfmetrics.stringWidth(ch, font, size) + space for ch in text) - space
    if align == 'right':
        x -= w
    elif align == 'center':
        x -= w / 2.0
    # El espaciado entre letras (Tc) forma parte del estado gráfico y sobrevive al ET:
    # se aísla con saveState/restoreState para que no contamine los párrafos siguientes.
    c.saveState()
    t = c.beginText()
    t.setTextOrigin(x, y)
    t.setFont(font, size)
    t.setFillColor(color)
    t.setCharSpace(space)
    t.textOut(text)
    c.drawText(t)
    c.restoreState()
    return w

def on_main(canv, doc):
    """Cabecera de las páginas interiores."""
    canv.saveState()
    canv.setFillColor(INK)
    canv.rect(0, H - 8, W, 8, stroke=0, fill=1)
    canv.setFillColor(EMBER)
    canv.rect(0, H - 8, 128, 8, stroke=0, fill=1)
    wbrand = draw_spaced(canv, ML, H - 33, 'PRE-ESBAS', 'Barlow-Bold', 9, INK, 0.7)
    draw_spaced(canv, ML + wbrand + 16, H - 33, '·  BANCO DE PREGUNTAS PARA ASPIRANTES A BOMBERO', 'Barlow-SemiBold', 9, MUTED, 0.5)
    canv.setFont('Barlow-Bold', 9)
    canv.setFillColor(EMBER)
    canv.drawRightString(W - MR, H - 33, 'EDICIÓN 2026')
    canv.setStrokeColor(LINE)
    canv.setLineWidth(0.7)
    canv.line(ML, H - 41, W - MR, H - 41)
    canv.restoreState()


def draw_cover(canv, doc):
    """Portada completa dibujada sobre el lienzo."""
    canv.saveState()
    p = canv.beginPath()
    p.rect(0, 0, W, H)
    canv.clipPath(p, stroke=0, fill=0)
    canv.linearGradient(0, H, W, 0, [HexColor('#0B131D'), HexColor('#132235'), HexColor('#1B2C41')], [0, 0.55, 1], extend=True)
    canv.restoreState()

    # Resplandores
    canv.saveState()
    canv.setFillColor(GOLD)
    for rr, aa in ((138, 0.055), (184, 0.04), (232, 0.028)):
        canv.setFillAlpha(aa)
        canv.circle(478, 520, rr, stroke=0, fill=1)
    canv.setFillColor(EMBER)
    canv.setFillAlpha(0.14)
    canv.circle(70, 40, 190, stroke=0, fill=1)
    canv.restoreState()

    # Trama de puntos
    canv.saveState()
    canv.setFillColor(colors.white)
    canv.setFillAlpha(0.10)
    for gx in range(300, 590, 22):
        for gy in range(300, 760, 22):
            canv.circle(gx, gy, 0.9, stroke=0, fill=1)
    canv.restoreState()

    # Marca
    if BRAND_MARK.exists():
        canv.drawImage(str(BRAND_MARK), ML, H - 104, 46, 46, mask='auto')
    tx = ML + 56
    canv.setFillColor(colors.white)
    canv.setFont('Barlow-ExtraBold', 25)
    canv.drawString(tx, H - 83, 'PRE-ESBAS')
    draw_spaced(canv, tx + 1, H - 96, 'ACADEMIA DEL ASPIRANTE', 'Manrope-Bold', 6.8, GOLD, 1.7)

    # Insignia de edición
    by = H - 150
    canv.setFillColor(GOLD)
    canv.setFillAlpha(0.12)
    canv.setStrokeColor(GOLD)
    canv.setStrokeAlpha(0.55)
    canv.roundRect(ML, by, 238, 25, 12.5, stroke=1, fill=1)
    canv.setFillAlpha(1)
    canv.setStrokeAlpha(1)
    canv.setFillColor(GOLD)
    canv.circle(ML + 15, by + 12.5, 3.2, stroke=0, fill=1)
    draw_spaced(canv, ML + 26, by + 9.2, 'EDICIÓN PRE-ESBAS 2026', 'Manrope-ExtraBold', 8, HexColor('#F9D98B'), 1.1)

    # Titular
    lines = [('BANCO DE', colors.white), ('PREGUNTAS', GOLD), ('PARA ASPIRANTES', colors.white), ('A BOMBERO', colors.white)]
    y = H - 232
    for text, col in lines:
        size = 54
        while pdfmetrics.stringWidth(text, 'Barlow-ExtraBold', size) > 316 and size > 30:
            size -= 1
        canv.setFont('Barlow-ExtraBold', size)
        canv.setFillColor(col)
        canv.drawString(ML, y, text)
        y -= 47

    # Subtítulo
    sub = ('Guía de Preparación para Aspirantes a Bombero · <b>R.D. N.° 006-2025 CGBVP/DIGEFA</b>. '
           'Cien preguntas con solucionario comentado y referencia a la página exacta de la guía.')
    p_sub = Paragraph(sub, ParagraphStyle('cover_sub', fontName='Manrope-Medium', fontSize=9.8, leading=15.0, textColor=HexColor('#C6D1DF')))
    sw, sh = p_sub.wrap(236, 400)
    p_sub.drawOn(canv, ML, H - 388 - sh)

    # Ilustración enmarcada
    if COVER_ART.exists():
        ax, ay, aw, ah = 312, 186, 238, 256
        canv.saveState()
        pth = canv.beginPath()
        pth.roundRect(ax, ay, aw, ah, 22)
        canv.clipPath(pth, stroke=0, fill=0)
        canv.drawImage(str(COVER_ART), ax, ay, aw, ah, mask='auto', preserveAspectRatio=False)
        canv.restoreState()
        canv.saveState()
        canv.setStrokeColor(GOLD)
        canv.setStrokeAlpha(0.5)
        canv.setLineWidth(1.2)
        canv.roundRect(ax, ay, aw, ah, 22, stroke=1, fill=0)
        canv.restoreState()

    # Estadísticas
    stats = [('100', 'PREGUNTAS'), ('6', 'MÓDULOS'), ('3', 'NIVELES')]
    sx = ML
    for val, lab in stats:
        canv.setFillColor(colors.white)
        canv.setFont('Barlow-ExtraBold', 31)
        canv.drawString(sx, 148, val)
        draw_spaced(canv, sx + 1, 136, lab, 'Manrope-Bold', 6.8, HexColor('#8FA0B4'), 1.0)
        sx += 82

    # Línea de contenido
    canv.setStrokeColor(colors.white)
    canv.setStrokeAlpha(0.14)
    canv.setLineWidth(0.8)
    canv.line(ML, 118, W - MR, 118)
    canv.setStrokeAlpha(1)
    draw_spaced(canv, ML, 98, 'INCLUYE: HOJA DE RESPUESTAS · CLAVE RÁPIDA · SOLUCIONARIO COMENTADO', 'Manrope-ExtraBold', 7.2, GOLD, 1.0)

    # Banda inferior
    canv.setFillColor(HexColor('#080E15'))
    canv.rect(0, 0, W, 64, stroke=0, fill=1)
    canv.setFillColor(HexColor('#93A2B5'))
    canv.setFont('Manrope-Bold', 8)
    canv.drawString(ML, 27, 'PRE-ESBAS · Academia del Aspirante')
    canv.setFillColor(GOLD)
    canv.drawRightString(W - MR, 27, 'CGBVP · DIGEFA · Preparación PRE-ESBAS')


# ----------------------------------------------------------------------------
# Flowables personalizados
# ----------------------------------------------------------------------------
OUTLINE = []  # (nivel, título, página) → luego se escribe el índice del PDF con PyMuPDF


class Bookmark(Flowable):
    def __init__(self, key, title, level=0):
        Flowable.__init__(self)
        self.key, self.title, self.level = key, title, level

    def wrap(self, aw, ah):
        return 0, 0.1

    def draw(self):
        # El lienzo numerado difiere el showPage(), así que el índice nativo de ReportLab
        # pierde la página destino; se registra aquí y se reconstruye al final.
        OUTLINE.append((self.level, self.title, int(self.canv.getPageNumber())))


class StatTiles(Flowable):
    def __init__(self, items, gap=10):
        Flowable.__init__(self)
        self.items, self.gap = items, gap
        self.p_vals = [Paragraph(v, PS('sv', fontName='Barlow-ExtraBold', fontSize=27, leading=27, textColor=INK)) for v, _ in items]
        self.p_labs = [Paragraph(escape(l.upper()), PS('sl', fontName='Manrope-ExtraBold', fontSize=6.9, leading=8.4, textColor=MUTED)) for _, l in items]

    def wrap(self, aw, ah):
        self.width = aw
        k = len(self.items)
        self.tw = (aw - self.gap * (k - 1)) / k
        self._hv = [p.wrap(self.tw - 24, ah)[1] for p in self.p_vals]
        self._hl = [p.wrap(self.tw - 24, ah)[1] for p in self.p_labs]
        self.height = 11 + max(self._hv) + 2 + max(self._hl) + 11
        return aw, self.height

    def draw(self):
        c = self.canv
        hv = max(self._hv)
        for i in range(len(self.items)):
            x = i * (self.tw + self.gap)
            c.setFillColor(HexColor('#F8F4EC'))
            c.setStrokeColor(HexColor('#EDE5D8'))
            c.roundRect(x, 0, self.tw, self.height, 10, stroke=1, fill=1)
            self.p_vals[i].drawOn(c, x + 12, self.height - 11 - hv + (hv - self._hv[i]))
            self.p_labs[i].drawOn(c, x + 12, 11)


class Callout(Flowable):
    PAL = {
        'tip': ('#E2F5F1', TEAL_H, '#0A6E64', '#354352'),
        'key': ('#FEF4DC', GOLD_DEEP_H, '#8A6200', '#4A3D1E'),
        'warn': ('#FDE8E3', EMBER_H, EMBER_DARK_H, '#5B2A20'),
        'blue': ('#E8F0FE', BLUE_H, '#1E4FBF', '#2A3A55'),
    }

    def __init__(self, title, body, kind='tip'):
        Flowable.__init__(self)
        bg, bar, tc, bc = self.PAL.get(kind, self.PAL['tip'])
        self.bg, self.bar = HexColor(bg), HexColor(bar)
        self.p_t = Paragraph(escape(title.upper()), PS('ct', fontName='Barlow-Bold', fontSize=13.5, leading=15, textColor=HexColor(tc)))
        self.p_b = Paragraph(body, PS('cb', fontName='Manrope-Medium', fontSize=9.0, leading=13.5, textColor=HexColor(bc)))

    def wrap(self, aw, ah):
        self.width = aw
        self._x = 17
        inner = aw - self._x - 14
        _, self._ht = self.p_t.wrap(inner, ah)
        _, self._hb = self.p_b.wrap(inner, ah)
        self.height = 11 + self._ht + 2 + self._hb + 11
        return aw, self.height

    def draw(self):
        c = self.canv
        c.setFillColor(self.bg)
        c.roundRect(0, 0, self.width, self.height, 10, stroke=0, fill=1)
        c.setFillColor(self.bar)
        c.roundRect(0, 0, 5, self.height, 2.5, stroke=0, fill=1)
        y = self.height - 11
        self.p_t.drawOn(c, self._x, y - self._ht)
        y -= self._ht + 2
        self.p_b.drawOn(c, self._x, y - self._hb)


class StepRow(Flowable):
    def __init__(self, num, title, text, color=EMBER):
        Flowable.__init__(self)
        self.num, self.color = num, color
        self.p_t = Paragraph(escape(title), PS('st', fontName='Manrope-ExtraBold', fontSize=9.6, leading=12.2, textColor=INK))
        self.p_x = Paragraph(text, PS('sx', fontName='Manrope', fontSize=9.0, leading=13.3, textColor=HexColor('#3B4858')))

    def wrap(self, aw, ah):
        self.width = aw
        self._x = 34
        inner = aw - self._x
        _, self._ht = self.p_t.wrap(inner, ah)
        _, self._hx = self.p_x.wrap(inner, ah)
        self.height = 8 + self._ht + 1 + self._hx + 9
        return aw, self.height

    def draw(self):
        c = self.canv
        cy = self.height - 8 - 8.5
        c.setFillColor(self.color)
        c.circle(11.5, cy, 10.5, stroke=0, fill=1)
        c.setFillColor(colors.white)
        c.setFont('Barlow-ExtraBold', 13)
        c.drawCentredString(11.5, cy - 4.6, str(self.num))
        y = self.height - 8
        self.p_t.drawOn(c, self._x, y - self._ht)
        y -= self._ht + 1
        self.p_x.drawOn(c, self._x, y - self._hx)


class ModuleBanner(Flowable):
    def __init__(self, mod, count, kicker='MÓDULO', bm_key=None, bm_title=None, height=88):
        Flowable.__init__(self)
        self.mod = mod
        self.color = HexColor(mod['color'])
        self.tint = HexColor(TINTS.get(mod['id'], '#F8F4EC'))
        self.count = count
        self.kicker = kicker
        self.bm_key, self.bm_title = bm_key, bm_title
        self.H = height

    def wrap(self, aw, ah):
        self.width = aw
        return aw, self.H

    def draw(self):
        c = self.canv
        Wd, Hd = self.width, self.H
        if self.bm_key:
            OUTLINE.append((0, self.bm_title, int(c.getPageNumber())))
        c.setFillColor(self.tint)
        c.roundRect(0, 0, Wd, Hd, 14, stroke=0, fill=1)
        c.setFillColor(self.color)
        c.roundRect(0, 0, 7, Hd, 3.5, stroke=0, fill=1)
        c.setFont('Barlow-ExtraBold', 44)
        c.setFillColor(self.color)
        c.drawString(20, Hd - 56, self.mod['num'])
        title = self.mod['title'].upper()
        avail = Wd - 86 - 14
        size = 21
        while pdfmetrics.stringWidth(title, 'Barlow-ExtraBold', size) > avail and size > 13:
            size -= 0.5
        c.setFont('Barlow-ExtraBold', size)
        c.setFillColor(INK)
        c.drawString(86, Hd - 34, title)
        kick = '%s %s  ·  %d PREGUNTAS  ·  %s DE LA GUÍA' % (self.kicker, self.mod['num'], self.count, self.mod['pages'].upper())
        draw_spaced(c, 86, 15, kick, 'Manrope-ExtraBold', 7.2, self.color, 0.9)
        label = '%d preguntas' % self.count
        pw = pdfmetrics.stringWidth(label, 'Barlow-Bold', 10.5) + 24
        px, py = Wd - 14 - pw, 10
        c.setFillColor(self.color)
        c.roundRect(px, py, pw, 21, 10.5, stroke=0, fill=1)
        c.setFillColor(colors.white)
        c.setFont('Barlow-Bold', 10.5)
        c.drawCentredString(px + pw / 2, py + 6.2, label)


class QuestionCard(Flowable):
    def __init__(self, num, q, color, tint):
        Flowable.__init__(self)
        self.num, self.q = num, q
        self.color, self.tint = HexColor(color), HexColor(tint)
        self.pad, self.badge = 11, 28
        self.p_meta = Paragraph(
            '<font name="Manrope-ExtraBold" size="7" color="%s">%s</font>'
            '<font name="Manrope-SemiBold" size="7" color="%s">   ·   %s   ·   %s</font>' % (
                color, escape(q['topic']).upper(), MUTED2_H, escape(q['level']).upper(), escape(q['page'])),
            S['meta'])
        self.p_q = Paragraph(escape(q['q']), S['qtext'])
        self.p_opts = [Paragraph(escape(o), S['opt']) for o in q['options']]

    def wrap(self, aw, ah):
        self.width = aw
        self.x0 = self.pad + self.badge + 10
        self.cw = aw - self.x0 - self.pad
        _, self.h_meta = self.p_meta.wrap(self.cw, ah)
        _, self.h_q = self.p_q.wrap(self.cw, ah)
        self.opt_w = self.cw - 22
        self.h_opts = []
        total = 0
        for p in self.p_opts:
            _, h = p.wrap(self.opt_w, ah)
            self.h_opts.append(h)
            total += h + 5
        self.height = self.pad + self.h_meta + 3 + self.h_q + 9 + total + self.pad - 5
        return aw, self.height

    def draw(self):
        c = self.canv
        Wd, Hd = self.width, self.height
        c.setFillColor(colors.white)
        c.setStrokeColor(LINE)
        c.setLineWidth(0.8)
        c.roundRect(0, 0, Wd, Hd, 10, stroke=1, fill=1)
        # Número
        bx, by = self.pad, Hd - self.pad - self.badge
        c.setFillColor(self.tint)
        c.roundRect(bx, by, self.badge, self.badge, 8, stroke=0, fill=1)
        c.setFillColor(self.color)
        c.setFont('Barlow-ExtraBold', 15)
        c.drawCentredString(bx + self.badge / 2, by + 8, str(self.num))
        # Contenido
        x0 = self.x0
        y = Hd - self.pad
        self.p_meta.drawOn(c, x0, y - self.h_meta)
        y -= self.h_meta + 3
        self.p_q.drawOn(c, x0, y - self.h_q)
        y -= self.h_q + 9
        for i, p in enumerate(self.p_opts):
            h = self.h_opts[i]
            c.setFillColor(self.tint)
            c.roundRect(x0, y - 15.5, 15.5, 15.5, 4.5, stroke=0, fill=1)
            c.setFillColor(self.color)
            c.setFont('Barlow-ExtraBold', 11)
            c.drawCentredString(x0 + 7.75, y - 15.5 + 4.4, LETTERS[i])
            p.drawOn(c, x0 + 22, y - h)
            y -= h + 5


class SolutionCard(Flowable):
    def __init__(self, num, q, color, tint):
        Flowable.__init__(self)
        self.num, self.q = num, q
        self.color, self.tint = HexColor(color), HexColor(tint)
        self.pad = 11
        self.p_meta = Paragraph(
            '<font name="Manrope-ExtraBold" size="7" color="%s">%s</font>'
            '<font name="Manrope-SemiBold" size="7" color="%s">   ·   %s   ·   %s</font>' % (
                color, escape(q['topic']).upper(), MUTED2_H, escape(q['level']).upper(), escape(q['page'])),
            S['meta'])
        self.p_ans = Paragraph(
            '<font name="Manrope-ExtraBold" size="8.2" color="%s">RESPUESTA CORRECTA  ·  %s.</font>'
            '&nbsp;&nbsp;<font name="Manrope-Bold" size="9.2" color="#0B5E40">%s</font>' % (
                GREEN_H, LETTERS[q['answer']], escape(q['options'][q['answer']])),
            PS('sa', fontName='Manrope', fontSize=9.2, leading=12.8))
        self.p_q = Paragraph(escape(q['q']), PS('sq', fontName='Manrope-Bold', fontSize=8.8, leading=12.4, textColor=INK2))
        self.p_exp = Paragraph(escape(q['explanation']), PS('se', fontName='Manrope', fontSize=9.0, leading=13.3, textColor=HexColor('#2B3847')))
        self.src = 'Fuente: %s de la guía oficial.' % q['page']

    def wrap(self, aw, ah):
        self.width = aw
        self.x0 = self.pad + 22 + 10
        self.cw = aw - self.x0 - self.pad
        _, self.h_meta = self.p_meta.wrap(self.cw, ah)
        _, self.h_ans = self.p_ans.wrap(self.cw - 10, ah)
        _, self.h_q = self.p_q.wrap(self.cw, ah)
        _, self.h_exp = self.p_exp.wrap(self.cw, ah)
        self.height = self.pad + self.h_meta + 5 + (self.h_ans + 7) + 6 + self.h_q + 4 + self.h_exp + 6 + 9 + self.pad
        return aw, self.height

    def draw(self):
        c = self.canv
        Wd, Hd = self.width, self.height
        c.setFillColor(colors.white)
        c.setStrokeColor(LINE)
        c.setLineWidth(0.8)
        c.roundRect(0, 0, Wd, Hd, 10, stroke=1, fill=1)
        c.setFillColor(self.color)
        c.roundRect(0, 0, 4.5, Hd, 2.2, stroke=0, fill=1)
        # Número
        bx, by = self.pad, Hd - self.pad - 22
        c.setFillColor(self.tint)
        c.roundRect(bx, by, 22, 22, 7, stroke=0, fill=1)
        c.setFillColor(self.color)
        c.setFont('Barlow-ExtraBold', 12.5)
        c.drawCentredString(bx + 11, by + 6.4, str(self.num))
        x0 = self.x0
        y = Hd - self.pad
        self.p_meta.drawOn(c, x0, y - self.h_meta)
        y -= self.h_meta + 5
        c.setFillColor(GREEN_SOFT)
        c.roundRect(x0 - 5, y - (self.h_ans + 7), self.cw + 10, self.h_ans + 7, 5, stroke=0, fill=1)
        self.p_ans.drawOn(c, x0, y - 3.5 - self.h_ans)
        y -= self.h_ans + 7 + 6
        self.p_q.drawOn(c, x0, y - self.h_q)
        y -= self.h_q + 4
        self.p_exp.drawOn(c, x0, y - self.h_exp)
        y -= self.h_exp + 6
        c.setFillColor(MUTED2)
        c.setFont('Manrope-SemiBold', 7.2)
        c.drawString(x0, y - 7, self.src)


# ----------------------------------------------------------------------------
# Tablas
# ----------------------------------------------------------------------------
def header_row(labels):
    return [Paragraph(escape(l), S['th']) for l in labels]


def build_index_table():
    data = [header_row(['Módulo', 'Páginas', 'Preguntas', 'Niveles B / I / A', 'Temas evaluados'])]
    for m in MODULES:
        qs = BYMOD[m['id']]
        lv = Counter(q['level'] for q in qs)
        topics = Counter(q['topic'] for q in qs)
        top = [t for t, _ in topics.most_common(3)]
        tstr = ', '.join(top) + ('…' if len(topics) > 3 else '')
        mod_cell = Paragraph(
            '<font name="Barlow-ExtraBold" size="15" color="%s">%s</font>&nbsp;&nbsp;'
            '<font name="Barlow-Bold" size="11" color="%s">%s</font>' % (m['color'], m['num'], INK_H, escape(m['short'].upper())),
            PS('mi', fontName='Manrope', fontSize=9, leading=12))
        data.append([mod_cell, Paragraph(escape(m['pages']), S['td']),
                     Paragraph('<b>%d</b>' % len(qs), S['tdb']),
                     Paragraph('%d / %d / %d' % (lv.get('Básico', 0), lv.get('Intermedio', 0), lv.get('Avanzado', 0)), S['td']),
                     Paragraph(escape(tstr), S['td'])])
    data.append([Paragraph('<b>Total</b>', S['tdb']), Paragraph('pp. 6–152', S['td']),
                 Paragraph('<b>%d</b>' % TOTAL, S['tdb']),
                 Paragraph('%d / %d / %d' % (LEVEL_COUNT.get('Básico', 0), LEVEL_COUNT.get('Intermedio', 0), LEVEL_COUNT.get('Avanzado', 0)), S['td']),
                 Paragraph('Cien preguntas con solucionario comentado', S['td'])])
    widths = [152, 60, 54, 74, CW - 152 - 60 - 54 - 74]
    t = Table(data, colWidths=widths, repeatRows=1)
    style = [
        ('BACKGROUND', (0, 0), (-1, 0), INK),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 7), ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ('LINEBELOW', (0, 0), (-1, -2), 0.5, LINE),
        ('BACKGROUND', (0, -1), (-1, -1), HexColor('#F8F4EC')),
        ('BOX', (0, 0), (-1, -1), 0.7, LINE),
    ]
    for i, m in enumerate(MODULES, start=1):
        style.append(('LINEBEFORE', (0, i), (0, i), 4, HexColor(m['color'])))
        if i % 2 == 0:
            style.append(('BACKGROUND', (0, i), (-1, i), HexColor('#FCFAF6')))
    t.setStyle(TableStyle(style))
    return t


def build_plan_table():
    rows = [
        ('1', 'Módulos 01 y 02', 'Historia y estructura del CGBVP · Mangueras, pitones y accesorios. Resuelve las preguntas 1 a 40.', 'Quiz de los módulos 01 y 02 (8 preguntas cada uno).'),
        ('2', 'Módulos 03 y 04', 'EPRA / SCBA · Ventilación positiva y extracción. Practica con el manómetro y el simulador de humo de la academia.', 'Quiz de los módulos 03 y 04 + repaso de errores.'),
        ('3', 'Módulos 05 y 06', 'Cuerdas, nudos e izamientos · Signos vitales y primeros auxilios. Repasa la tabla de resistencia de nudos.', 'Quiz de los módulos 05 y 06 + repaso de errores.'),
        ('4', 'Repaso y simulacro', 'Vuelve a tus preguntas falladas, repite los quizzes con menor nota y rinde dos simulacros completos.', 'Dos simulacros de 40 preguntas (objetivo: 70% o más).'),
    ]
    data = [header_row(['Semana', 'Foco', 'Qué estudiar y practicar', 'Evaluación'])]
    for r in rows:
        data.append([Paragraph('<b>%s</b>' % r[0], PS('wk', fontName='Barlow-ExtraBold', fontSize=16, leading=16, textColor=EMBER, alignment=1)),
                     Paragraph('<b>%s</b>' % escape(r[1]), S['tdb']), Paragraph(r[2], S['td']), Paragraph(r[3], S['td'])])
    widths = [46, 108, CW - 46 - 108 - 148, 148]
    t = Table(data, colWidths=widths, repeatRows=1)
    style = [
        ('BACKGROUND', (0, 0), (-1, 0), INK), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 7), ('BOTTOMPADDING', (0, 0), (-1, -1), 7),
        ('LEFTPADDING', (0, 0), (-1, -1), 7), ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ('LINEBELOW', (0, 1), (-1, -1), 0.5, LINE), ('BOX', (0, 0), (-1, -1), 0.7, LINE),
        ('BACKGROUND', (0, 2), (-1, 2), HexColor('#FCFAF6')), ('BACKGROUND', (0, 4), (-1, 4), HexColor('#FCFAF6')),
    ]
    t.setStyle(TableStyle(style))
    return t


def build_score_table():
    rows = [
        ('90 – 100%', 'Dominio excelente. Revisa solo los errores y mantén el ritmo con repasos cortos.'),
        ('70 – 89%', 'Aprobado. Refuerza los módulos con menor porcentaje antes del siguiente simulacro.'),
        ('50 – 69%', 'En proceso. Vuelve a las lecciones de los módulos más débiles y estudia cada error en el solucionario.'),
        ('0 – 49%', 'Refuerza las bases: estudia los módulos otra vez y resuelve el banco por partes, sin cronómetro.'),
    ]
    data = [header_row(['Tu puntaje', 'Qué significa y qué hacer'])]
    for a, b in rows:
        data.append([Paragraph('<b>%s</b>' % escape(a), S['tdb']), Paragraph(b, S['td'])])
    t = Table(data, colWidths=[86, CW - 86])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), INK), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 7), ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ('LINEBELOW', (0, 1), (-1, -1), 0.5, LINE), ('BOX', (0, 0), (-1, -1), 0.7, LINE),
        ('TEXTCOLOR', (0, 1), (0, -1), EMBER_DARK),
    ]))
    return t


def build_level_table():
    desc = {
        'Básico': 'Recuerdo directo de datos, nombres, fechas y definiciones.',
        'Intermedio': 'Relaciona conceptos, compara equipos o interpreta procedimientos.',
        'Avanzado': 'Aplica el conocimiento a una situación o recuerda un dato preciso.',
    }
    data = [header_row(['Nivel', 'Qué exige', 'Preguntas', '% del banco'])]
    for lv in LEVEL_ORDER:
        c = LEVEL_COUNT.get(lv, 0)
        data.append([Paragraph('<b>%s</b>' % escape(lv), S['tdb']), Paragraph(desc[lv], S['td']),
                     Paragraph('<b>%d</b>' % c, S['tdc']), Paragraph('%d%%' % round(c / TOTAL * 100), S['tdc'])])
    t = Table(data, colWidths=[92, CW - 92 - 80 - 80, 80, 80])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), INK), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 7), ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ('LINEBELOW', (0, 1), (-1, -1), 0.5, LINE), ('BOX', (0, 0), (-1, -1), 0.7, LINE),
        ('BACKGROUND', (0, 2), (-1, 2), HexColor('#FCFAF6')),
    ]))
    return t


def build_answer_sheet():
    gapw = 18
    n_w, box_w = 28, 82
    ncols = 4 * 2 + 3
    widths = []
    for b in range(4):
        widths += [n_w, box_w]
        if b < 3:
            widths.append(gapw)
    data = []
    head = []
    for b in range(4):
        head += [Paragraph('%d – %d' % (b * 25 + 1, b * 25 + 25), PS('ash', fontName='Barlow-Bold', fontSize=11, leading=12, textColor=colors.white, alignment=1)), '']
        if b < 3:
            head.append('')
    data.append(head)
    for r in range(25):
        row = []
        for b in range(4):
            row += [Paragraph(str(b * 25 + r + 1), S['sheet_n']), '']
            if b < 3:
                row.append('')
        data.append(row)
    t = Table(data, colWidths=widths, rowHeights=[22] + [15.4] * 25)
    style = [
        ('BACKGROUND', (0, 0), (-1, 0), INK),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
        ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]
    for b in range(4):
        c0 = b * 3
        style.append(('SPAN', (c0, 0), (c0 + 1, 0)))
        for r in range(1, 26):
            style.append(('BACKGROUND', (c0 + 1, r), (c0 + 1, r), HexColor('#FBF8F2')))
            style.append(('BOX', (c0 + 1, r), (c0 + 1, r), 0.55, LINE2))
    t.setStyle(TableStyle(style))
    return t


def build_key_table():
    gapw = 22
    n_w, r_w = 28, 68
    widths = []
    for b in range(4):
        widths += [n_w, r_w]
        if b < 3:
            widths.append(gapw)
    data = []
    head = []
    for b in range(4):
        head += [Paragraph('%d – %d' % (b * 25 + 1, b * 25 + 25), PS('kh', fontName='Barlow-Bold', fontSize=11, leading=12, textColor=colors.white, alignment=1)), '']
        if b < 3:
            head.append('')
    data.append(head)
    for r in range(25):
        row = []
        for b in range(4):
            num = b * 25 + r + 1
            q = NUMBY[num]
            col = MODBY[q['module']]['color']
            row += [Paragraph(str(num), S['key_n']),
                    Paragraph('<font name="Barlow-ExtraBold" size="13" color="%s">%s</font>' % (col, LETTERS[q['answer']]),
                              PS('kv', fontName='Barlow-Bold', fontSize=13, leading=13, alignment=1))]
            if b < 3:
                row.append('')
        data.append(row)
    t = Table(data, colWidths=widths, rowHeights=[22] + [15.8] * 25)
    style = [
        ('BACKGROUND', (0, 0), (-1, 0), INK), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
        ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('LINEBELOW', (0, 1), (-1, -1), 0.4, HexColor('#EFE9DE')),
    ]
    for b in range(4):
        c0 = b * 3
        style.append(('SPAN', (c0, 0), (c0 + 1, 0)))
        for r in range(1, 26, 2):
            style.append(('BACKGROUND', (c0, r), (c0 + 1, r), HexColor('#FBF8F2')))
    t.setStyle(TableStyle(style))
    return t


def build_fields_table():
    lab = PS('fl', fontName='Manrope-ExtraBold', fontSize=7.8, leading=12, textColor=MUTED)
    data = [[Paragraph('NOMBRE:', lab), '', Paragraph('FECHA:', lab), '', Paragraph('INTENTO N.°:', lab), '']]
    widths = [52, 206, 42, 84, 66, CW - 52 - 206 - 42 - 84 - 66]
    t = Table(data, colWidths=widths, rowHeights=[26])
    t.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'BOTTOM'),
        ('LEFTPADDING', (0, 0), (-1, -1), 2), ('RIGHTPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('LINEBELOW', (1, 0), (1, 0), 0.7, LINE2), ('LINEBELOW', (3, 0), (3, 0), 0.7, LINE2), ('LINEBELOW', (5, 0), (5, 0), 0.7, LINE2),
    ]))
    return t


def build_scorebox():
    cells = ['Aciertos:  ______ / 100', 'Nota:  ______ %', 'Tiempo:  ______ min', 'Nivel de logro:  ________________']
    data = [[Paragraph('<font name="Manrope-Bold" size="8.6" color="%s">%s</font>' % (INK_H, c),
                       PS('sb', fontName='Manrope', fontSize=8.8, leading=12, alignment=1)) for c in cells]]
    t = Table(data, colWidths=[CW / 4.0] * 4)
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), HexColor('#F8F4EC')), ('BOX', (0, 0), (-1, -1), 0.8, LINE),
                           ('INNERGRID', (0, 0), (-1, -1), 0.6, HexColor('#EFE9DE')),
                           ('TOPPADDING', (0, 0), (-1, -1), 9), ('BOTTOMPADDING', (0, 0), (-1, -1), 9)]))
    return t


def P(text, style='body'):
    return Paragraph(text, S[style])


# ----------------------------------------------------------------------------
# Construcción del documento
# ----------------------------------------------------------------------------
def build():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc = BaseDocTemplate(str(OUT), pagesize=A4, leftMargin=ML, rightMargin=MR, topMargin=MT, bottomMargin=MB,
                          title='Banco de preguntas para aspirantes a bombero — Edición PRE-ESBAS 2026',
                          author='PRE-ESBAS · Academia del Aspirante CGBVP',
                          subject='Guía de Preparación para Aspirantes a Bombero · R.D. N.° 006-2025 CGBVP/DIGEFA',
                          creator='PRE-ESBAS · generar_pdf.py', keywords='CGBVP, PRE-ESBAS, aspirantes, bomberos, banco de preguntas, solucionario')
    cover_frame = Frame(0, 0, W, H, id='cover', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    main_frame = Frame(ML, MB, CW, H - MT - MB, id='main', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    doc.addPageTemplates([
        PageTemplate(id='cover', frames=[cover_frame], onPage=draw_cover),
        PageTemplate(id='main', frames=[main_frame], onPage=on_main),
    ])

    story = [NextPageTemplate('main'), PageBreak()]

    # ======================= CÓMO USAR =======================
    story.append(Bookmark('uso', 'Cómo usar este banco de preguntas'))
    story.append(P('GUÍA DE USO', 'eyebrow'))
    story.append(P('CÓMO USAR ESTE BANCO DE PREGUNTAS', 'h1'))
    story.append(P('Este cuadernillo reúne las <b>100 preguntas</b> de la academia PRE-ESBAS. Todas fueron elaboradas a partir de la '
                   '<b>Guía de Preparación para Aspirantes a Bombero</b> (R.D. N.° 006-2025 CGBVP/DIGEFA) y cada una indica el módulo, '
                   'el tema, el nivel de dificultad y la página exacta donde se fundamenta la respuesta.', 'intro'))
    story.append(Spacer(1, 4))
    story.append(StatTiles([('100', 'Preguntas'), ('6', 'Módulos'), ('3', 'Niveles'), ('40', 'Min. de simulacro')]))
    story.append(Spacer(1, 14))
    story.append(Callout('Qué encontrarás aquí',
                         '<b>Parte 1 · Preguntas:</b> cien preguntas de alternativa múltiple (A, B, C y D) agrupadas por módulo. '
                         '<b>Parte 2 · Autoevaluación:</b> hoja de respuestas para marcar tus intentos y clave rápida para corregir en segundos. '
                         '<b>Parte 3 · Solucionario comentado:</b> respuesta correcta, explicación y página de la guía en cada pregunta.', 'key'))
    story.append(Spacer(1, 6))
    story.append(P('RUTINA DE ESTUDIO EN CINCO PASOS', 'h2'))
    steps = [
        ('Estudia la lección primero', 'Este banco no reemplaza la guía ni las lecciones de la academia: úsalo inmediatamente después de estudiar cada módulo, mientras el contenido está fresco.'),
        ('Responde sin mirar', 'Marca una sola alternativa por pregunta en la hoja de respuestas y anota el tiempo. Si dudas, elige igual y marca la pregunta para volver después.'),
        ('Corrige con la clave', 'Cuenta tus aciertos, calcula tu porcentaje y anota los números de las preguntas falladas. La nota mínima de referencia en la academia es 70%.'),
        ('Estudia cada error', 'Lee el solucionario, vuelve a la página citada de la guía y explica en voz alta por qué fallaste. Un error bien entendido vale más que diez aciertos.'),
        ('Repite con repaso espaciado', 'Vuelve a las preguntas falladas a los 3 días, a la semana y al mes. En la academia, cada error alimenta tu cuaderno de errores hasta que lo dominas.'),
    ]
    for i, (t, d) in enumerate(steps, 1):
        story.append(StepRow(i, t, d))
    story.append(Spacer(1, 6))
    story.append(Callout('Regla de oro del simulacro',
                         'En el examen final de la academia dispones de <b>40 minutos para 40 preguntas</b>: un minuto por pregunta. '
                         'Si una pregunta te detiene más de ese tiempo, márcala, elige una respuesta y sigue. Nunca dejes una pregunta en blanco.', 'tip'))
    story.append(PageBreak())

    # ======================= PLAN =======================
    story.append(Bookmark('plan', 'Plan de estudio de 4 semanas'))
    story.append(P('PLAN DE ESTUDIO', 'eyebrow'))
    story.append(P('TU RUTA DE 4 SEMANAS', 'h1'))
    story.append(P('Una distribución realista para compaginar el estudio con el trabajo o los estudios. Si dispones de menos tiempo, '
                   'prioriza los módulos con más peso en el banco: los módulos <b>01, 02 y 03</b> concentran el 60% de las preguntas.', 'intro'))
    story.append(build_plan_table())
    story.append(P('CÓMO INTERPRETAR TU PUNTAJE', 'h2'))
    story.append(build_score_table())
    story.append(Spacer(1, 12))
    story.append(Callout('Cómo usar la hoja de respuestas',
                         'Fotocopia la hoja de respuestas (o anota tus respuestas en una hoja aparte). Al terminar, corrige con la clave rápida y registra tu nota. '
                         'Guarda tus intentos: comparar dos intentos del mismo módulo te muestra si de verdad estás avanzando.', 'tip'))
    story.append(Spacer(1, 8))
    story.append(Callout('Antes de empezar, prepara tu espacio',
                         'Elige un lugar tranquilo, sin distractores, y estudia en bloques de 25 a 30 minutos con descansos breves. '
                         'Ten siempre a la mano la guía oficial y la academia PRE-ESBAS para volver a la lección cuando una pregunta te genere dudas.', 'key'))
    story.append(PageBreak())

    # ======================= MAPA =======================
    story.append(Bookmark('mapa', 'Mapa del banco de preguntas'))
    story.append(P('MAPA DEL BANCO', 'eyebrow'))
    story.append(P('QUÉ EVALÚA CADA MÓDULO', 'h1'))
    story.append(P('El banco sigue la estructura de la guía oficial: seis módulos, cien preguntas y tres niveles de dificultad. '
                   'Cada pregunta cita la página exacta de la guía donde se fundamenta.', 'intro'))
    story.append(build_index_table())
    story.append(P('DISTRIBUCIÓN POR NIVEL', 'h2'))
    story.append(build_level_table())
    story.append(Spacer(1, 8))
    story.append(Callout('Cómo aprovechar el mapa',
                         'Usa la columna de <b>temas evaluados</b> para saber qué contenidos se preguntan en cada módulo y la columna de '
                         '<b>niveles</b> para dosificar tu esfuerzo: primero domina las preguntas básicas y luego las intermedias y avanzadas. '
                         'Los módulos con más preguntas (01, 02 y 03) merecen más tiempo de repaso.', 'tip'))
    story.append(Spacer(1, 6))
    story.append(Callout('No memorices alternativas',
                         'Las preguntas se presentan en orden distinto y las opciones se mezclan en cada intento. Lo que debes dominar es el '
                         '<b>concepto</b>, no la letra de la respuesta. Si puedes explicar por qué las otras tres opciones son incorrectas, estás listo.', 'blue'))
    story.append(PageBreak())

    # ======================= PARTE 1: PREGUNTAS =======================
    story.append(Bookmark('parte1', 'Parte 1 · Preguntas'))
    story.append(P('PARTE 1 · PREGUNTAS', 'eyebrow'))
    story.append(P('CIEN PREGUNTAS PARA PRACTICAR', 'h1'))
    story.append(P('Cada pregunta tiene <b>una sola respuesta correcta</b>. Marca tus respuestas en la hoja de respuestas (Parte 2) y corrige con la clave rápida. '
                   'En el solucionario (Parte 3) encontrarás la explicación y la página exacta de la guía.', 'intro'))
    story.append(Spacer(1, 4))
    story.append(Callout('Cómo leer cada pregunta',
                         'En la cabecera de cada pregunta verás el <b>tema</b>, el <b>nivel de dificultad</b> y la <b>página de la guía</b> donde se fundamenta. '
                         'Reserva el solucionario para después de responder: primero intenta recordar, luego comprueba.', 'blue'))
    story.append(Spacer(1, 12))
    first = True
    for m in MODULES:
        qs = BYMOD[m['id']]
        if not first:
            story.append(PageBreak())
        first = False
        story.append(ModuleBanner(m, len(qs), kicker='MÓDULO', bm_key='mod_' + m['id'], bm_title='Módulo %s · %s (preguntas)' % (m['num'], m['short'])))
        story.append(Spacer(1, 11))
        for q in qs:
            story.append(KeepTogether([QuestionCard(QNUM[q['id']], q, m['color'], TINTS[m['id']]), Spacer(1, 8)]))
    story.append(PageBreak())

    # ======================= PARTE 2: HOJA DE RESPUESTAS =======================
    story.append(Bookmark('parte2', 'Parte 2 · Hoja de respuestas y clave'))
    story.append(P('PARTE 2 · AUTOEVALUACIÓN', 'eyebrow'))
    story.append(P('HOJA DE RESPUESTAS', 'h1'))
    story.append(P('Marca o escribe en cada casilla la letra de la alternativa que elegiste (A, B, C o D). Usa una hoja distinta por intento '
                   'para comparar tus avances. Al terminar, corrige con la clave rápida de la página siguiente.', 'intro'))
    story.append(build_fields_table())
    story.append(Spacer(1, 6))
    story.append(build_answer_sheet())
    story.append(Spacer(1, 14))
    story.append(build_scorebox())
    story.append(Spacer(1, 10))
    story.append(Callout('Antes de corregir',
                         'Revisa que hayas marcado <b>una sola alternativa por pregunta</b> y que la numeración de tu hoja coincida con la del banco. '
                         'Las preguntas sin responder cuentan como incorrectas.', 'tip'))
    story.append(PageBreak())

    # ======================= CLAVE RÁPIDA =======================
    story.append(Bookmark('clave', 'Clave de respuestas rápida'))
    story.append(P('PARTE 2 · AUTOEVALUACIÓN', 'eyebrow'))
    story.append(P('CLAVE DE RESPUESTAS RÁPIDA', 'h1'))
    story.append(P('Corrige en segundos: busca el número de la pregunta y compara tu respuesta con la letra indicada. '
                   'Cada letra está coloreada según el módulo al que pertenece la pregunta, igual que en la Parte 1.', 'intro'))
    story.append(Spacer(1, 4))
    story.append(build_key_table())
    story.append(Spacer(1, 14))
    dist = '   ·   '.join('%s: %d' % (LETTERS[i], ANS_COUNT.get(i, 0)) for i in range(4))
    story.append(Callout('Distribución de respuestas correctas',
                         'A: %d   ·   B: %d   ·   C: %d   ·   D: %d. La respuesta correcta está repartida de forma equilibrada entre las cuatro alternativas: '
                         'ningún patrón de letras te ayudará a adivinar. Si tu hoja se parece demasiado a un solo bloque de letras, revisa tus respuestas.' % (
                             ANS_COUNT.get(0, 0), ANS_COUNT.get(1, 0), ANS_COUNT.get(2, 0), ANS_COUNT.get(3, 0)), 'key'))
    story.append(Spacer(1, 8))
    story.append(Callout('¿Fallaste una pregunta?',
                         'No pases de largo: ve al solucionario (Parte 3), lee la explicación, vuelve a la página de la guía y anota la pregunta en tu cuaderno de errores. '
                         'En la academia PRE-ESBAS, el cuaderno de errores te propone repasar exactamente esas preguntas hasta que las dominas.', 'tip'))
    story.append(PageBreak())

    # ======================= PARTE 3: SOLUCIONARIO =======================
    story.append(Bookmark('parte3', 'Parte 3 · Solucionario comentado'))
    story.append(P('PARTE 3 · SOLUCIONARIO COMENTADO', 'eyebrow'))
    story.append(P('POR QUÉ CADA RESPUESTA ES LA CORRECTA', 'h1'))
    story.append(P('Cada ficha presenta la respuesta correcta, la explicación del concepto y la página de la guía oficial donde puedes ampliar la información. '
                   'Úsalo después de corregir: leer el porqué de cada respuesta es lo que convierte un error en aprendizaje.', 'intro'))
    story.append(Spacer(1, 6))
    story.append(Callout('Cómo leer cada ficha',
                         'La franja verde indica la <b>respuesta correcta</b> con el texto completo de la alternativa. Debajo aparece la pregunta, '
                         'la explicación comentada y la fuente. Si la explicación no te basta, vuelve a la página citada de la guía y luego regresa a la academia '
                         'para repasar la lección completa.', 'blue'))
    story.append(Spacer(1, 6))
    story.append(Callout('El error es parte del método',
                         'Equivocarse es normal mientras estudias: lo importante es entender por qué. Si una pregunta te vuelve a fallar, no la memorices: '
                         'localiza la lección en la academia, estudia el bloque completo y vuelve a intentarla al día siguiente.', 'tip'))
    story.append(Spacer(1, 14))
    for idx, m in enumerate(MODULES):
        qs = BYMOD[m['id']]
        if idx:
            story.append(PageBreak())
        story.append(ModuleBanner(m, len(qs), kicker='SOLUCIONARIO', bm_key='sol_' + m['id'], bm_title='Módulo %s · %s (solucionario)' % (m['num'], m['short'])))
        story.append(Spacer(1, 11))
        for q in qs:
            story.append(KeepTogether([SolutionCard(QNUM[q['id']], q, m['color'], TINTS[m['id']]), Spacer(1, 8)]))
    story.append(PageBreak())

    # ======================= CIERRE =======================
    story.append(Bookmark('cierre', 'Consejos para el día del examen'))
    story.append(P('ANTES DE CERRAR', 'eyebrow'))
    story.append(P('CONSEJOS PARA EL DÍA DEL EXAMEN', 'h1'))
    story.append(P('Ya estudiaste, practicaste y corregiste. Ahora se trata de rendir con calma y método. Estos consejos te ayudan a '
                   'demostrar todo lo que sabes.', 'intro'))
    tips = [
        ('Duerme bien y desayuna', 'El rendimiento mental depende más de un buen descanso que de una última hora de estudio a medianoche.'),
        ('Lleva lo necesario', 'Documento de identidad, lápiz, borrador y tajador. Llega con anticipación y verifica tu aula o sede.'),
        ('Lee toda la pregunta', 'Hazlo antes de mirar las alternativas y subraya las palabras clave: siempre, nunca, primero, mínimo, excepto.'),
        ('Responde primero lo que dominas', 'Marca las dudosas y vuelve a ellas al final. Así aseguras los puntos fáciles y administras mejor tu tiempo.'),
        ('Descarta alternativas', 'Si dos opciones se parecen, pregúntate cuál responde exactamente lo que se pide. Las distractoras suelen ser verdades a medias.'),
        ('Cuida la hoja de respuestas', 'Marca una sola alternativa por pregunta, con claridad, y verifica que la numeración coincida con la del cuadernillo.'),
        ('No dejes preguntas en blanco', 'Una respuesta fundamentada siempre es mejor que un espacio vacío. Si dudas, vuelve al principio y descarta.'),
        ('Confía en tu preparación', 'La constancia de estas semanas vale más que la suerte. Respira, concéntrate y avanza con calma.'),
    ]
    for i, (t, d) in enumerate(tips, 1):
        story.append(StepRow(i, t, d, color=EMBER if i % 2 else EMBER_DARK))
    story.append(Spacer(1, 8))
    story.append(Callout('Sobre este material',
                         'Este banco de preguntas es un material de preparación académica elaborado a partir de la Guía de Preparación para Aspirantes a Bombero '
                         '(R.D. N.° 006-2025 CGBVP/DIGEFA). No es un examen oficial ni reproduce preguntas del proceso de selección. '
                         'La referencia documental y normativa siempre es la guía oficial del CGBVP y las disposiciones de la INBP.', 'warn'))
    story.append(Spacer(1, 8))
    story.append(Callout('Tu siguiente paso',
                         'Completa los quizzes de los seis módulos en la academia PRE-ESBAS, aprueba el simulacro final con 70% o más y repasa tu cuaderno de errores '
                         'hasta dejarlo en cero. Cuando lo logres, este PDF será tu repaso de bolsillo para los días previos al examen.', 'key'))

    doc.build(story, canvasmaker=NumberedCanvas)
    _write_outline(OUT)
    return OUT


def _write_outline(path):
    """Reconstruye el índice navegable del PDF (marcadores por sección y por módulo)."""
    if not OUTLINE:
        return
    try:
        import pymupdf
    except Exception:  # pragma: no cover
        return
    d = pymupdf.open(str(path))
    toc = [[lvl + 1, title, page] for lvl, title, page in OUTLINE]
    d.set_toc(toc)
    tmp = path.with_suffix('.tmp.pdf')
    d.save(str(tmp), garbage=3, deflate=True)
    d.close()
    tmp.replace(path)


if __name__ == '__main__':
    out = build()
    print('PDF generado:', out)
    try:
        import fitz  # PyMuPDF
        d = fitz.open(str(out))
        print('Páginas:', d.page_count, '| Tamaño: %.1f KB' % (out.stat().st_size / 1024))
    except Exception as e:  # pragma: no cover
        print('(No se pudo inspeccionar con PyMuPDF:', e, ')')
