// Icons for Herdr's window. Glyphs are Lucide shapes (ISC) drawn inline so they take the text
// colour; machine marks are single-colour SVG files used as masks; Claude and Codex keep their
// own colours. Sources and licences: icons/SOURCES.md.
import type { CSSProperties, ReactNode } from "react";
import type { MachineKind, Program } from "./data";
import claude from "./icons/claude.svg";
import codex from "./icons/codex.svg";
import shell from "./icons/shell.svg";
import nvim from "./icons/nvim.svg";
import node from "./icons/node.svg";
import omarchy from "./icons/omarchy.svg";
import apple from "./icons/apple.svg";
import pi from "./icons/raspberry-pi.svg";
import docker from "./icons/docker.svg";
import splitRight from "./icons/split-right.svg";
import splitDown from "./icons/split-down.svg";
import zoom from "./icons/zoom.svg";
import close from "./icons/close.svg";
import save from "./icons/save.svg";
import check from "./icons/check.svg";
import settings from "./icons/settings.svg";

const GLYPHS: Record<string, ReactNode> = {
  plus: <path d="M5 12h14M12 5v14" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-right": <path d="m9 18 6-6-6-6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  sidebar: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </>
  ),
  branch: (
    <>
      <path d="M6 3v12" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </>
  ),
  monitor: (
    <>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  file: (
    <>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    </>
  ),
  compare: (
    <>
      <circle cx="18" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <path d="M13 6h3a2 2 0 0 1 2 2v7M11 18H8a2 2 0 0 1-2-2V9" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 10 5-10 5L2 7Z" />
      <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
    </>
  ),
  x: <path d="M18 6 6 18M6 6l12 12" />,
  spinner: (
    <>
      <circle cx="12" cy="12" r="9" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </>
  ),
};

/** A Lucide-shaped glyph in the colour of its text. */
export function Glyph({ name, size = 14, className, label }: { name: keyof typeof GLYPHS | string; size?: number; className?: string; label?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "spinner" ? 3.2 : 1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ flex: "none" }}
    >
      {GLYPHS[name]}
    </svg>
  );
}

/** An SVG file drawn in the colour of its text. */
export function Mask({ src, size, style }: { src: string; size: number; style?: CSSProperties }) {
  return <span className="hd-icon" aria-hidden style={{ width: size, height: size, ["--src" as string]: `url("${src}")`, ...style }} />;
}

const FILES = { splitRight, splitDown, zoom, close, save, check, settings };
/** One of the window's own icons, from the pane-plus mod and Lucide. */
export function FileGlyph({ name, size = 14 }: { name: keyof typeof FILES; size?: number }) {
  return <Mask src={FILES[name]} size={size} />;
}

const MACHINES: Record<MachineKind, string> = { omarchy, mac: apple, pi, docker };
/** A machine's kind mark, in the colour of its text. */
export function MachineIcon({ kind, size }: { kind: MachineKind; size: number }) {
  return <Mask src={MACHINES[kind]} size={size} />;
}

/** The program's icon: Claude and Codex in their own colours, the rest in the text colour. */
export function ProgramIcon({ program, size, muted }: { program: Program; size: number; muted?: boolean }) {
  if (program === "claude") return <img className="hd-img" src={claude} width={size} height={size} alt="" />;
  if (program === "codex") return <img className="hd-img" src={codex} width={size} height={size} alt="" />;
  const src = program === "nvim" ? nvim : program === "node" ? node : shell;
  return <Mask src={src} size={size} style={{ color: muted ? "var(--hd-muted)" : "var(--hd-fg)" }} />;
}
