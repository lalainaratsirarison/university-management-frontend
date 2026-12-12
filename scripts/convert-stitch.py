"""Convertit les exports Stitch en composants React selon le classement UniPortail.

Statuts :
  page          -> écran complet routé (admin / étudiant / enseignant / étudiant-mobile)
  modal-form    -> formulaire contextuel (19 modales, catégorie A)
  modal-utility -> import/export/filtres (catégorie B)
  modal-detail  -> détails & confirmations (catégorie C)
  catalog       -> design system / états / animations (4 références)
  deferred      -> superadmin (5, non utilisé dans ce projet)

Le nom du dossier Stitch reste l'identifiant de la page.
"""

import json
import os
import re
import shutil
import time
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = Path(r"E:\projet_perso\gestion_ecole\templates\stitch_plateforme_de_gestion")
APPS = ("admin-web", "student-web", "teacher-web", "student-mobile-web")

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}
BOOLEAN = {
    "disabled", "checked", "selected", "multiple", "hidden", "required", "readonly", "autofocus",
    "novalidate", "ismap", "loop", "muted", "autoplay", "controls", "open", "default",
}
NUMERIC = {
    "rows", "cols", "tabIndex", "colSpan", "rowSpan", "maxLength", "size", "width", "height",
    "strokeWidth", "strokeOpacity", "opacity", "span", "start", "offset",
}
SVG_TAGS = {
    "lineargradient": "linearGradient", "radialgradient": "radialGradient",
    "clippath": "clipPath", "textpath": "textPath", "fegaussianblur": "feGaussianBlur",
    "fedropshadow": "feDropShadow", "femerge": "feMerge", "femergenode": "feMergeNode",
    "fecolormatrix": "feColorMatrix", "feblend": "feBlend", "fecomposite": "feComposite",
    "pattern": "pattern", "mask": "mask", "filter": "filter",
}
RENAME = {
    "class": "className", "for": "htmlFor", "tabindex": "tabIndex", "colspan": "colSpan",
    "rowspan": "rowSpan", "cellpadding": "cellPadding", "cellspacing": "cellSpacing",
    "maxlength": "maxLength", "readonly": "readOnly", "autocomplete": "autoComplete",
    "autofocus": "autoFocus", "novalidate": "noValidate", "enctype": "encType",
    "accept-charset": "acceptCharset", "accesskey": "accessKey", "contenteditable": "contentEditable",
    "spellcheck": "spellCheck", "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin", "stroke-dasharray": "strokeDasharray",
    "fill-rule": "fillRule", "clip-rule": "clipRule", "stop-color": "stopColor",
    "stop-opacity": "stopOpacity", "viewbox": "viewBox", "preserveaspectratio": "preserveAspectRatio",
    "attributename": "attributeName", "attributetype": "attributeType", "basefrequency": "baseFrequency",
    "calcmode": "calcMode", "keypoints": "keyPoints", "keysplines": "keySplines", "keytimes": "keyTimes",
    "gradientunits": "gradientUnits", "gradienttransform": "gradientTransform",
    "patternunits": "patternUnits", "patterncontentunits": "patternContentUnits",
    "markerwidth": "markerWidth", "markerheight": "markerHeight", "refx": "refX", "refy": "refY",
    "maskunit": "maskUnits", "filterunits": "filterUnits", "clippathunits": "clipPathUnits",
}

MODAL_A = {
    "uniportail_nouvel_utilisateur_modale",
    "uniportail_nouvelle_inscription_tudiante_modale",
    "uniportail_nouvelle_annonce_modale",
    "uniportail_planifier_un_cours_ou_un_examen_modale",
    "uniportail_nouvelle_valuation_modale",
    "uniportail_saisir_ou_modifier_des_notes_modale",
    "uniportail_demander_un_document_modale",
    "uniportail_d_poser_un_justificatif_modale",
    "uniportail_paiement_des_frais_modale",
}
MODAL_B = {
    "uniportail_importer_des_notes_modale",
    "uniportail_exporter_des_donn_es_modale",
    "uniportail_filtre_avanc_modale",
}
CATALOG_MERGED = {
    # Les deux exports d'animation de chargement forment une seule référence.
    "uniportail_animations_de_chargement_tats_dynamiques_2": "uniportail_animations_de_chargement_tats_dynamiques_1",
}
CATALOG_NAMES = {
    "uniportail_composants_variants": "ComposantsVariantsCatalog",
    "uniportail_tats_vides_alertes_messages_syst_me": "EtatsVidesAlertesMessagesCatalog",
    "uniportail_animations_d_entr_e_transitions_gsap_style": "AnimationsEntreeTransitionsCatalog",
    "uniportail_animations_de_chargement_tats_dynamiques_1": "AnimationsChargementEtatsDynamiquesCatalog",
}


def remove_tree(path: Path) -> None:
    """Suppression tolérante aux verrous Windows / HMR Vite."""
    if not path.exists():
        return
    for _ in range(6):
        try:
            shutil.rmtree(path)
            return
        except OSError:
            for root, dirs, files in os.walk(path, topdown=False):
                for name in files:
                    try:
                        (Path(root) / name).unlink()
                    except OSError:
                        pass
                for name in dirs:
                    try:
                        (Path(root) / name).rmdir()
                    except OSError:
                        pass
            time.sleep(0.15)


def js_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


class Node:
    def __init__(self, tag: str, attrs: dict[str, str] | None = None, text: str = ""):
        self.tag = tag
        self.attrs = attrs or {}
        self.text = text
        self.children: list[Node] = []


class BodyParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, {k: (v or "") for k, v in attrs})
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1].children.append(Node(tag, {k: (v or "") for k, v in attrs}))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        if data.strip():
            self.stack[-1].children.append(Node("#text", text=data))


def style_object(value: str) -> str:
    pairs = []
    for declaration in value.split(";"):
        if ":" not in declaration:
            continue
        key, raw = declaration.split(":", 1)
        key, raw = key.strip(), raw.strip()
        if not key or not raw:
            continue
        if not key.startswith("--"):
            parts = key.split("-")
            key = parts[0] + "".join(p.capitalize() for p in parts[1:])
        pairs.append(f"{js_string(key)}: {js_string(raw)}")
    return "style={{" + ", ".join(pairs) + "}}"


def attrs_jsx(attrs: dict[str, str]) -> str:
    out = []
    for key, value in attrs.items():
        if key.startswith("on") or value.lower().startswith("javascript:"):
            continue
        jsx_key = RENAME.get(key, key)
        if key in BOOLEAN or jsx_key in BOOLEAN:
            out.append(jsx_key)
        elif jsx_key == "style":
            out.append(style_object(value))
        elif jsx_key in NUMERIC and re.fullmatch(r"-?\d+(?:\.\d+)?", value):
            out.append(f"{jsx_key}={{{value}}}")
        else:
            out.append(f"{jsx_key}={js_string(value)}")
    return (" " + " ".join(out)) if out else ""


def text_jsx(text: str) -> str:
    if any(c in text for c in "{}<>") or "\n" in text:
        return "{" + js_string(text.strip() or text) + "}"
    return text


def emit(node: Node, indent: int = 0) -> str:
    pad = "  " * indent
    if node.tag == "#text":
        return pad + text_jsx(node.text)
    if node.tag == "style":
        content = "".join(c.text for c in node.children if c.tag == "#text")
        return pad + f"<style dangerouslySetInnerHTML={{{{ __html: {js_string(content)} }}}} />"
    tag = SVG_TAGS.get(node.tag, node.tag)
    attrs = attrs_jsx(node.attrs)
    if node.tag in VOID:
        return f"{pad}<{tag}{attrs} />"
    children = "\n".join(emit(c, indent + 1) for c in node.children)
    if not children:
        return f"{pad}<{tag}{attrs}></{tag}>"
    return f"{pad}<{tag}{attrs}>\n{children}\n{pad}</{tag}>"


def component_name(folder: str) -> str:
    if folder in CATALOG_NAMES:
        return CATALOG_NAMES[folder]
    name = re.sub(r"^uniportail_", "", folder)
    parts = [p for p in name.split("_") if p]
    result = "".join(p[:1].upper() + p[1:] for p in parts)
    result = re.sub(r"[^A-Za-z0-9]", "", result)
    if not result or result[0].isdigit():
        result = "P" + result
    return result + "Component"


def status_of(folder: str) -> str:
    if folder in CATALOG_MERGED or folder == "menu_lateral" or "superadmin" in folder:
        return "deferred"
    if folder in CATALOG_NAMES:
        return "catalog"
    if folder in MODAL_A:
        return "modal-form"
    if folder in MODAL_B:
        return "modal-utility"
    if "modale" in folder:
        return "modal-detail"
    return "page"


def app_of(folder: str) -> str:
    if folder.startswith("uniportail_mobile_"):
        return "student-mobile-web"
    if "_ens_" in folder:
        return "teacher-web"
    if "_etu_" in folder or any(k in folder for k in (
        "assiduit_de_l_tudiant", "documents_administratifs_de_l_tudiant",
        "notes_examens_r_sultats", "emploi_du_temps_cours", "relev_de_notes_d_taill",
    )):
        return "student-web"
    return "admin-web"


def domain_of(folder: str) -> str:
    rules = [
        ("auth", ("connexion", "mot_de_passe")),
        ("academic", ("acad", "calendrier", "classe", "vague", "groupe", "niveau", "formation", "facult", "curriculum", "programme")),
        ("students", ("tudiant", "inscription", "import_en_masse", "historique")),
        ("teaching", ("enseignant", "enseignement", "mati_res", "valuation", "jury", "note")),
        ("scheduling", ("emploi_du_temps", "cr_neau", "disponibilit", "salle", "occurrence", "publication")),
        ("attendance", ("pr_sence", "assiduit", "justificatif", "appel", "alerte")),
        ("examination", ("examen", "convocation", "surveillance", "relev", "bulletin")),
        ("finance", ("paiement", "frais", "tarif", "facture")),
        ("documents", ("document",)),
        ("communication", ("annonce", "messagerie", "notification")),
        ("analytics", ("tableau_de_bord", "statistique")),
        ("administration", ("param", "feature_flags", "job", "maintenance", "workflow", "r_tention", "num_rotation", "compte_utilisateur", "permission", "session", "journal", "r_f_rentiel")),
    ]
    for domain, keywords in rules:
        if any(k in folder for k in keywords):
            return domain
    return "general"


def title_of(html: str, folder: str) -> str:
    m = re.search(r"<title>(.*?)</title>", html, re.S | re.I)
    title = re.sub(r"\s+", " ", m.group(1)).strip() if m else folder
    return re.sub(r"\s*—\s*UniPortail.*$", "", title)


def library_dir(status: str) -> Path | None:
    return {
        "modal-form": ROOT / "packages/ui/src/modals/forms",
        "modal-utility": ROOT / "packages/ui/src/modals/utility",
        "modal-detail": ROOT / "packages/ui/src/modals/details",
        "catalog": ROOT / "packages/ui/src/catalog",
    }.get(status)


def main() -> None:
    generated: dict[str, list[dict]] = {app: [] for app in APPS}
    libraries: dict[str, list[dict]] = {k: [] for k in ("modal-form", "modal-utility", "modal-detail", "catalog")}
    skipped: list[str] = []

    # Nettoyage des anciens fichiers générés
    for app in APPS:
        pages_root = ROOT / "apps" / app / "src" / "pages"
        if pages_root.exists():
            for child in pages_root.iterdir():
                if child.is_dir():
                    remove_tree(child)
    for lib in (ROOT / "packages/ui/src/modals", ROOT / "packages/ui/src/catalog", ROOT / "packages/ui/src/mobile"):
        remove_tree(lib)

    for folder_dir in sorted(TEMPLATES.iterdir()):
        if not folder_dir.is_dir():
            continue
        source = folder_dir / "code.html"
        if not source.exists():
            continue
        folder = folder_dir.name
        html = source.read_text(encoding="utf-8", errors="ignore")
        body = re.search(r"<body[^>]*>(.*)</body>", html, re.S | re.I)
        if not body:
            continue

        status = status_of(folder)
        if status == "deferred":
            skipped.append(folder)
            continue

        inner = re.sub(r"<script\b[^>]*>.*?</script>", "", body.group(1), flags=re.S | re.I)
        inner = re.sub(r"<!--.*?-->", "", inner, flags=re.S)
        parser = BodyParser()
        parser.feed(inner)

        # Les pages desktop utilisent le menu latéral officiel (template menu_lateral)
        # au lieu de la sidebar propre à chaque export Stitch.
        app_for_page = app_of(folder)
        use_sidebar = status == "page" and app_for_page != "student-mobile-web"
        children: list[Node] = []
        inserted_sidebar = False
        for child in parser.root.children:
            css_class = child.attrs.get("class", "")
            if (
                use_sidebar
                and child.tag == "aside"
                and "fixed" in css_class
                and ("w-20" in css_class or "w-16" in css_class)
            ):
                children.append(Node("#sidebar"))
                inserted_sidebar = True
            else:
                children.append(child)
        jsx_lines = []
        for child in children:
            if child.tag == "#sidebar":
                active = "calendar" if "scheduling" in domain_of(folder) else (
                    "messaging" if domain_of(folder) == "communication" else "dashboard"
                )
                jsx_lines.append(f'    <Sidebar active="{active}" />')
            else:
                jsx_lines.append(emit(child, 2))
        jsx = "\n".join(jsx_lines)

        name = component_name(folder)
        import_line = 'import { Sidebar } from "@university/ui";\n' if inserted_sidebar else ""
        content = (
            f"/* Généré depuis templates/stitch_plateforme_de_gestion/{folder}/code.html — {status}. */\n"
            f"{import_line}"
            f"export default function {name}() {{\n  return (\n    <>\n{jsx}\n    </>\n  );\n}}\n"
        )

        lib = library_dir(status)
        if lib is not None:
            target = lib / folder
            target.mkdir(parents=True, exist_ok=True)
            (target / "index.tsx").write_text(content, encoding="utf-8")
            libraries[status].append({"folder": folder, "component": name})
            continue

        app = app_of(folder)
        domain = domain_of(folder)
        target = ROOT / "apps" / app / "src" / "pages" / domain / folder
        target.mkdir(parents=True, exist_ok=True)
        (target / "index.tsx").write_text(content, encoding="utf-8")
        generated[app].append({
            "folder": folder,
            "component": name,
            "domain": domain,
            "title": title_of(html, folder),
            "status": status,
            "route": "/p/" + folder,
        })

    # Index des catalogues et modales
    for status, items in libraries.items():
        lib = library_dir(status)
        exports = "\n".join(
            f'export {{ default as {p["component"]} }} from "./{p["folder"]}";' for p in items
        )
        (lib / "index.ts").write_text(
            f"// Généré par scripts/convert-stitch.py — {status} ({len(items)})\n{exports}\n",
            encoding="utf-8",
        )
    (ROOT / "packages/ui/src/modals/index.ts").write_text(
        'export * from "./forms";\nexport * from "./utility";\nexport * from "./details";\n',
        encoding="utf-8",
    )

    for app in APPS:
        pages = generated[app]
        pages_root = ROOT / "apps" / app / "src" / "pages"
        (pages_root / "manifest.ts").write_text(
            "// Généré par scripts/convert-stitch.py\nexport const pages = "
            + json.dumps(pages, ensure_ascii=False, indent=2) + " as const;\n",
            encoding="utf-8",
        )
        imports = "\n".join(f'import {p["component"]} from "./{p["domain"]}/{p["folder"]}";' for p in pages)
        routes = "\n".join(
            f'      <Route path="{p["route"]}" element={{<{p["component"]} />}} />' for p in pages
        )
        login = next((p for p in pages if p["folder"] == "uniportail_connexion"), None)
        login_route = f'      <Route path="/login" element={{<{login["component"]} />}} />\n' if login else ""
        first = pages[0]["route"] if pages else "/"
        (pages_root / "routes.generated.tsx").write_text(
            "// Généré par scripts/convert-stitch.py\n"
            'import { Navigate, Route, Routes } from "react-router-dom";\n'
            f"{imports}\n\n"
            "export function GeneratedRoutes() {\n  return (\n    <Routes>\n"
            f'      <Route path="/" element={{<Navigate to="{first}" replace />}} />\n'
            f"{login_route}{routes}\n"
            '      <Route path="*" element={<Navigate to="/" replace />} />\n'
            "    </Routes>\n  );\n}\n",
            encoding="utf-8",
        )
        (ROOT / "apps" / app / "src" / "App.tsx").write_text(
            'import { GeneratedRoutes } from "./pages/routes.generated";\n\n'
            "export default function App() {\n  return <GeneratedRoutes />;\n}\n",
            encoding="utf-8",
        )
        print(f"{app}: {len(pages)} pages")

    for status, items in libraries.items():
        print(f"{status}: {len(items)} composants")
    print(f"deferred: {len(skipped)} (superadmin + animation fusionnée)")


if __name__ == "__main__":
    main()
