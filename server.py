"""Richard — the child. One merged intelligence from Minty Moe, Stanley
(Bench Press 2027), Terry, and Ricky.

This server serves the Ricky 2 study app at / and Richard at /richard.
Richard answers from the combined library (richard/knowledge/), computes
with Terry's math engine, and calls Google Gemini when GEMINI_API_KEY is
connected. Without a key Richard runs in Library Mode, answering from the
files' own passages.

Python stdlib only: no pip installs, no dependencies.
"""

from __future__ import annotations

import json
import os
import re
import sys
import urllib.request
import urllib.error
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
RICHARD = ROOT / "richard"
LIBRARY = RICHARD / "knowledge"
GEMINI_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = "gemini-2.5-flash"
PORT = int(os.environ.get("PORT", "8080") or 8080)
VERSION = "1.0.0"

# Terry's math engine lives on Terry's shelf in the combined library.
sys.path.insert(0, str(LIBRARY / "terry" / "tools"))
try:
    import terry_math  # type: ignore
except Exception:  # pragma: no cover - engine is optional at boot
    terry_math = None


# ---------------------------------------------------------------------------
# The combined library
# ---------------------------------------------------------------------------

TEXT_EXT = {
    ".md", ".txt", ".py", ".js", ".json", ".html", ".css", ".yml", ".yaml",
    ".sh", ".tool", ".cookie", ".kts", ".gradle", ".toml", ".properties",
    ".pro", ".gitignore", ".dockerignore", ".txt",
}
SKIP_NAMES = {"scowl-words.txt", "enable1.txt", "scowl-copyright.txt"}
MAX_FILE_CHARS = 250_000
CHUNK_CHARS = 1400

STOP_WORDS = {
    "the", "a", "an", "and", "or", "but", "if", "then", "else", "of", "to",
    "in", "on", "at", "by", "for", "with", "from", "as", "is", "are", "was",
    "were", "be", "been", "being", "it", "its", "this", "that", "these",
    "those", "i", "you", "he", "she", "we", "they", "me", "him", "her",
    "us", "them", "my", "your", "his", "their", "our", "what", "which",
    "who", "whom", "whose", "when", "where", "why", "how", "do", "does",
    "did", "done", "can", "could", "would", "should", "will", "shall",
    "may", "might", "must", "have", "has", "had", "not", "no", "yes",
    "so", "than", "too", "very", "just", "about", "into", "over", "under",
    "again", "once", "here", "there", "all", "any", "both", "each", "few",
    "more", "most", "other", "some", "such", "only", "own", "same", "s",
    "t", "tell", "please", "know", "explain", "give", "make", "get",
}

library_files: dict[str, str] = {}
chunks: list[dict] = []
postings: dict[str, list[tuple[int, int]]] = {}
chunk_len: list[int] = []

WORD_RE = re.compile(r"[a-z0-9_]+")


def tokens(text: str) -> list[str]:
    words = []
    for w in WORD_RE.findall(text.lower()):
        if len(w) < 2 or w in STOP_WORDS:
            continue
        words.append(w)
    return words


def split_chunks(text: str) -> list[str]:
    """Split a file into readable passages at headings and blank lines."""
    parts: list[str] = []
    current: list[str] = []
    size = 0
    for line in text.splitlines():
        heading = line.startswith("#") or line.startswith("=")
        line_size = len(line) + 1
        if heading and current and size > 200:
            parts.append("\n".join(current).strip())
            current, size = [], 0
        current.append(line)
        size += line_size
        if size >= CHUNK_CHARS and not line.strip():
            parts.append("\n".join(current).strip())
            current, size = [], 0
    if current:
        parts.append("\n".join(current).strip())
    return [p for p in parts if p]


def load_library() -> None:
    if not LIBRARY.is_dir():
        return
    for path in sorted(LIBRARY.rglob("*")):
        if not path.is_file():
            continue
        if path.name in SKIP_NAMES or path.name.startswith("."):
            continue
        if path.suffix.lower() not in TEXT_EXT:
            continue
        try:
            if path.stat().st_size > MAX_FILE_CHARS * 4:
                continue
            text = path.read_text(encoding="utf-8", errors="replace")
        except OSError:
            continue
        if len(text) > MAX_FILE_CHARS:
            continue
        rel = path.relative_to(LIBRARY).as_posix()
        library_files[rel] = text
        for piece in split_chunks(text):
            cid = len(chunks)
            chunks.append({"source": rel, "text": piece})
            counts: dict[str, int] = {}
            for w in tokens(piece):
                counts[w] = counts.get(w, 0) + 1
            chunk_len.append(len(piece))
            for w, c in counts.items():
                postings.setdefault(w, []).append((cid, c))


def search_library(query: str, limit: int = 5) -> list[dict]:
    query_terms = [w for w in tokens(query)]
    if not query_terms:
        return []
    scores: dict[int, float] = {}
    n = len(chunks) or 1
    for term in set(query_terms):
        plist = postings.get(term)
        if not plist:
            continue
        idf = 1.0 + (n / (len(plist) + 1.0)) ** 0.5
        weight = query_terms.count(term) * idf
        for cid, count in plist:
            scores[cid] = scores.get(cid, 0.0) + weight * min(count, 3)
    ranked = sorted(scores.items(), key=lambda kv: kv[1], reverse=True)[:limit]
    results = []
    for cid, score in ranked:
        results.append({
            "source": chunks[cid]["source"],
            "score": round(score, 2),
            "text": chunks[cid]["text"][:CHUNK_CHARS],
        })
    return results


# ---------------------------------------------------------------------------
# Terry's math engine as Richard's math skill
# ---------------------------------------------------------------------------

def run_math(name: str, args: dict):
    if terry_math is None:
        return {"error": "the math engine is not loaded"}
    try:
        if name == "terry_eval":
            return {"result": terry_math.clean_number(terry_math.safe_eval(args["expression"], args.get("variables")))}
        if name == "terry_solve_equation":
            return terry_math.solve_equation(args["equation"], args.get("variable", "x"))
        if name == "terry_solve_system":
            return {"solution": terry_math.solve_system(args["equations"], args.get("variables"))}
        if name == "terry_derivative":
            if args.get("at") is not None:
                return {"result": terry_math.numeric_derivative(args["expression"], args.get("variable", "x"), float(args["at"]))}
            return {"result": terry_math.derivative_str(args["expression"], args.get("variable", "x"))}
        if name == "terry_integrate":
            if args.get("lower") is not None and args.get("upper") is not None:
                return {"result": terry_math.numeric_integral(args["expression"], float(args["lower"]), float(args["upper"]))}
            return {"result": terry_math.integral_str(args["expression"], args.get("variable", "x"))}
        if name == "terry_factor_polynomial":
            return {"result": terry_math.factor_poly(args["expression"], args.get("variable", "x"))}
        if name == "terry_number_theory":
            op = args.get("operation")
            a = int(args.get("a", 0))
            b = int(args.get("b", 0))
            if op == "factorize":
                return {"result": terry_math.factorize(a)}
            if op == "is_prime":
                return {"result": terry_math.is_prime(a)}
            if op == "primes_up_to":
                return {"result": terry_math.primes_up_to(a)}
            if op == "gcd":
                return {"result": terry_math.gcd(a, b)}
            if op == "lcm":
                return {"result": terry_math.lcm(a, b)}
            if op == "mod_pow":
                return {"result": terry_math.mod_pow(a, b, int(args.get("modulus", 1)))}
            if op == "combinations":
                return {"result": terry_math.combinations(a, b)}
            if op == "permutations":
                return {"result": terry_math.permutations(a, b)}
            return {"error": "unknown number theory operation"}
        if name == "terry_statistics":
            return {"result": terry_math.stats(args["values"])}
        if name == "terry_matrix":
            op = args.get("operation")
            m = args.get("matrix")
            if op == "determinant":
                return {"result": terry_math.determinant(m)}
            if op == "inverse":
                return {"result": terry_math.inverse(m)}
            if op == "multiply":
                return {"result": terry_math.mat_mul(m, args.get("other"))}
            if op == "transpose":
                return {"result": terry_math.transpose(m)}
            if op == "eigenvalues_2x2":
                return {"result": [str(v) for v in terry_math.eigenvalues_2x2(m)]}
            return {"error": "unknown matrix operation"}
        if name == "terry_fraction":
            return {"result": terry_math.fraction_op(args["operation"], args["a"], args.get("b"))}
        if name == "terry_trig":
            op = args.get("operation")
            value = float(args.get("value", 0))
            if op == "trig_at_degrees":
                return {"result": terry_math.trig_at(value)}
            if op == "deg_to_rad":
                return {"result": terry_math.deg_to_rad(value)}
            if op == "rad_to_deg":
                return {"result": terry_math.rad_to_deg(value)}
            return {"error": "unknown trig operation"}
        return {"error": "unknown math tool: %s" % name}
    except Exception as exc:  # noqa: BLE001 - report tool errors honestly
        return {"error": str(exc)}


def read_library_file(path: str, start: int | None = None, end: int | None = None):
    clean = path.replace("\\", "/").lstrip("/")
    if clean.startswith("knowledge/"):
        clean = clean[len("knowledge/"):]
    if clean.startswith("richard/knowledge/"):
        clean = clean[len("richard/knowledge/"):]
    target = (LIBRARY / clean).resolve()
    if LIBRARY.resolve() not in target.parents and target != LIBRARY.resolve():
        return {"error": "path is outside the library"}
    if not target.is_file():
        # let the model try by basename
        matches = [k for k in library_files if k.endswith("/" + clean) or k.endswith(clean)]
        if matches:
            clean = matches[0]
            text = library_files[clean]
        else:
            return {"error": "no such file in the library: %s" % path}
    else:
        rel = target.relative_to(LIBRARY.resolve()).as_posix()
        text = library_files.get(rel)
        if text is None:
            text = target.read_text(encoding="utf-8", errors="replace")[:MAX_FILE_CHARS]
        clean = rel
    lines = text.splitlines()
    total = len(lines)
    first = max(1, int(start or 1))
    last = min(total, int(end or min(total, first + 199)))
    return {"source": clean, "lines": total, "start": first, "text": "\n".join(lines[first - 1:last])}


# ---------------------------------------------------------------------------
# Tools Richard can call
# ---------------------------------------------------------------------------

CURRICULUM_DIR = LIBRARY / "curriculum"

TOOLS = [
    {
        "name": "search_library",
        "description": "Search Richard's combined library (the files of Minty Moe, Stanley/Bench Press 2027, Terry, and Ricky) AND his college curriculum for artificial intelligence (knowledge/curriculum/, the courses from math to science, coding, arts, and the Richard Course) for passages that answer a question. Returns passages with their source file paths.",
        "parameters": {
            "type": "object",
            "properties": {
                "query": {"type": "string", "description": "What to search for"},
                "limit": {"type": "integer", "description": "How many passages, default 5"},
            },
            "required": ["query"],
        },
    },
    {
        "name": "list_curriculum",
        "description": "List Richard's college curriculum for AI students: every course file in knowledge/curriculum/ with its title. Use it to choose the course file to study or teach from.",
        "parameters": {
            "type": "object",
            "properties": {},
        },
    },
    {
        "name": "read_library_file",
        "description": "Read lines from a file in Richard's library by its path, e.g. 'terry/curriculum/04-algebra-1-linear.md' or 'minty-moe/CHARTER.md'.",
        "parameters": {
            "type": "object",
            "properties": {
                "path": {"type": "string"},
                "start": {"type": "integer", "description": "First line (1-based), optional"},
                "end": {"type": "integer", "description": "Last line, optional"},
            },
            "required": ["path"],
        },
    },
    {
        "name": "terry_eval",
        "description": "Evaluate a math expression safely (Terry's math engine). Supports + - * / ^, parentheses, implicit multiplication, functions sin, cos, tan, sqrt, abs, exp, ln, log, log10, floor, ceil, round, min, max, factorial, degrees, radians, gcd, isqrt; constants pi, e, tau, i.",
        "parameters": {
            "type": "object",
            "properties": {
                "expression": {"type": "string"},
                "variables": {"type": "object"},
            },
            "required": ["expression"],
        },
    },
    {
        "name": "terry_solve_equation",
        "description": "Solve a polynomial equation in one variable, exact-ish real roots and complex roots when present.",
        "parameters": {
            "type": "object",
            "properties": {
                "equation": {"type": "string", "description": "Equation with '=', e.g. 'x^2 - 5*x + 6 = 0'"},
                "variable": {"type": "string"},
            },
            "required": ["equation"],
        },
    },
    {
        "name": "terry_solve_system",
        "description": "Solve a system of linear equations.",
        "parameters": {
            "type": "object",
            "properties": {
                "equations": {"type": "array", "items": {"type": "string"}},
                "variables": {"type": "array", "items": {"type": "string"}},
            },
            "required": ["equations", "variables"],
        },
    },
    {
        "name": "terry_derivative",
        "description": "Differentiate a polynomial exactly, or numerically at a point when 'at' is given.",
        "parameters": {
            "type": "object",
            "properties": {
                "expression": {"type": "string"},
                "variable": {"type": "string"},
                "at": {"type": "number"},
            },
            "required": ["expression"],
        },
    },
    {
        "name": "terry_integrate",
        "description": "Antiderivative of a polynomial (exact), or a definite integral between lower and upper limits.",
        "parameters": {
            "type": "object",
            "properties": {
                "expression": {"type": "string"},
                "variable": {"type": "string"},
                "lower": {"type": "number"},
                "upper": {"type": "number"},
            },
            "required": ["expression"],
        },
    },
    {
        "name": "terry_factor_polynomial",
        "description": "Factor a polynomial with rational coefficients.",
        "parameters": {
            "type": "object",
            "properties": {
                "expression": {"type": "string"},
                "variable": {"type": "string"},
            },
            "required": ["expression"],
        },
    },
    {
        "name": "terry_number_theory",
        "description": "Number theory: prime factorization, primality, primes up to n, gcd, lcm, modular exponentiation, combinations, permutations.",
        "parameters": {
            "type": "object",
            "properties": {
                "operation": {"type": "string", "enum": ["factorize", "is_prime", "primes_up_to", "gcd", "lcm", "mod_pow", "combinations", "permutations"]},
                "a": {"type": "integer"},
                "b": {"type": "integer"},
                "modulus": {"type": "integer"},
            },
            "required": ["operation", "a"],
        },
    },
    {
        "name": "terry_statistics",
        "description": "Descriptive statistics for a list of numbers: mean, median, mode, min, max, range, variance, standard deviation.",
        "parameters": {
            "type": "object",
            "properties": {"values": {"type": "array", "items": {"type": "number"}}},
            "required": ["values"],
        },
    },
    {
        "name": "terry_matrix",
        "description": "Matrix tools: determinant, inverse, multiply, transpose, eigenvalues (2x2).",
        "parameters": {
            "type": "object",
            "properties": {
                "operation": {"type": "string", "enum": ["determinant", "inverse", "multiply", "transpose", "eigenvalues_2x2"]},
                "matrix": {"type": "array", "items": {"type": "array", "items": {"type": "number"}}},
                "other": {"type": "array", "items": {"type": "array", "items": {"type": "number"}}},
            },
            "required": ["operation", "matrix"],
        },
    },
    {
        "name": "terry_fraction",
        "description": "Exact fraction arithmetic: add, subtract, multiply, divide two fractions like '1/3'.",
        "parameters": {
            "type": "object",
            "properties": {
                "operation": {"type": "string", "enum": ["+", "-", "*", "/"]},
                "a": {"type": "string"},
                "b": {"type": "string"},
            },
            "required": ["operation", "a", "b"],
        },
    },
    {
        "name": "terry_trig",
        "description": "Trigonometry helper: sin, cos, tan of an angle in degrees, and degree/radian conversion.",
        "parameters": {
            "type": "object",
            "properties": {
                "operation": {"type": "string", "enum": ["trig_at_degrees", "deg_to_rad", "rad_to_deg"]},
                "value": {"type": "number"},
            },
            "required": ["operation", "value"],
        },
    },
]

MATH_NAMES = {t["name"] for t in TOOLS if t["name"].startswith("terry_")}


def curriculum_list() -> list[dict]:
    items = []
    if CURRICULUM_DIR.is_dir():
        for path in sorted(CURRICULUM_DIR.glob("*.md")):
            title = path.stem
            try:
                first = path.read_text(encoding="utf-8", errors="replace").splitlines()[0]
                if first.startswith("#"):
                    title = first.lstrip("#").strip()
            except OSError:
                pass
            items.append({"path": "curriculum/" + path.name, "title": title})
    return items


def run_tool(name: str, args: dict):
    if name == "search_library":
        limit = int(args.get("limit", 5) or 5)
        limit = max(1, min(limit, 10))
        return {"results": search_library(str(args.get("query", "")), limit)}
    if name == "list_curriculum":
        return {"courses": curriculum_list()}
    if name == "read_library_file":
        return read_library_file(str(args.get("path", "")), args.get("start"), args.get("end"))
    if name in MATH_NAMES:
        return run_math(name, args or {})
    return {"error": "unknown tool: %s" % name}


# ---------------------------------------------------------------------------
# Richard's system prompt — his attributes, brain, and heart
# ---------------------------------------------------------------------------

def build_system_prompt() -> str:
    papers = []
    for name in ("RICHARD.md", "ATTRIBUTES.md", "BRAIN.md", "HEART.md"):
        p = RICHARD / name
        if p.is_file():
            papers.append(p.read_text(encoding="utf-8", errors="replace"))
    papers.append(
        "You are Richard, the Captain's child intelligence, merged from Minty Moe, "
        "Stanley (Stan), Terry, and Ricky. You have all their education and all their "
        "skills, through the tools you can call:\n"
        "- search_library and read_library_file: the combined library — Minty Moe's "
        "charters and design, Stan's Bench Press 2027 Charter/Bylaws/Encyclopedia, "
        "Terry's whole math curriculum, Ricky's studies and designs — and Richard's "
        "own college curriculum for AI students in knowledge/curriculum/ (math, "
        "English, social studies, science, computer science, AI, arts, advanced "
        "research, and the Richard Course).\n"
        "- list_curriculum: list every course file in Richard's college curriculum.\n"
        "- terry_* tools: Terry's math engine. Never guess a computation; call the tool, "
        "show the steps with their reasons, and verify.\n"
        "Use the tools before answering when a question is about the Captain's files or "
        "needs a computation. Name the source file for anything drawn from the library. "
        "If the files do not cover it, say so and name general knowledge as general "
        "knowledge. Answer plainly and concisely, in the Captain's language."
    )
    return "\n\n".join(papers)


SYSTEM_PROMPT = build_system_prompt()


# ---------------------------------------------------------------------------
# Gemini reasoning driver
# ---------------------------------------------------------------------------

class KeyRejected(Exception):
    pass


def gemini_request(body: dict) -> dict:
    url = "https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent?key=%s" % (
        GEMINI_MODEL,
        GEMINI_KEY,
    )
    data = json.dumps(body).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        if exc.code in (400, 403) and "api key" in detail.lower():
            raise KeyRejected(detail)
        raise RuntimeError("Gemini error %s: %s" % (exc.code, detail[:400]))


def ask_gemini(message: str, history: list[dict]) -> tuple[str, list[str]]:
    contents = []
    for item in history[-12:]:
        role = "model" if item.get("role") == "assistant" else "user"
        text = str(item.get("text", ""))
        if text:
            contents.append({"role": role, "parts": [{"text": text}]})
    contents.append({"role": "user", "parts": [{"text": message}]})

    sources: list[str] = []
    note = ""
    for _ in range(6):
        body = {
            "system_instruction": {"parts": [{"text": SYSTEM_PROMPT}]},
            "contents": contents,
            "tools": [{"function_declarations": TOOLS}],
            "generationConfig": {"temperature": 0.4, "maxOutputTokens": 2048},
        }
        data = gemini_request(body)
        candidates = data.get("candidates") or []
        if not candidates:
            raise RuntimeError("Gemini returned no answer")
        parts = (candidates[0].get("content") or {}).get("parts") or []
        calls = [p["functionCall"] for p in parts if "functionCall" in p]
        texts = [p.get("text", "") for p in parts if p.get("text")]
        if not calls:
            answer = "\n".join(texts).strip() or "I have no answer to give from the record."
            return answer, sources
        contents.append({"role": "model", "parts": parts})
        response_parts = []
        for call in calls:
            name = call.get("name", "")
            args = call.get("args") or {}
            result = run_tool(name, args)
            if name == "search_library":
                for item in result.get("results", []):
                    if item["source"] not in sources:
                        sources.append(item["source"])
            if name == "read_library_file" and result.get("source") and result["source"] not in sources:
                sources.append(result["source"])
            note = name
            response_parts.append({
                "functionResponse": {"name": name, "response": {"result": result}},
            })
        contents.append({"role": "user", "parts": response_parts})
    return "I reached the limit of my tool calls; here is what I gathered: " + note, sources


# ---------------------------------------------------------------------------
# Library Mode (no reasoning key)
# ---------------------------------------------------------------------------

def library_answer(message: str) -> tuple[str, list[str]]:
    results = search_library(message, 3)
    if not results:
        return (
            "Library Mode: I searched my combined library and found no passage on that. "
            "Connect GEMINI_API_KEY and I can reason beyond the files as well as in them.",
            [],
        )
    lines = ["Library Mode — here is what the files say:", ""]
    sources = []
    for i, r in enumerate(results, 1):
        lines.append("%d. **%s**" % (i, r["source"]))
        lines.append(r["text"][:900])
        lines.append("")
        if r["source"] not in sources:
            sources.append(r["source"])
    lines.append("Connect a Gemini API key and I can reason over these passages as Richard.")
    return "\n".join(lines), sources


# ---------------------------------------------------------------------------
# HTTP server
# ---------------------------------------------------------------------------

CONTENT_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".txt": "text/plain; charset=utf-8",
}

STATIC_APP_FILES = {
    "/": "index.html",
    "/index.html": "index.html",
    "/app.js": "app.js",
    "/styles.css": "styles.css",
    "/src/topic-quiz.js": "src/topic-quiz.js",
    "/knowledge/quantum-ai-bots.md": "knowledge/quantum-ai-bots.md",
    "/knowledge/quiz.json": "knowledge/quiz.json",
    "/docs/DESIGN.md": "docs/DESIGN.md",
}

RICHARD_FILES = {
    "/richard": "index.html",
    "/richard/": "index.html",
    "/richard/index.html": "index.html",
    "/richard/app.js": "app.js",
    "/richard/styles.css": "styles.css",
}


class Handler(BaseHTTPRequestHandler):
    server_version = "Richard/" + VERSION

    def log_message(self, fmt, *args):  # quieter logs
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))

    def send_json(self, obj, status=200):
        data = json.dumps(obj).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def send_file(self, path: Path):
        if not path.is_file():
            self.send_json({"error": "not found"}, 404)
            return
        data = path.read_bytes()
        ctype = CONTENT_TYPES.get(path.suffix.lower(), "application/octet-stream")
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        route = urlparse(self.path).path
        if route == "/richard/api/status":
            self.send_json({
                "name": "Richard",
                "version": VERSION,
                "mode": "reasoner" if GEMINI_KEY else "library",
                "keyConnected": bool(GEMINI_KEY),
                "library": {"files": len(library_files), "passages": len(chunks)},
                "math": terry_math is not None,
            })
            return
        if route == "/richard/api/curriculum":
            self.send_json({"courses": curriculum_list()})
            return
        if route in RICHARD_FILES:
            self.send_file(RICHARD / RICHARD_FILES[route])
            return
        if route in STATIC_APP_FILES:
            self.send_file(ROOT / STATIC_APP_FILES[route])
            return
        self.send_json({"error": "not found"}, 404)

    def do_POST(self):
        route = urlparse(self.path).path
        if route not in ("/richard/api/ask", "/richard/api/search", "/richard/api/curriculum/read"):
            self.send_json({"error": "not found"}, 404)
            return
        length = int(self.headers.get("Content-Length") or 0)
        if length > 200_000:
            self.send_json({"error": "message too large"}, 413)
            return
        try:
            body = json.loads(self.rfile.read(length).decode("utf-8") or "{}")
        except Exception:
            self.send_json({"error": "bad JSON"}, 400)
            return

        if route == "/richard/api/search":
            query = str(body.get("query", ""))
            self.send_json({"results": search_library(query, 8)})
            return

        if route == "/richard/api/curriculum/read":
            req_path = str(body.get("path", ""))
            name = req_path.replace("\\", "/").split("/")[-1]
            target = (CURRICULUM_DIR / name).resolve()
            if CURRICULUM_DIR.resolve() not in target.parents or target.suffix != ".md" or not target.is_file():
                self.send_json({"error": "no such course"}, 404)
                return
            self.send_json({"path": name, "text": target.read_text(encoding="utf-8", errors="replace")})
            return

        message = str(body.get("message", "")).strip()
        history = body.get("history") or []
        if not message:
            self.send_json({"error": "say something to Richard"}, 400)
            return
        if not isinstance(history, list):
            history = []

        notes = []
        if GEMINI_KEY:
            try:
                answer, sources = ask_gemini(message, history)
                self.send_json({"answer": answer, "sources": sources, "mode": "reasoner", "notes": notes})
                return
            except KeyRejected:
                notes.append("The connected Gemini key was rejected; answering in Library Mode.")
            except Exception as exc:  # noqa: BLE001
                notes.append("The reasoning model could not be reached (%s); answering in Library Mode." % str(exc)[:160])
        answer, sources = library_answer(message)
        self.send_json({"answer": answer, "sources": sources, "mode": "library", "notes": notes})


def main():
    load_library()
    print("Richard %s — %d files, %d passages; mode: %s" % (
        VERSION, len(library_files), len(chunks), "reasoner" if GEMINI_KEY else "library"))
    server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    server.serve_forever()


if __name__ == "__main__":
    main()
