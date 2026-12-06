#!/usr/bin/env python3
"""Build a deterministic offline Agent bundle and source ZIP; optional HTML via local pandoc.
No automatic publishing. A PDF needs a separately configured rendering environment."""
import hashlib, json, subprocess, shutil, zipfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def read(p): return (ROOT/p).read_text(encoding="utf-8")
version=read("VERSION").strip()
subprocess.run(["python3",str(ROOT/"scripts/validate.py")],check=True)
out=ROOT/"dist"/version
out.mkdir(parents=True,exist_ok=True)
manifest=json.loads(read("efds.manifest.json"))
paths=["AGENTS.md","efds.manifest.json",manifest["canonical_specification"],"agents/ONBOARDING.md","agents/MASTER_PROMPT.md","tokens/README.md","platforms/README.md","patterns/README.md","compliance/README.md","compliance/coverage.json","compliance/source-index.json","example/morrow-studio/PROJECT_DESIGN_PROFILE.json","example/morrow-studio/README.md","example/morrow-studio/QUALITY_REPORT.md","templates/PROJECT_DESIGN_PROFILE.json","templates/QUALITY_REPORT.md","templates/ADR.md","schemas/project-profile.schema.json"]
paths+=sorted(str(p.relative_to(ROOT)) for p in (ROOT/"tokens").rglob("*.json"))
parts=[f"# EFDS {version} Agent Bundle\n\nCanonical specification is authoritative. Record the actual source commit. This bundle is generated, not a second editable specification.\n"]
for p in paths:
    parts.append(f"\n\n---\n\n<!-- source: {p} -->\n\n"+(f"\x60\x60\x60json\n{read(p)}\x60\x60\x60\n" if p.endswith(".json") else read(p)))
(out/"EFDS-Agent-Bundle.md").write_text("".join(parts),encoding="utf-8")
(out/"EFDS.md").write_text(read(manifest["canonical_specification"]),encoding="utf-8")
with zipfile.ZipFile(out/"EFDS-Project-Kit.zip","w",zipfile.ZIP_DEFLATED) as z:
    kit=sorted(set(paths+["VERSION","README.md","scripts/validate.py","example/morrow-studio/index.html","example/morrow-studio/styles.css","example/morrow-studio/app.js","example/morrow-studio/assets/mark.svg"]+[str(p.relative_to(ROOT)) for p in (ROOT/"generated").rglob("*.css")]))
    for p in kit:
        info=zipfile.ZipInfo(p,date_time=(1980,1,1,0,0,0)); info.compress_type=zipfile.ZIP_DEFLATED
        z.writestr(info,(ROOT/p).read_bytes())
if shutil.which("pandoc"):
    subprocess.run(["pandoc","--from=gfm","--standalone",str(out/"EFDS.md"),"-o",str(out/"EFDS.html")],check=True)
else: print("HTML NOT_BUILT: pandoc unavailable")
names=sorted(p for p in out.iterdir() if p.is_file() and p.name!="SHA256SUMS")
(out/"SHA256SUMS").write_text("".join(f"{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.name}\n" for p in names),encoding="utf-8")
print(out)
