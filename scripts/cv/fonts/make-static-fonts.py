"""Static font files for the CV (scripts/cv/build-cv.mjs), made from the site's Fontsource variable fonts.

Why: Chrome embeds a variable font in a PDF as a Type 3 font, which PDF readers mis-read (no space
characters, words split in macOS Preview). Static fonts are embedded as TrueType and read cleanly.

Output: <pkg>-<subset>-<weight>.woff2 next to this file, for the latin and latin-ext subsets of
  Instrument Sans 400 / 600 and JetBrains Mono 400 / 500 (the weights the CV uses).
Both fonts are under the SIL Open Font License 1.1 (OFL-*.txt here); neither declares a Reserved
Font Name.

Re-run only if the Fontsource packages or the CV's weights change. Needs fonttools and brotli,
e.g. in a throwaway virtualenv (never in the repo):
  python3 -m venv /tmp/fontvenv && /tmp/fontvenv/bin/pip install fonttools brotli
  /tmp/fontvenv/bin/python scripts/cv/fonts/make-static-fonts.py
then run `npm run cv`.
"""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

HERE = Path(__file__).resolve().parent
SRC = HERE.parents[2] / 'node_modules' / '@fontsource-variable'

JOBS = [
    ('instrument-sans', 'Instrument Sans', [400, 600]),
    ('jetbrains-mono', 'JetBrains Mono', [400, 500]),
]
STYLE = {400: 'Regular', 500: 'Medium', 600: 'SemiBold'}

for pkg, family, weights in JOBS:
    for subset in ['latin', 'latin-ext']:
        src = SRC / pkg / 'files' / f'{pkg}-{subset}-wght-normal.woff2'
        for weight in weights:
            font = TTFont(src)
            axes = [axis.axisTag for axis in font['fvar'].axes]
            static = instantiateVariableFont(font, {tag: (weight if tag == 'wght' else None) for tag in axes}, updateFontNames=False)
            style = STYLE[weight]
            names = static['name']
            # Plain static names, so the PDF lists e.g. "InstrumentSans-SemiBold".
            for name_id, value in [
                (1, f'{family} CV'),
                (2, 'Regular'),
                (4, f'{family} {style}'),
                (6, f"{family.replace(' ', '')}-{style}"),
                (16, family),
                (17, style),
            ]:
                names.setName(value, name_id, 3, 1, 0x409)
            static['OS/2'].usWeightClass = weight
            static.flavor = 'woff2'
            out = HERE / f'{pkg}-{subset}-{weight}.woff2'
            static.save(out)
            print(out.name)
