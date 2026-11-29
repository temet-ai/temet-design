import { useState, type HTMLAttributes, type JSX, type ReactNode } from "react";
import { Tooltip } from "../blueprint-wrapped";
import { Tick } from "../motion/react";
import { PlusMinusTree } from "./PlusMinusTree";
import { Tag } from "./Tag";

export interface SideNavProject {
  /** The project's id, as passed to `selected` and `onSelect`. */
  id: string;
  /** The project's name. */
  name: string;
  /** An icon element from @blueprintjs/icons. */
  icon?: JSX.Element;
  /** How many things in the project wait on the person. Shown as a count when above 0. */
  waiting?: number;
}

export interface SideNavArea {
  /** The area's id. */
  id: string;
  /** The area's name. */
  name: string;
  /** The projects in the area, in order. */
  projects: SideNavProject[];
}

export interface SideNavProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** The areas and their projects. */
  areas?: SideNavArea[];
  /** Projects in no area, listed after the areas at the top level. */
  projects?: SideNavProject[];
  /** The id of the project on screen. */
  selected?: string;
  /** Called with a project's id when its row is clicked. */
  onSelect?: (id: string) => void;
  /** The ids of the areas that start closed. Every other area starts open. */
  defaultClosed?: string[];
  /** What follows the projects in the column, such as a GroupList and MeterLists. */
  children?: ReactNode;
}

/**
 * temet-work's left column: areas and their projects, then any projects in no area, with a count beside each project that waits
 * on the person, and below them whatever else the column holds, such as agent groups, machines and
 * limits. An area opens and closes with plus and minus. Put it in AppShell's `nav`. A project's
 * waiting count ticks in place when it changes (motion.ts tick).
 */
export function SideNav({ areas = [], projects = [], selected, onSelect, defaultClosed, className, children, ...rest }: SideNavProps) {
  const [closed, setClosed] = useState(() => new Set(defaultClosed));
  const key = (id: string) => `area:${id}`;
  const node = (p: SideNavProject) => ({
    id: p.id,
    nodeData: p.id,
    label: p.name,
    icon: p.icon,
    isSelected: p.id === selected,
    secondaryLabel: p.waiting ? (
      <Tooltip content={`${p.waiting} waiting on you`} compact placement="right">
        <Tag minimal aria-label={`${p.waiting} waiting on you`}>
          <Tick value={p.waiting} chars={String(p.waiting).length} />
        </Tag>
      </Tooltip>
    ) : undefined,
  });
  return (
    <div {...rest} className={["tm-sidenav", className].filter(Boolean).join(" ")}>
      <PlusMinusTree<string>
        expanded={new Set(areas.filter((a) => !closed.has(a.id)).map((a) => key(a.id)))}
        onExpandedChange={(open) => setClosed(new Set(areas.filter((a) => !open.has(key(a.id))).map((a) => a.id)))}
        onNodeClick={(node) => {
          if (node.nodeData != null) onSelect?.(node.nodeData);
        }}
        contents={[
          ...areas.map((area) => ({ id: key(area.id), label: area.name, childNodes: area.projects.map(node) })),
          ...projects.map(node),
        ]}
      />
      {children}
    </div>
  );
}
