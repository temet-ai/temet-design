"""Page text holds no dates, quotes of Dawid, attributions or other design systems' names.
Run: python3 -I text.py [--strict] [--all] [id ...]"""
import html, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common
from common import Finding

MONTH = r"(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\.?"
PATTERNS = [
    ("another design system", re.compile(r"\bMaterial\b|\bMaterial Design\b|\bApple\b|\bHIG\b|\bCarbon\b|\bPrimer\b|\bGOV\.UK\b|\bFUNK\b|\bHuman Interface\b|\bMacintosh\b|\bNeXTSTEP\b|\bGNOME\b|\bJava Look and Feel\b")),
    ("another design system", re.compile(r"material\.io|apple\.com|primer\.style|carbondesignsystem|design-system\.service\.gov", re.I)),
    ("a date", re.compile(r"\b(?:19|20)\d\d-\d\d-\d\d\b|\b(?:\d{1,2}\s+)?" + MONTH + r"\s+(?:\d{1,2},?\s+)?(?:19|20)\d\d\b|\b(?:[Ss]ince|[Ii]n)\s+(?:19|20)\d\d\b")),
    ("an attribution", re.compile(r"\bDawid\b|\b(?:inspired by|borrowed from|taken from|adapted from|modelled on|modeled on|courtesy of|according to|credit:)|©", re.I)),
]
# Dawid's words, beside the ones BRIEF.md quotes.
SAID = ["we're not drawing screens until things have been done properly in the guide",
        "a comprehensive and easy guide that we can use",
        "honestly the apple design is so good"]
RUN = 5  # this many of his words in a row is a quote


def words(s):
    return re.findall(r"[a-z0-9']+", s.lower().replace("’", "'"))


def quotes():
    brief = open(os.path.join(common.GUIDE, "BRIEF.md")).read()
    part = re.search(r"^## What Dawid has said.*?(?=^## )", brief, re.M | re.S)
    said = SAID + (re.findall(r'"([^"]+)"', part.group(0)) if part else [])
    grams = {}
    for q in said:
        w = words(q)
        for i in range(len(w) - RUN + 1):
            grams[" ".join(w[i:i + RUN])] = q
    return grams


def visible(h):
    """The text a reader sees or hears."""
    h = re.sub(r"<(script|style)\b.*?</\1>", " ", h, flags=re.S)
    spoken = " . ".join(m[1] for m in re.findall(r'\b(aria-label|title|alt|placeholder|value|data-title)="([^"]*)"', h))
    h = re.sub(r"</(?:p|li|td|th|h\d|div|span|b|button|a|caption|label)>", " . ", h)
    h = re.sub(r"<[^>]+>", "", h)
    return html.unescape(h + " . " + spoken)


def drop_date_examples(h):
    """Blank what date_example() marks; its text is example data."""
    return re.sub(r"<span data-date-example>[^<]*</span>", " ", h)


def findings():
    out, grams = [], quotes()
    for pid, pg in common.pages().items():
        parts = [pg["title"], pg["lede"], pg["summary"], pg["hero"], pg["thumb"]]
        parts += [x for _, title, body in pg["sections"] for x in (title, body)]
        text = " . ".join(visible(drop_date_examples(x)) for x in parts)
        seen = set()
        for kind, rx in PATTERNS:
            for m in rx.finditer(text):
                if m.group(0) not in seen:
                    seen.add(m.group(0))
                    around = " ".join(text[max(0, m.start() - 30):m.end() + 30].split())
                    out.append(Finding("text", pid, f"{kind}: '{m.group(0)}' in \"{around}\""))
        w = words(text)
        for i in range(len(w) - RUN + 1):
            q = grams.get(" ".join(w[i:i + RUN]))
            if q and q not in seen:
                seen.add(q)
                out.append(Finding("text", pid, f"a quote of Dawid: '{' '.join(w[i:i + RUN])}'"))
    return out


if __name__ == "__main__":
    sys.exit(common.report(findings(), sys.argv[1:]))
