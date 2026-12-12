"""Génère les pages de l'application depuis notre manifeste (pas depuis le HTML Stitch).

Les conversions 1:1 sont conservées dans `references/stitch/` comme comparaison visuelle.
Les pages générées ici sont des pages React propres, composées avec les composants
extraits des catalogues Stitch (`@university/ui`).
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APPS = ("admin-web", "student-web", "teacher-web", "student-mobile-web")


def read_manifest(app: str) -> list[dict]:
    path = ROOT / "references/stitch" / app / "manifest.ts"
    text = path.read_text(encoding="utf-8")
    match = re.search(r"export const pages = (.*) as const;", text, re.S)
    if not match:
        raise RuntimeError(f"Manifeste introuvable: {path}")
    return json.loads(match.group(1))


def safe_text(value: str) -> str:
    """Répare les titres mojibakés issus des exports Stitch."""
    try:
        repaired = value.encode("cp1252").decode("utf-8")
        if "\ufffd" not in repaired:
            value = repaired
    except (UnicodeEncodeError, UnicodeDecodeError):
        pass
    return value.replace("\ufffd", "-").replace("\x00", "").strip()


def page_source(page: dict) -> str:
    title = safe_text(page["title"]).replace('"', '\\"')
    domain = safe_text(page["domain"]).replace('"', '\\"')
    folder = page["folder"]
    component = page["component"]
    return (
        f'/* Page définie dans le projet — référence visuelle: references/stitch/{folder}/screen.png */\n'
        'import { StandardPage, StatCard, Button, EmptyState } from "@university/ui";\n\n'
        f'export default function {component}() {{\n'
        '  return (\n'
        f'    <StandardPage title="{title}" domain="{domain}"\n'
        f'      description="Gerez les informations et les actions de ce module depuis un espace clair et structure.">\n'
        '      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">\n'
        '        <StatCard label="Elements" value="0" icon="data_object" />\n'
        '        <StatCard label="En attente" value="0" icon="schedule" tone="gold" />\n'
        '        <StatCard label="Alertes" value="0" icon="notifications" tone="coral" />\n'
        '      </div>\n'
        '      <div className="mt-6">\n'
        '        <EmptyState\n'
        '          icon={<span className="material-symbols-outlined">cloud_upload</span>}\n'
        '          title="Prêt à être connecté"\n'
        '          description="Les données proviendront des endpoints backend via le client API."\n'
        '          action={<Button variant="gold" icon="add">Nouvelle action</Button>}\n'
        '        />\n'
        '      </div>\n'
        '    </StandardPage>\n'
        '  );\n'
        '}\n'
    )


def main() -> None:
    for app in APPS:
        pages = read_manifest(app)
        pages_root = ROOT / "apps" / app / "src" / "pages"
        for page in pages:
            target = pages_root / page["domain"] / page["folder"] / "index.tsx"
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_text(page_source(page), encoding="utf-8")

        (pages_root / "manifest.ts").write_text(
            "// Manifeste des pages du projet (source de vérité des routes)\n"
            "export const pages = "
            + json.dumps(pages, ensure_ascii=False, indent=2)
            + " as const;\n",
            encoding="utf-8",
        )

        imports = "\n".join(
            f'import {p["component"]} from "./{p["domain"]}/{p["folder"]}";' for p in pages
        )
        routes = "\n".join(
            f'      <Route path="{p["route"]}" element={{<{p["component"]} />}} />' for p in pages
        )
        login = next((p for p in pages if p["folder"] == "uniportail_connexion"), None)
        login_route = f'      <Route path="/login" element={{<{login["component"]} />}} />\n' if login else ""
        first = pages[0]["route"] if pages else "/"
        (pages_root / "routes.generated.tsx").write_text(
            "// Généré depuis le manifeste des pages du projet\n"
            'import { Navigate, Route, Routes } from "react-router-dom";\n'
            f"{imports}\n\n"
            "export function GeneratedRoutes() {\n  return (\n    <Routes>\n"
            f'      <Route path="/" element={{<Navigate to="{first}" replace />}} />\n'
            f"{login_route}{routes}\n"
            '      <Route path="*" element={<Navigate to="/" replace />} />\n'
            "    </Routes>\n  );\n}\n",
            encoding="utf-8",
        )
        print(f"{app}: {len(pages)} pages définies")


if __name__ == "__main__":
    main()
