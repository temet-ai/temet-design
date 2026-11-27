"""Icons: an icon from the sprite (sprite.html), drawn by kit.icon so every part draws icons the same way."""
from kit import icon as _kit_icon

__all__ = ["icon"]


def icon(name, cls=""):
    """An icon from the sprite. cls: sm, lg, heavy, fill, dir, on, or an effect class."""
    return _kit_icon(name, cls)
