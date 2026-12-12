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
CONTENT_FILE = ROOT / "scripts" / "page-content.json"
CONTENT = json.loads(CONTENT_FILE.read_text(encoding="utf-8")) if CONTENT_FILE.exists() else {}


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


def esc(value: str) -> str:
    return safe_text(str(value)).replace("\\", "\\\\").replace('"', '\\"')


def page_source(page: dict) -> str:
    title = esc(page["title"])
    domain = esc(page["domain"])
    folder = page["folder"]
    component = page["component"]
    config = CONTENT.get(folder, {})
    description = esc(config.get("description", "Gerez les informations et les actions de ce module depuis un espace clair et structure."))

    imports = ["StandardPage", "StatCard"]
    blocks: list[str] = []

    hero = config.get("hero")
    if hero:
        imports.append("HeroCard")
        blocks.append(
            '<HeroCard\n'
            f'          label="{esc(hero["label"])}"\n'
            f'          value="{esc(hero["value"])}"\n'
            f'          hint="{esc(hero.get("hint", ""))}"\n'
            f'          icon="{esc(hero.get("icon", "school"))}"\n'
            '        />'
        )

    stats = config.get("stats", [
        {"label": "Elements", "value": "0", "icon": "data_object"},
        {"label": "En attente", "value": "0", "icon": "schedule", "tone": "gold"},
        {"label": "Alertes", "value": "0", "icon": "notifications", "tone": "coral"},
    ])
    stat_lines = "\n".join(
        f'          <StatCard label="{esc(s["label"])}" value="{esc(s["value"])}"'
        f' icon="{esc(s.get("icon", "data_object"))}"'
        + (f' tone="{esc(s["tone"])}"' if s.get("tone") else "")
        + " />"
        for s in stats
    )
    blocks.append(f'      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">\n{stat_lines}\n      </div>')

    action = config.get("action")
    if action or not config.get("items"):
        imports.append("Button")
    if not config.get("items"):
        imports.append("EmptyState")
    if action:
        imports.append("ActionCard")
        blocks.append(
            '<ActionCard\n'
            f'          badge="{esc(action.get("badge", ""))}"\n'
            f'          title="{esc(action["title"])}"\n'
            f'          description="{esc(action.get("description", ""))}"\n'
            f'          icon="{esc(action.get("icon", "arrow_forward"))}"\n'
            f'          action={{<Button variant="dark" size="sm">{esc(action.get("button", "Ouvrir"))}</Button>}}\n'
            '        />'
        )

    items = config.get("items")
    if items:
        imports.append("ListCard")
        item_lines = "\n".join(
            f'          <ListCard title="{esc(i["title"])}" subtitle="{esc(i.get("subtitle", ""))}"'
            f' meta="{esc(i.get("meta", ""))}" indicator="{esc(i.get("indicator", ""))}" />'
            for i in items
        )
        blocks.append(f'      <div className="mt-6 space-y-3">\n{item_lines}\n      </div>')
    else:
        blocks.append(
            '      <div className="mt-6">\n'
            '        <EmptyState\n'
            '          icon={<span className="material-symbols-outlined">cloud_upload</span>}\n'
            '          title="Pret a etre connecte"\n'
            '          description="Les donnees proviendront des endpoints backend via le client API."\n'
            '          action={<Button variant="gold" icon="add">Nouvelle action</Button>}\n'
            '        />\n'
            '      </div>'
        )

    import_line = "import { " + ", ".join(dict.fromkeys(imports)) + ' } from "@university/ui";'
    body = "\n".join(f'      {b}' if b.startswith("<") else b for b in blocks)
    return (
        f'/* Page definie dans le projet — reference visuelle: references/stitch/{folder}/screen.png */\n'
        f'{import_line}\n\n'
        f'export default function {component}() {{\n'
        '  return (\n'
        f'    <StandardPage title="{title}" domain="{domain}" description="{description}">\n'
        f'{body}\n'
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
