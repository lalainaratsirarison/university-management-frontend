"""Convertit les exports Stitch (code.html) en composants React.

Source : templates/stitch_plateforme_de_gestion/<dossier>/code.html
Cible  : apps/<app>/src/pages/<dossier>/index.tsx

Le nom du dossier est conservé comme identifiant de page.
"""

import json
import re
from html.parser import HTMLParser
from pathlib import Path


def js_string(value: str) -> str:
    """Chaîne JS avec caractères unicode conservés (pas de \\u00e9 littéraux)."""
    return json.dumps(value, ensure_ascii=False)


ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = Path(r"E:\projet_perso\gestion_ecole\templates\stitch_plateforme_de_gestion")
APPS = ("admin-web", "student-web", "teacher-web")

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
    "calcmode": "calcMode", "keyoints": "keyPoints", "keysplines": "keySplines", "keytimes": "keyTimes",
    "gradientunits": "gradientUnits", "gradienttransform": "gradientTransform",
    "patternunits": "patternUnits", "patterncontentunits": "patternContentUnits",
    "markerwidth": "markerWidth", "markerheight": "markerHeight", "refx": "refX", "refy": "refY",
    "maskunit": "maskUnits", "filterunits": "filterUnits", "clippathunits": "clipPathUnits",
}


class Node:
    def __init__(self, tag: str, attrs: dict[str, str | None] | None = None, text: str = ""):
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
        key = key.strip()
        raw = raw.strip()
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
        # Les gestionnaires inline (onclick="...") sont orphelins depuis la
        # suppression des <script> : on les retire pour rester compilable.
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
    tag = SVG_TAGS.get(node.tag, node.tag)
    if node.tag == "style":
        content = "".join(c.text for c in node.children if c.tag == "#text")
        return pad + f"<style dangerouslySetInnerHTML={{{{ __html: {js_string(content)} }}}} />"
    attrs = attrs_jsx(node.attrs)
    if node.tag in VOID:
        return f"{pad}<{tag}{attrs} />"
    children = "\n".join(emit(c, indent + 1) for c in node.children)
    if not children:
        return f"{pad}<{tag}{attrs}></{tag}>"
    return f"{pad}<{tag}{attrs}>\n{children}\n{pad}</{tag}>"


def component_name(folder: str) -> str:
    name = re.sub(r"^uniportail_", "", folder)
    parts = [p for p in name.split("_") if p]
    result = "".join(p[:1].upper() + p[1:] for p in parts)
    result = re.sub(r"[^A-Za-z0-9]", "", result)
    if not result or result[0].isdigit():
        result = "P" + result
    return result + "Page"


def classify(folder: str) -> str:
    if "_ens_" in folder:
        return "teacher-web"
    if "_etu_" in folder or folder.startswith("uniportail_mobile_"):
        return "student-web"
    if any(k in folder for k in (
        "assiduit_de_l_tudiant", "documents_administratifs_de_l_tudiant",
        "notes_examens_r_sultats", "emploi_du_temps_cours", "relev_de_notes_d_taill",
    )):
        return "student-web"
    return "admin-web"


def title_of(html: str, folder: str) -> str:
    m = re.search(r"<title>(.*?)</title>", html, re.S | re.I)
    title = re.sub(r"\s+", " ", m.group(1)).strip() if m else folder
    return re.sub(r"\s*—\s*UniPortail.*$", "", title)


def route_of(folder: str) -> str:
    return "/p/" + folder


def main() -> None:
    generated: dict[str, list[dict]] = {app: [] for app in APPS}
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
        inner = re.sub(r"<script\b[^>]*>.*?</script>", "", body.group(1), flags=re.S | re.I)
        inner = re.sub(r"<!--.*?-->", "", inner, flags=re.S)
        parser = BodyParser()
        parser.feed(inner)
        jsx = "\n".join(emit(c, 2) for c in parser.root.children)

        app = classify(folder)
        name = component_name(folder)
        target_dir = ROOT / "apps" / app / "src" / "pages" / folder
        target_dir.mkdir(parents=True, exist_ok=True)
        (target_dir / "index.tsx").write_text(
            "/* Généré depuis "
            f"templates/stitch_plateforme_de_gestion/{folder}/code.html — ne pas éditer à la main. */\n"
            f"export default function {name}() {{\n  return (\n    <div className=\"stitch-page min-h-screen\">\n{jsx}\n    </div>\n  );\n}}\n",
            encoding="utf-8",
        )
        generated[app].append({
            "folder": folder,
            "component": name,
            "title": title_of(html, folder),
            "route": route_of(folder),
        })

    for app in APPS:
        pages = generated[app]
        pages_dir = ROOT / "apps" / app / "src" / "pages"
        manifest = "// Généré par scripts/convert-stitch.py\nexport const pages = " + json.dumps(pages, ensure_ascii=False, indent=2) + " as const;\n"
        (pages_dir / "manifest.ts").write_text(manifest, encoding="utf-8")

        imports = "\n".join(
            f'import {p["component"]} from "./{p["folder"]}";' for p in pages
        )
        routes = "\n".join(
            f'      <Route path="{p["route"]}" element={{<{p["component"]} />}} />' for p in pages
        )
        login = next((p for p in pages if p["folder"] in ("uniportail_connexion", "uniportail_mobile_connexion")), None)
        login_route = f'      <Route path="/login" element={{<{login["component"]} />}} />\n' if login else ""
        first = pages[0]["route"] if pages else "/"
        routes_file = (
            "// Généré par scripts/convert-stitch.py\n"
            'import { Navigate, Route, Routes } from "react-router-dom";\n'
            f"{imports}\n\n"
            "export function GeneratedRoutes() {\n  return (\n    <Routes>\n"
            f'      <Route path="/" element={{<Navigate to="{first}" replace />}} />\n'
            f"{login_route}{routes}\n"
            '      <Route path="*" element={<Navigate to="/" replace />} />\n'
            "    </Routes>\n  );\n}\n"
        )
        (pages_dir / "routes.generated.tsx").write_text(routes_file, encoding="utf-8")
        (ROOT / "apps" / app / "src" / "App.tsx").write_text(
            'import { GeneratedRoutes } from "./pages/routes.generated";\n\n'
            "export default function App() {\n  return <GeneratedRoutes />;\n}\n",
            encoding="utf-8",
        )
        print(f"{app}: {len(pages)} pages")


if __name__ == "__main__":
    main()
