"""Add bilingual legend panels without altering the original strategy pages.

Run on Windows: python beijing-assets/build-map-legends.py
Source PNGs stay unchanged; *-ru.png are presentation derivatives.
Symbol crops come directly from the original legends, not approximated colours.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
FONT = Path('C:/Windows/Fonts/msyh.ttc')
BOLD = Path('C:/Windows/Fonts/msyhbd.ttc')

# Chinese transcription, Russian translation, original symbol crop (pixels).
MAPS = {
    'current-region-network': [
        ('现状高速铁路（含城际铁路）', 'Существующие высокоскоростные железные дороги (включая междугородные)', (144, 1475, 194, 1492)),
        ('在建高速铁路（含城际铁路）', 'Строящиеся высокоскоростные железные дороги (включая междугородные)', (144, 1514, 194, 1532)),
        ('普速铁路', 'Железные дороги обычных скоростей', (144, 1552, 194, 1570)),
        ('高速公路', 'Автомагистрали', (144, 1585, 194, 1603)),
        ('港口', 'Морские порты', (408, 1475, 457, 1492)),
        ('机场', 'Аэропорты', (408, 1514, 457, 1532)),
        ('一核：北京；双城：北京、天津', '«Одно ядро» — Пекин; «два города» — Пекин и Тяньцзинь', (408, 1547, 457, 1565)),
        ('两翼：河北雄安新区、北京城市副中心', '«Два крыла» — новый район Сюнъань (Хэбэй) и Пекинский городской субцентр', (408, 1585, 457, 1603)),
        ('地级市', 'Города окружного уровня', (715, 1475, 764, 1492)),
        ('天津滨海新区', 'Новый район Биньхай в Тяньцзине', (715, 1514, 764, 1532)),
    ],
    'current-beijing-network': [
        ('高快速路', 'Автомагистрали и городские скоростные дороги', (115, 1326, 167, 1345)),
        ('铁路线路', 'Железнодорожные линии', (115, 1358, 167, 1377)),
        ('铁路客运枢纽', 'Железнодорожные пассажирские узлы', (115, 1395, 167, 1416)),
        ('航空枢纽', 'Авиационные узлы', (115, 1432, 167, 1453)),
    ],
    'current-central-network': [
        ('高快速路', 'Автомагистрали и городские скоростные дороги', (122, 1326, 167, 1344)),
        ('城市轨道交通线路', 'Линии городского рельсового транспорта', (122, 1355, 167, 1374)),
        ('铁路客运枢纽', 'Железнодорожные пассажирские узлы', (122, 1384, 167, 1404)),
        ('航空枢纽', 'Авиационные узлы', (122, 1415, 167, 1435)),
        ('中心城区边界', 'Граница центральной городской зоны', (332, 1324, 379, 1343)),
    ],
    'planned-highways': [
        ('国家高速公路', 'Автомагистрали общегосударственного уровня', (137, 1467, 191, 1485)),
        ('省级高速公路', 'Автомагистрали провинциального уровня', (137, 1507, 191, 1525)),
        ('普通国道', 'Обычные автодороги общегосударственного значения (не автомагистрали)', (137, 1547, 191, 1566)),
        ('普通省道/城市道路', 'Обычные автодороги провинциального значения / городские дороги', (137, 1589, 191, 1608)),
    ],
    'planned-expressways': [
        ('高速公路', 'Автомагистрали', (123, 1318, 172, 1337)),
        ('城市快速路', 'Городские скоростные дороги', (123, 1355, 172, 1374)),
    ],
    'rail-network': [
        ('轨道交通线路', 'Линии рельсового транспорта', (98, 1101, 141, 1118)),
    ],
    'central-roads': [
        ('高速公路', 'Автомагистрали', (101, 1096, 141, 1112)),
        ('城市快速路', 'Городские скоростные дороги', (101, 1126, 141, 1142)),
        ('主干路', 'Магистральные улицы основного уровня', (101, 1154, 141, 1171)),
        ('次支路', 'Второстепенные магистральные и местные улицы', (101, 1183, 141, 1200)),
        ('中心城区边界', 'Граница центральной городской зоны', (270, 1096, 309, 1112)),
    ],
}


def wrap(text, font, width, draw):
    lines, line = [], ''
    # Chinese has no word spaces; preserve natural Russian word wrapping.
    tokens = text.split(' ') if ' ' in text else list(text)
    separator = ' ' if ' ' in text else ''
    for token in tokens:
        candidate = line + (separator if line else '') + token
        if line and draw.textlength(candidate, font=font) > width:
            lines.append(line)
            line = token
        else:
            line = candidate
    return lines + ([line] if line else [])


def build(name, entries):
    original = Image.open(ROOT / f'{name}.png').convert('RGB')
    width, height = original.size
    scale = width / 1191
    size = max(18, round(23 * scale))
    font = ImageFont.truetype(str(FONT), size)
    heading = ImageFont.truetype(str(BOLD), round(size * 1.25))
    small = ImageFont.truetype(str(FONT), max(14, round(size * .75)))
    line_height = round(size * 1.65)
    pad = round(width * .04)
    symbol_x = pad + 14
    zh_x = pad + round(width * .085)
    ru_x = round(width * .48)
    right = width - pad - 20
    measure = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    rows = []
    for zh, ru, box in entries:
        zh_lines = wrap(zh, font, ru_x - zh_x - 22, measure)
        ru_lines = wrap('— ' + ru, font, right - ru_x, measure)
        row_height = max(len(zh_lines), len(ru_lines)) * line_height + 22
        rows.append((zh_lines, ru_lines, box, row_height))
    panel_height = 120 + sum(row[3] for row in rows) + 75
    image = Image.new('RGB', (width, height + panel_height), 'white')
    image.paste(original, (0, 0))
    draw = ImageDraw.Draw(image)
    y = height + 18
    draw.rounded_rectangle((pad, y, width-pad, height+panel_height-20), radius=16, fill='#f0faf7', outline='#82b9ad', width=2)
    draw.text((pad+18, y+14), '图例 / Легенда · русский перевод', font=heading, fill='#087d70')
    draw.text((pad+18, y+57), 'Оригинальная схема сохранена целиком; перевод добавлен для презентации.', font=small, fill='#45645e')
    y += 99
    for zh_lines, ru_lines, box, row_height in rows:
        symbol = original.crop(box)
        symbol = symbol.resize((round(width*.047), round(width*.017)), Image.Resampling.LANCZOS)
        image.paste(symbol, (symbol_x, y+round(size*.3)))
        for i, text in enumerate(zh_lines):
            draw.text((zh_x, y+i*line_height), text, font=font, fill='#33413e')
        for i, text in enumerate(ru_lines):
            draw.text((ru_x, y+i*line_height), text, font=font, fill='#087d70')
        y += row_height
        draw.line((zh_x, y-9, right, y-9), fill='#d3e7e1')
    draw.text((pad+18, y+10), 'N — север · 比例尺 — масштаб · 公里 — км. Топонимы на карте не переводились.', font=small, fill='#45645e')
    image.save(ROOT / f'{name}-ru.png', optimize=True)
    print(f'{name}-ru.png: {image.size}, {len(entries)} legend entries')


if __name__ == '__main__':
    for name, entries in MAPS.items():
        build(name, entries)
