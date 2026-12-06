#!/usr/bin/env python3
"""Validate canonical source, extracted reference colors and generated Web assets.
Does not certify rendered UI, accessibility or native implementations."""
import json, re, math, sys
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]
def read(path): return (ROOT / path).read_text(encoding="utf-8")
def load(path): return json.loads(read(path))
def check(condition, message):
    if not condition: raise AssertionError(message)
spec = read("specification/EFDS.md")
version = read("VERSION").strip()
manifest = load("efds.manifest.json")
check(manifest["version"] == version and re.search(r"^version: " + re.escape(version) + r"$", spec, re.M), "version mismatch")
check(manifest["neutral_reference_palette"] == "graphite" and "中性备选" in spec, "Graphite recommendation drift")
for path in [manifest["canonical_specification"], manifest["agent_entrypoint"], manifest["profile_schema"], manifest["profile_template"], manifest["coverage"], *manifest["required_reading"]]:
    check((ROOT/path).is_file(), "missing " + path)
anchors = set(re.findall(r'<a id="([^"]+)"', spec))
for n in range(1,27): check(f"efds-{n:02}" in anchors, f"missing anchor {n}")
for anchor in re.findall(r"\]\(#([^)]+)\)", spec):
    check(anchor in anchors, f"broken explicit anchor {anchor}")
coverage = load("compliance/coverage.json")
check(coverage["version"] == version and len(coverage["sections"]) == 26, "coverage mismatch")
for item in coverage["sections"]:
    check(item["source"].split("#")[-1] in anchors, "coverage anchor")
def slug(s): return re.sub(r"[^a-z0-9]+","-",s.strip().lower()).strip("-")
def hex_value(node):
    check(node["$type"]=="color" and node["$value"]["colorSpace"]=="srgb", "invalid color token")
    v=node["$value"]; h=v["hex"].upper()
    check(re.fullmatch(r"#[0-9A-F]{6}", h) and v["alpha"]==1, "invalid hex/alpha")
    check(len(v["components"])==3 and all(abs(a-int(h[1+i*2:3+i*2],16)/255)<1e-9 for i,a in enumerate(v["components"])), "hex/component mismatch")
    return h
def luminance(h):
    a=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for w,x in zip((.2126,.7152,.0722),a))
def contrast(a,b):
    x,y=sorted((luminance(a),luminance(b)))
    return (y+.05)/(x+.05)
palettes={}
for i,name in enumerate(manifest["reference_palettes"],1):
    a=spec.index(f"### 5.6.{i} ")
    b=spec.index(f"### 5.6.{i+1} ",a+1)
    rows=re.findall(r"^\| ([A-Za-z ]+) \| \x60(#[0-9A-F]{6})\x60 \| \x60(#[0-9A-F]{6})\x60 \|$", spec[a:b], re.M)
    check(len(rows)==11, f"expected 11 roles: {name}")
    palettes[name]={}
    for j,mode in enumerate(("light","dark"),1):
        expected={slug(row[0]):row[j] for row in rows}
        actual={k:hex_value(v) for k,v in load(f"tokens/palettes/{name}/{mode}.json")["color"].items()}
        check(expected==actual,f"palette drift {name}/{mode}")
        palettes[name][mode]=actual
        backgrounds=[actual[k] for k in ("canvas","surface","surface-container")]
        text_min=min(contrast(actual[k],bg) for k in ("on-surface","on-surface-variant") for bg in backgrounds)
        border_min=min(contrast(actual["outline"],bg) for bg in backgrounds)
        primary_min=min(contrast(actual["primary"],bg) for bg in backgrounds)
        check(text_min>=4.5 and border_min>=3 and primary_min>=4.5 and contrast(actual["on-primary"],actual["primary"])>=4.5 and contrast(actual["on-primary-container"],actual["primary-container"])>=4.5,f"contrast {name}/{mode}")
        css=read(f"generated/web/{name}.css")
        block=css.split(':root[data-theme="dark"]')[0 if mode=="light" else 1].split("@media")[0]
        for k,h in actual.items(): check(f"--efds-color-{k}: {h};" in block,f"CSS palette mismatch {name}/{mode}/{k}")
        print(f"PASS palette {name}/{mode}: text {text_min:.2f}, outline {border_min:.2f}, primary {primary_min:.2f}")
sec=spec[spec.index("## 5.8 "):spec.index("## 5.9 ")]
statuses=re.findall(r"^\| (Success|Warning|Error|Info) / (Light|Dark) \| \x60(#[0-9A-F]{6})\x60 \| \x60(#[0-9A-F]{6})\x60 \| \x60(#[0-9A-F]{6})\x60 \| \x60(#[0-9A-F]{6})\x60 \| \x60(#[0-9A-F]{6})\x60 \|$",sec,re.M)
charts=re.findall(r"^\| ([1-8]) \| \x60(#[0-9A-F]{6})\x60 \| \x60(#[0-9A-F]{6})\x60 \|$",sec,re.M)
check(len(statuses)==8 and len(charts)==8,"missing status/chart source")
for i,mode in enumerate(("light","dark"),1):
    semantic=load(f"tokens/semantic/{mode}.json")
    roles=("solid","on-solid","container","on-container","outline")
    expected={r[0].lower():dict(zip(roles,r[2:])) for r in statuses if r[1].lower()==mode}
    actual={k:{r:hex_value(v) for r,v in x.items()} for k,x in semantic["status"].items()}
    chart={k:hex_value(v) for k,v in semantic["chart"].items()}
    check(expected==actual and chart=={r[0]:r[i] for r in charts},"semantic token drift")
    for name,pair in palettes.items():
        bgs=[pair[mode][k] for k in ("canvas","surface","surface-container")]
        for s in actual.values():
            check(contrast(s["solid"],s["on-solid"])>=4.5 and contrast(s["container"],s["on-container"])>=4.5 and all(contrast(s["solid"],bg)>=4.5 for bg in bgs),f"status contrast {name}/{mode}")
        check(all(contrast(h,bg)>=3 for h in chart.values() for bg in bgs),f"chart contrast {name}/{mode}")
        css=read(f"generated/web/{name}.css")
        block=css.split(':root[data-theme="dark"]')[0 if mode=="light" else 1].split("@media")[0]
        for state,rs in actual.items():
            for role,h in rs.items(): check(f"--efds-status-{state}-{role}: {h};" in block,"status CSS drift")
        for k,h in chart.items(): check(f"--efds-chart-{k}: {h};" in block,"chart CSS drift")
        check(f"--efds-focus: {hex_value(semantic['focus'])};" in block,"focus CSS drift")
print("PASS state/chart token mapping and static contrast")
foundations=load("tokens/foundations.json")
for group,section,next_section in [("space","## 7.1 ","## 7.2 "),("radius","## 8.1 ","## 8.2 "),("fontSize","## 6.3 ","## 6.4 "),("motion","## 15.3 ","## 15.4 ")]:
    part=spec[spec.index(section):spec.index(next_section)]
    rows=re.findall(r"^\|\s*([A-Za-z0-9 ]+?)\s*\|\s*(\d+)(?:ms)?\s*\|",part,re.M)
    expected={slug(k):int(v) for k,v in rows}
    actual={k:t["$value"]["value"] for k,t in foundations[group].items()}
    check(expected==actual,f"foundation drift {group}: {expected} != {actual}")
for group,values in foundations.items():
    for key,node in values.items():
        v=node["$value"]; g="font-size" if group=="fontSize" else group
        for name in palettes:
            check(f"--efds-{g}-{key}: {v['value']}{v['unit']};" in read(f"generated/web/{name}.css"),f"foundation CSS drift {group}/{key}")
print("PASS foundation values and generated CSS")
profiles = ["templates/PROJECT_DESIGN_PROFILE.json", *(p.relative_to(ROOT).as_posix() for p in sorted((ROOT/"example").glob("*/PROJECT_DESIGN_PROFILE.json")))]
for path in profiles:
    p=load(path)
    check(p["design"]["specification_version"]==version and p["color"]["reference_palette"] in [*manifest["reference_palettes"], "custom"],f"Profile version/palette {path}")
    check(set(manifest["locales"]).issubset(p["localization"]["supported"]) and p["localization"]["fallback"]=="en",f"Profile localization {path}")
try:
    import jsonschema
except ImportError:
    print("NOT_TESTED full JSON Schema (install pinned optional test dependency from tests/requirements.txt)")
else:
    schema=load("schemas/project-profile.schema.json")
    for path in profiles:
        jsonschema.validate(load(path),schema)
    print("PASS full JSON Schema")
class IDs(HTMLParser):
    def __init__(self): super().__init__(); self.ids=[]; self.refs=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag=="label" and "for" in a: self.refs.append(a["for"])
        if "aria-controls" in a: self.refs.extend(a["aria-controls"].split())
demo="example/morrow-studio/"
parser=IDs(); parser.feed(read(demo+"index.html"))
check(len(parser.ids)==len(set(parser.ids)) and set(parser.refs)<=set(parser.ids),"HTML ID or label reference")
check(load(demo+"PROJECT_DESIGN_PROFILE.json")["color"]["reference_palette"]=="custom","Morrow must retain its approved custom palette")
check("--canvas: #1d2521;" in read(demo+"styles.css") and "--surface: #252f29;" in read(demo+"styles.css"),"original Morrow dark surfaces changed")
check("generated/web/graphite.css" not in read(demo+"styles.css"),"unauthorized Graphite reskin")

morrow_css = read(demo + "styles.css")
morrow_spec = spec.split("### 5.9.1 ", 1)[1].split("### 5.9.2 ", 1)[0]
morrow_rows = re.findall(
    r"^\| `--([a-z-]+)` \| `(#[0-9A-F]{6})` \| `(#[0-9A-F]{6})` \|$",
    morrow_spec,
    re.M,
)
for i, selector in enumerate((":root", ':root[data-theme="dark"]'), 1):
    block = re.search(r"^" + re.escape(selector) + r" \{([^}]+)\}", morrow_css, re.M)[1]
    actual = {key: value.upper() for key, value in re.findall(r"--([a-z-]+): (#[a-f0-9]{6});", block)}
    expected = {row[0]: row[i] for row in morrow_rows}
    check(expected and actual == expected, f"Morrow Web color table drift for {selector}")
print("PASS current Morrow Web color table matches both CSS themes")
for name in ("linen-text", "harbor-inventory", "gallery"):
    check("../reference-foundation/styles.css" in read(f"example/{name}/index.html"), f"Morrow stylesheet missing: {name}")
check('../morrow-studio/styles.css' in read("example/reference-foundation/styles.css"), "Reference foundation must load Morrow")

print("PASS repository structural checks; rendered UI / native / visual quality not certified")
