"""The system's parts: the one place a component's markup is written. Re-exports only; no markup here.

Pages do `import parts as c` and call c.button(...), c.status(...), c.menu(...); the c. namespace mirrors the c- CSS
prefix. One file per part, named after its page in ia.py where it has one (the Button page documents
parts/components/button.py), in a folder per layer. A file imports only from the layers below it, or from a part
beside it that does not import it back.

Conventions every part follows:
  picture=True  the part is a drawing: its controls carry tabindex="-1" (T) and stay out of the keyboard order.
                picture=False where the drawing demonstrates working behaviour.
  cls=""        more classes after the part's own: a page's x-, f-, p- or b- class.
  attrs=""      more attributes on the outer element, such as anatomy marks: attrs='data-n="1" data-at="l"'.
  state=None    a held interaction state: is-hover, is-focus, is-pressed, is-sel or is-off (blocks.interaction).
Slots that hold a control (act, close) take HTML made with these parts; where a docstring says so, a plain label
becomes the usual control.

kit.py must not import parts: parts imports from kit, so the other way round would be a cycle.
"""
from ._html import T
from .foundations import *
from .blocks import *
from .components import *
from .patterns import *
from .templates import *
