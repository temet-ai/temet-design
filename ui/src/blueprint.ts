// Blueprint's components, re-exported so apps import everything from @temet-ai/design and so
// Storybook's component manifest (which refuses components in node_modules) carries their props.
// A part temet changes is not here but in src/temet/: Tag (no round), Section (no chevron
// collapse), and Tree, which apps use as PlusMinusTree. Parts the docs parser cannot read as
// exported are wrapped in plain functions in blueprint-wrapped.tsx.

export {
  // Buttons and controls
  AnchorButton,
  Button,
  ButtonGroup,
  SegmentedControl,
  // Layout and surfaces
  Card,
  CardList,
  SectionCard,
  Divider,
  EntityTitle,
  // Text
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Text,
  Code,
  Pre,
  // Tags and keys
  CompoundTag,
  // Navigation
  Tabs,
  Tab,
  TabPanel,
  Navbar,
  NavbarGroup,
  NavbarHeading,
  NavbarDivider,
  Breadcrumbs,
  Breadcrumb,
  OverflowList,
  // Data
  HTMLTable,
  // Feedback
  Callout,
  ProgressBar,
  Spinner,
  NonIdealState,
  OverlayToaster,
  Toast,
  // Overlays (Tooltip, Dialog, Drawer, Alert and ContextMenu are wrapped in blueprint-wrapped.tsx)
  DialogBody,
  DialogFooter,
  Menu,
  MenuItem,
  MenuDivider,
  // Forms
  FormGroup,
  TextArea,
  NumericInput,
  Checkbox,
  Radio,
  RadioGroup,
  Switch,
  HTMLSelect,
  ControlGroup,
  Slider,
  RangeSlider,
  TagInput,
  EditableText,
  Label,
  // Disclosure and keys (Collapse is wrapped in blueprint-wrapped.tsx)
  HotkeysTarget,
  useHotkeys,
  // Icons and setup
  BlueprintProvider,
  FocusStyleManager,
  Classes,
  Intent,
  Position,
} from "@blueprintjs/core";

export type {
  ButtonProps,
  CardProps,
  TabsProps,
  TabProps,
  TreeNodeInfo,
  MenuItemProps,
  PanelProps,
  HotkeyConfig,
  IconName,
  ToastProps,
  Toaster,
} from "@blueprintjs/core";

export { Select, Suggest, MultiSelect, Omnibar, type ItemRenderer, type ItemPredicate } from "@blueprintjs/select";
export { Column, Cell, ColumnHeaderCell, RegionCardinality, SelectionModes } from "@blueprintjs/table";
export { DateInput, DateRangeInput, DatePicker, TimePicker, TimePrecision } from "@blueprintjs/datetime";
