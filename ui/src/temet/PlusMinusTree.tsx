import { useState } from "react";
import { Tree, type TreeNodeInfo, type TreeProps } from "@blueprintjs/core";
import { Minus, Plus } from "@blueprintjs/icons";

export interface PlusMinusTreeProps<T = unknown> extends Omit<TreeProps<T>, "contents" | "onNodeExpand" | "onNodeCollapse"> {
  /** The nodes. A node with childNodes is a group: its icon slot shows plus or minus, and clicking its row opens or closes it. */
  contents: TreeNodeInfo<T>[];
  /** The ids of the open groups, when the app holds that state. */
  expanded?: ReadonlySet<string | number>;
  /** The ids of the groups open at first, when the tree holds the state itself. */
  defaultExpanded?: Iterable<string | number>;
  /** Called with the new set of open groups after a group opens or closes. */
  onExpandedChange?: (expanded: Set<string | number>) => void;
}

/**
 * Blueprint's Tree with plus and minus in place of its chevron caret, which Blueprint cannot turn
 * off. A group opens and closes by clicking its row, and its label is set as a muted heading.
 * Use it for every tree in temet's apps, such as the areas and repositories in a side bar.
 */
export function PlusMinusTree<T = unknown>({ contents, expanded, defaultExpanded, onExpandedChange, onNodeClick, className, ...rest }: PlusMinusTreeProps<T>) {
  const [own, setOwn] = useState(() => new Set(defaultExpanded ?? []));
  const open = expanded ?? own;

  const toggle = (id: string | number) => {
    const next = new Set(open);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    if (!expanded) setOwn(next);
    onExpandedChange?.(next);
  };

  const map = (nodes: TreeNodeInfo<T>[]): TreeNodeInfo<T>[] =>
    nodes.map((node) => {
      const group = !!node.childNodes?.length;
      const isOpen = group && open.has(node.id);
      return {
        ...node,
        hasCaret: false,
        className: group ? ["tm-tree-group", node.className].filter(Boolean).join(" ") : node.className,
        icon: group ? (isOpen ? <Minus /> : <Plus />) : node.icon,
        isExpanded: isOpen,
        childNodes: node.childNodes && map(node.childNodes),
      };
    });

  return (
    <Tree<T>
      {...rest}
      className={["tm-tree", className].filter(Boolean).join(" ")}
      contents={map(contents)}
      onNodeClick={(node, path, e) => {
        if (node.childNodes?.length) toggle(node.id);
        onNodeClick?.(node, path, e);
      }}
    />
  );
}
