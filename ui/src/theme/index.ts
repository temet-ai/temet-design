// The whole stylesheet, in cascade order: Blueprint's CSS for every package, then the temet theme
// (variables), the overrides of Blueprint's rules, and temet's own classes. An app imports this
// once, or the built `@temet-ai/design/theme.css`, and no Blueprint CSS of its own.
// Not included: @blueprintjs/icons' CSS, whose icon font only serves icons written as class names
// (bp6-icon-*). Apps use the icon components from @blueprintjs/icons, which draw SVG; the font
// would add 2.8 MB to theme.css, because a library build inlines fonts.
import "@blueprintjs/core/lib/css/blueprint.css";
import "@blueprintjs/select/lib/css/blueprint-select.css";
import "@blueprintjs/table/lib/css/table.css";
import "@blueprintjs/datetime/lib/css/blueprint-datetime.css";
import "@blueprintjs/labs/lib/css/blueprint-labs.css";
import "./theme.css";
import "./blueprint-overrides.css";
import "./temet.css";
import "./motion.css";
