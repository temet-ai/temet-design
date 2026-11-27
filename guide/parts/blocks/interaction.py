"""Interaction states: the state classes a drawing gives a part to show it held in that state.
Parts take one of these as state=."""

__all__ = ["STATES"]

STATES = {"hover": "is-hover", "focus": "is-focus", "pressed": "is-pressed", "selected": "is-sel", "disabled": "is-off"}
