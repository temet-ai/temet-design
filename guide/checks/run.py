"""All the guide's checks. Run after build.py: python3 -I checks/run.py [--strict] [--all] [id, area or file ...]
The exit status is the verdict. common.py says what warns and what fails."""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import common, structure, text, tokens, trace

sys.exit(common.report(structure.findings() + tokens.findings() + text.findings() + trace.findings(), sys.argv[1:]))
