"""Copie les captures Stitch dans references/ et crée les dossiers features/."""

import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = Path(r"E:\projet_perso\gestion_ecole\templates\stitch_plateforme_de_gestion")
APPS = ("admin-web", "student-web", "teacher-web", "student-mobile-web")


def read_manifest(app: str) -> list[dict]:
    text = (ROOT / "references/stitch" / app / "manifest.ts").read_text(encoding="utf-8")
    return json.loads(re.search(r"export const pages = (.*) as const;", text, re.S).group(1))


def main() -> None:
    copied = 0
    for app in APPS:
        pages = read_manifest(app)
        domains = sorted({p["domain"] for p in pages})
        features = ROOT / "apps" / app / "src" / "features"
        features.mkdir(parents=True, exist_ok=True)
        for domain in domains:
            folder = features / domain
            folder.mkdir(parents=True, exist_ok=True)
            index = folder / "index.ts"
            if not index.exists():
                index.write_text(
                    f"// Logique métier du domaine « {domain} » — hooks, appels API, types locaux.\n",
                    encoding="utf-8",
                )
        for page in pages:
            source = TEMPLATES / page["folder"] / "screen.png"
            if not source.exists():
                continue
            target = ROOT / "references/stitch" / app / page["domain"] / page["folder"] / "screen.png"
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, target)
            copied += 1
        print(f"{app}: {len(domains)} domaines features, {len(pages)} pages")
    print(f"Captures copiées: {copied}")


if __name__ == "__main__":
    main()
