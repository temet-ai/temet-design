// Blueprint parts that Storybook's docs parser (react-docgen-typescript) cannot read as exported:
// class components (Table), parts typed through a custom component type (Icon, PanelStack,
// KeyComboTag, FileInput) and HotkeysProvider's destructured arrow type. Each is wrapped in a
// plain function with Blueprint's own props, so the docs tables and the component manifest carry
// them. They behave exactly as Blueprint's; a ref passed in arrives as a prop and goes through.
// Popover is the exception: it is Blueprint's PopoverNext, see below.
import {
  Alert as BpAlert,
  Collapse as BpCollapse,
  ContextMenu as BpContextMenu,
  type ContextMenuProps,
  Dialog as BpDialog,
  Drawer as BpDrawer,
  Tooltip as BpTooltip,
  Tabs as BpTabs,
  type TabsProps,
  type AlertProps,
  type CollapseProps,
  type DialogProps,
  type DrawerProps,
  type TooltipProps,
  FileInput as BpFileInput,
  HotkeysProvider as BpHotkeysProvider,
  Icon as BpIcon,
  KeyComboTag as BpKeyComboTag,
  PanelStack as BpPanelStack,
  PopoverNext,
  type FileInputProps,
  type HotkeysProviderProps,
  type IconProps,
  type KeyComboTagProps,
  type Panel,
  type PanelStackProps,
  type PopoverNextProps,
} from "@blueprintjs/core";
import { Table as BpTable, type TableProps as BpTableProps } from "@blueprintjs/table";
import { useEffect, useRef, type PropsWithChildren } from "react";
import { wait } from "./motion/motion";

/**
 * A row of tabs over panels that share one place, such as an issue's Plan, Pull request, Review
 * and Decisions. The line under the selected tab is placed again once the theme's fonts have
 * loaded, so it matches the tab's width.
 */
export function Tabs(props: TabsProps) {
  // Blueprint measures the selected tab when it mounts and only again when the selection changes.
  // When the theme's web fonts arrive later the tab widens, so it measures once more then.
  const ref = useRef<BpTabs>(null);
  useEffect(() => {
    let live = true;
    void document.fonts?.ready.then(() => {
      const tabs = ref.current as unknown as { moveSelectionIndicator?: (animate: boolean) => void } | null;
      if (live) tabs?.moveSelectionIndicator?.(false);
    });
    return () => {
      live = false;
    };
  }, []);
  return <BpTabs {...props} ref={ref} />;
}

// Blueprint's overlays and Collapse wait a fixed time in JavaScript before they unmount their
// content (300 ms for overlays and popovers, 200 ms for Collapse). These wrappers pass the time
// the theme's motion tokens give instead (motion.ts `wait`), so the content stays until
// motion.css has finished moving it. A `transitionDuration` passed in still wins.

/** A modal window over the page, for a task that needs the person's full attention, such as editing an issue's plan. It opens and closes on the theme's motion tokens. */
export function Dialog(props: DialogProps) {
  return <BpDialog {...props} transitionDuration={props.transitionDuration ?? wait("dialog")} />;
}

/** A panel that slides in from an edge of the screen, for detail that sits beside the page, such as an agent's log. It moves on the theme's motion tokens. */
export function Drawer(props: DrawerProps) {
  return <BpDrawer {...props} transitionDuration={props.transitionDuration ?? wait("drawer")} />;
}

/** A modal question with a confirm and a cancel button, for an action that is hard to undo, such as Overturn. It opens and closes on the theme's motion tokens. */
export function Alert(props: AlertProps) {
  return <BpAlert {...props} transitionDuration={props.transitionDuration ?? wait("dialog")} />;
}

/** Shows and hides its children by growing and shrinking their height. temet's Disclosure uses it; it moves on the theme's motion tokens. */
export function Collapse(props: CollapseProps) {
  return <BpCollapse {...props} transitionDuration={props.transitionDuration ?? wait("collapseBlueprint")} />;
}

/** A menu that opens where the person right-clicks, such as an issue row's actions. It opens and closes on the theme's motion tokens. */
export function ContextMenu(props: ContextMenuProps) {
  const { popoverProps } = props;
  return <BpContextMenu {...props} popoverProps={{ ...popoverProps, transitionDuration: popoverProps?.transitionDuration ?? wait("popover") }} />;
}

/** A short label shown on hover or focus, for the name of an icon-only control or the full text of a cut-short value. It appears on the theme's motion tokens. */
export function Tooltip(props: TooltipProps) {
  return <BpTooltip {...props} transitionDuration={props.transitionDuration ?? wait("tooltip")} />;
}


/** Blueprint's Icon, for an icon given by name. Prefer the icon components from @blueprintjs/icons, which need no loading. */
export function Icon(props: IconProps) {
  return <BpIcon {...props} />;
}

/** Blueprint's PanelStack: panels that open on top of each other with a back button, such as a milestone and then one of its issues. */
export function PanelStack<T extends Panel<object>>(props: PanelStackProps<T>) {
  return <BpPanelStack<T> {...props} />;
}

/** Blueprint's KeyComboTag: a key combination drawn as keys, such as the shortcut beside a menu item. */
export function KeyComboTag(props: KeyComboTagProps) {
  return <BpKeyComboTag {...props} />;
}

/** Blueprint's FileInput: a field that opens the system's file picker. */
export function FileInput(props: FileInputProps) {
  return <BpFileInput {...props} />;
}

/** Blueprint's HotkeysProvider: put it once around the app so useHotkeys works and "?" shows every shortcut. */
export function HotkeysProvider(props: PropsWithChildren<HotkeysProviderProps>) {
  return <BpHotkeysProvider {...props} />;
}

type PopoverLocal =
  | "content" | "placement" | "isOpen" | "defaultIsOpen" | "onInteraction" | "interactionKind"
  | "arrow" | "onClose" | "matchTargetWidth" | "disabled" | "fill" | "hasBackdrop" | "usePortal"
  | "renderTarget" | "popoverClassName" | "children";

// Storybook's component manifest drops all the props that come from one file in node_modules when
// that file gives a component more than 30 (LARGE_NON_USER_SOURCE_THRESHOLD in @storybook/react).
// PopoverNextProps gives 45, so 16 are declared here with Blueprint's own text and 29 still come
// from Blueprint.
export interface PopoverProps extends Omit<PopoverNextProps, PopoverLocal> {
  /**
   * The content displayed inside the popover.
   */
  content?: PopoverNextProps["content"];
  /**
   * The placement (relative to the target) at which the popover should appear.
   * Mutually exclusive with `position` prop. Prefer using this over `position`,
   * as it more closely aligns with Floating UI semantics.
   * The default value of `undefined` will use automatic placement to choose the best placement when opened
   * and will allow the popover to reposition itself to remain onscreen as the
   * user scrolls around.
   */
  placement?: PopoverNextProps["placement"];
  /**
   * Whether the popover is visible. Passing this prop puts the popover in
   * controlled mode, where the only way to change visibility is by updating
   * this property. If `disabled={true}`, this prop will be ignored, and the
   * popover will remain closed.
   */
  isOpen?: PopoverNextProps["isOpen"];
  /**
   * Initial opened state when uncontrolled.
   */
  defaultIsOpen?: PopoverNextProps["defaultIsOpen"];
  /**
   * Callback invoked in controlled mode when the popover open state *would*
   * change due to user interaction.
   */
  onInteraction?: PopoverNextProps["onInteraction"];
  /**
   * The kind of interaction that triggers the display of the popover.
   */
  interactionKind?: PopoverNextProps["interactionKind"];
  /**
   * Whether to show the arrow pointing to the target.
   */
  arrow?: PopoverNextProps["arrow"];
  /**
   * Callback invoked when the popover is closed.
   */
  onClose?: PopoverNextProps["onClose"];
  /**
   * Whether the popover content should be sized to match the width of the target.
   * This is sometimes useful for dropdown menus.
   */
  matchTargetWidth?: PopoverNextProps["matchTargetWidth"];
  /**
   * Prevents the popover from appearing when `true`.
   */
  disabled?: PopoverNextProps["disabled"];
  /**
   * Whether the wrapper and target should take up the full width of their container.
   * Note that supplying `true` for this prop will force `targetTagName="div"`.
   */
  fill?: PopoverNextProps["fill"];
  /**
   * Enables an invisible overlay beneath the popover that captures clicks and
   * prevents interaction with the rest of the document until the popover is
   * closed. This prop is only available when `interactionKind` is
   * `PopoverInteractionKind.CLICK`. When popovers with backdrop are opened,
   * they become focused.
   */
  hasBackdrop?: PopoverNextProps["hasBackdrop"];
  /**
   * Whether the popover should be rendered inside a `Portal` attached to
   * `portalContainer` prop.
   * Rendering content inside a `Portal` allows the popover content to escape
   * the physical bounds of its parent while still being positioned correctly
   * relative to its target. Using a `Portal` is necessary if any ancestor of
   * the target hides overflow or uses very complex positioning.
   * Not using a `Portal` can result in smoother performance when scrolling
   * and allows the popover content to inherit CSS styles from surrounding
   * elements, but it remains subject to the overflow bounds of its ancestors.
   */
  usePortal?: PopoverNextProps["usePortal"];
  /**
   * Target renderer which receives props injected by Popover which should be spread onto
   * the rendered element. This function should return a single React node.
   * Mutually exclusive with `children` and `targetTagName` props.
   */
  renderTarget?: PopoverNextProps["renderTarget"];
  /**
   * A space-delimited string of class names applied to the popover element.
   */
  popoverClassName?: PopoverNextProps["popoverClassName"];
  /**
   * Interactive element which will trigger the popover.
   */
  children?: PopoverNextProps["children"];
}

/**
 * Content that opens from a control: a menu of issue actions, a filter, a small form. This is
 * Blueprint's PopoverNext under the name Popover. Blueprint's older Popover is deprecated: its
 * positioning library places content wrongly under React 19. Tooltip, MenuItem, Select, Suggest
 * and DateInput already use PopoverNext. Position it with `placement`, such as "bottom-start".
 */
export function Popover(props: PopoverProps) {
  return <PopoverNext {...props} transitionDuration={props.transitionDuration ?? wait("popover")} />;
}

type TableLocal =
  | "children" | "numRows" | "columnWidths" | "rowHeights" | "enableRowHeader" | "enableColumnHeader"
  | "enableColumnResizing" | "enableMultipleSelection" | "selectionModes" | "onSelection"
  | "selectedRegions" | "cellRendererDependencies";

// Storybook's component manifest drops all the props that come from one file in node_modules when
// that file gives a component more than 30 (LARGE_NON_USER_SOURCE_THRESHOLD in @storybook/react).
// Blueprint's tableProps.d.ts gives Table 38, so 12 are declared here with Blueprint's own text and
// 26 still come from Blueprint.
export interface TableProps extends Omit<BpTableProps, TableLocal> {
  /**
   * The children of a `Table` component, which must be React elements
   * that use `ColumnProps`.
   */
  children?: BpTableProps["children"];
  /**
   * The number of rows in the table.
   */
  numRows?: BpTableProps["numRows"];
  /**
   * A sparse number array with a length equal to the number of columns. Any
   * non-null value will be used to set the width of the column at the same
   * index. Note that if you want to update these values when the user
   * drag-resizes a column, you may define a callback for `onColumnWidthChanged`.
   */
  columnWidths?: BpTableProps["columnWidths"];
  /**
   * A sparse number array with a length equal to the number of rows. Any
   * non-null value will be used to set the height of the row at the same
   * index. Note that if you want to update these values when the user
   * drag-resizes a row, you may define a callback for `onRowHeightChanged`.
   */
  rowHeights?: BpTableProps["rowHeights"];
  /**
   * If `false`, hides the row headers and settings menu.
   */
  enableRowHeader?: BpTableProps["enableRowHeader"];
  /**
   * If `false`, hides the column headers.
   */
  enableColumnHeader?: BpTableProps["enableColumnHeader"];
  /**
   * If `false`, disables resizing of columns.
   */
  enableColumnResizing?: BpTableProps["enableColumnResizing"];
  /**
   * If `false`, only a single region of a single column/row/cell may be
   * selected at one time. Using `ctrl` or `meta` key will have no effect,
   * and a mouse drag will select the current column/row/cell only.
   */
  enableMultipleSelection?: BpTableProps["enableMultipleSelection"];
  /**
   * A `SelectionModes` enum value indicating the selection mode. You may
   * equivalently provide an array of `RegionCardinality` enum values for
   * precise configuration.
   * The `SelectionModes` enum values are:
   * - `ALL`
   * - `NONE`
   * - `COLUMNS_AND_CELLS`
   * - `COLUMNS_ONLY`
   * - `ROWS_AND_CELLS`
   * - `ROWS_ONLY`
   * The `RegionCardinality` enum values are:
   * - `FULL_COLUMNS`
   * - `FULL_ROWS`
   * - `FULL_TABLE`
   * - `CELLS`
   */
  selectionModes?: BpTableProps["selectionModes"];
  /**
   * A callback called when the selection is changed in the table.
   */
  onSelection?: BpTableProps["onSelection"];
  /**
   * If defined, will set the selected regions in the cells. If defined, this
   * changes table selection to controlled mode, meaning you in charge of
   * setting the selections in response to events in the `onSelection`
   * callback.
   * Note that the `selectionModes` prop controls which types of events are
   * triggered to the `onSelection` callback, but does not restrict what
   * selection you can pass to the `selectedRegions` prop. Therefore you can,
   * for example, convert cell clicks into row selections.
   */
  selectedRegions?: BpTableProps["selectedRegions"];
  /**
   * This dependency list may be used to trigger a re-render of all cells when one of its elements changes
   * (compared using shallow equality checks). This is done by invalidating the grid, which forces
   * TableQuadrantStack to re-render.
   */
  cellRendererDependencies?: BpTableProps["cellRendererDependencies"];
}

/** Blueprint's Table: a spreadsheet-like grid with resizable columns, selection and copying, for long lists such as every issue in a project. */
export function Table(props: TableProps) {
  return <BpTable {...props} />;
}
