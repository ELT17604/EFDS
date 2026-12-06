"""Rebuild reference assets from the canonical section tables."""
import argparse
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SOURCE = "specification/EFDS.md"
spec = (ROOT / SOURCE).read_text(encoding="utf8")
manifest = json.loads((ROOT / "efds.manifest.json").read_text(encoding="utf8"))
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--check", action="store_true")
check = parser.parse_args().check
stale = []


def emit(path, value):
    if not isinstance(value, str):
        value = json.dumps(value, indent=2, ensure_ascii=False) + "\n"
    target = ROOT / path
    if target.exists() and target.read_text(encoding="utf8") == value:
        return
    if check:
        stale.append(path)
    else:
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(value, encoding="utf8", newline="\n")


def section(number):
    return re.search(r"^#{2,3} " + re.escape(number) + r" [^\n]+\n(.*?)(?=^#{1,3} )", spec, re.M | re.S)[1]


def color(h):
    rgb = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    return {"$type": "color", "$value": {"colorSpace": "srgb", "components": rgb, "alpha": 1, "hex": h}}


def dimension(value, unit):
    return {"$type": "duration" if unit == "ms" else "dimension", "$value": {"value": int(value), "unit": unit}}


foundations = {}
for group, number in [("space","7.1"), ("radius","8.1"), ("fontSize","6.3"), ("motion","15.3")]:
    rows = re.findall(r"^\|\s*([A-Za-z0-9 ]+?)\s*\|\s*(\d+)(?:ms)?\s*\|", section(number), re.M)
    foundations[group] = {k.lower().replace(" ", "-"): dimension(v, "ms" if group == "motion" else "px") for k,v in rows}
sizes = re.search(r"(\d+(?: / \d+){4}) 逻辑单位", section("9.6"))[1].split(" / ")
foundations["icon"] = {k: dimension(v, "px") for k,v in zip(("xs","sm","md","lg","xl"), sizes, strict=True)}
emit("tokens/foundations.json", foundations)
base = []
for group, nodes in foundations.items():
    for k,node in nodes.items():
        v = node["$value"]
        prefix = "font-size" if group == "fontSize" else group
        base.append(f"  --efds-{prefix}-{k}: {v['value']}{v['unit']};")

semantic_source = spec.split("## 5.8 ",1)[1].split("## 5.9 ",1)[0]
semantic = {}
for i,mode in enumerate(("light","dark")):
    states, chart = {}, {}
    for row in semantic_source.splitlines():
        values = re.findall(r"`(#[A-F0-9]{6})`", row)
        key = row.split("|")[1].strip() if row.startswith("|") else ""
        if key.endswith(" / " + mode.title()):
            states[key.split()[0].lower()] = dict(zip(("solid","on-solid","container","on-container","outline"),map(color,values),strict=True))
        elif key.isdigit():
            chart[key] = color(values[i])
        elif key == "Focus":
            focus = color(values[i])
    semantic[mode] = {"status":states,"chart":chart,"focus":focus}
    emit(f"tokens/semantic/{mode}.json",semantic[mode])

for index,name in enumerate(manifest["reference_palettes"],1):
    rows = re.findall(r"^\| ([A-Za-z ]+) \| `(#[A-F0-9]{6})` \| `(#[A-F0-9]{6})` \|$",section(f"5.6.{index}"),re.M)
    blocks = {}
    for i,mode in enumerate(("light","dark"),1):
        colors = {row[0].lower().replace(" ","-"):color(row[i]) for row in rows}
        emit(f"tokens/palettes/{name}/{mode}.json", {"color":colors})
        roles = {f"color-{k}":v for k,v in colors.items()}
        for state,values in semantic[mode]["status"].items():
            roles.update({f"status-{state}-{k}":v for k,v in values.items()})
        roles.update({f"chart-{k}":v for k,v in semantic[mode]["chart"].items()})
        roles["focus"] = semantic[mode]["focus"]
        blocks[mode] = [f"  --efds-{k}: {v['$value']['hex']};" for k,v in roles.items()]
    lines = ["/* Generated from EFDS reference tokens. Do not edit. */",":root {","  color-scheme: light;",*base,*blocks["light"],"}",':root[data-theme="dark"] {',"  color-scheme: dark;",*blocks["dark"],"}","@media (prefers-color-scheme: dark) {","  :root:not([data-theme]) {","    color-scheme: dark;",*["  "+line for line in blocks["dark"]],"  }","}"]
    emit(f"generated/web/{name}.css","\n".join(lines)+"\n")

blocks = []
chapter = heading = ""
paragraph = []
for n,line in enumerate([*spec.splitlines(),""],1):
    if not line.strip() or line.startswith(("#","<a id=")) or line == "---":
        if paragraph:
            blocks.append({"id":f"SRC-{len(blocks)+1:04}","chapter":chapter,"section":heading,"from":n-len(paragraph),"to":n-1,"preview":"\n".join(paragraph)[:140]})
            paragraph.clear()
        anchor = re.match(r'<a id="(efds-\d+)"',line)
        title = re.match(r"^#{2,3} (\d+(?:\.\d+)+) ",line)
        if anchor:
            chapter = heading = anchor[1]
        elif title:
            heading = title[1]
    elif chapter:
        paragraph.append(line)
emit("compliance/source-index.json", {"version":manifest["version"],"source":SOURCE,"method":"Source block index, not compliance certification","blocks":blocks})
if stale:
    raise SystemExit("Stale generated files: " + ", ".join(stale))
