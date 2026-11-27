// Blueprint parts that Storybook's docs parser (react-docgen-typescript) cannot read as exported:
// class components (Popover, Table), parts typed through a custom component type (Icon, PanelStack,
// KeyComboTag, FileInput) and HotkeysProvider's destructured arrow type. Each is wrapped in a
// plain function with Blueprint's own props, so the docs tables and the component manifest carry
// them. They behave exactly as Blueprint's; a ref passed in arrives as a prop and goes through.
import {
  FileInput as BpFileInput,
  HotkeysProvider as BpHotkeysProvider,
  Icon as BpIcon,
  KeyComboTag as BpKeyComboTag,
  PanelStack as BpPanelStack,
  Popover as BpPopover,
  type DefaultPopoverTargetHTMLProps,
  type FileInputProps,
  type HotkeysProviderProps,
  type IconProps,
  type KeyComboTagProps,
  type Panel,
  type PanelStackProps,
  type PopoverProps,
} from "@blueprintjs/core";
import { Table as BpTable, type TableProps } from "@blueprintjs/table";
import type { PropsWithChildren } from "react";

/** Blueprint's Popover. Use it for anything that opens from a control: a menu of issue actions, a filter, a small form. */
export function Popover<T extends DefaultPopoverTargetHTMLProps = DefaultPopoverTargetHTMLProps>(props: PopoverProps<T>) {
  return <BpPopover<T> {...props} />;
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

/** Blueprint's Table: a spreadsheet-like grid with resizable columns, selection and copying, for long lists such as every issue in a project. */
export function Table(props: TableProps) {
  return <BpTable {...props} />;
}
