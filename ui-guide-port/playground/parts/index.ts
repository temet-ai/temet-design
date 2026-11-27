// One line per part: its id (the guide's page id), layer, title and the demo that shows its variants and states.
import type { ComponentType } from "react";
import * as button from "./button";
import * as statusLabel from "./status-label";
import * as section from "./section";
import * as blocks from "./blocks";
import * as textField from "./text-field";
import * as select from "./select";
import * as checkboxRadio from "./checkbox-radio";
import * as switchPart from "./switch";
import * as progress from "./progress";
import * as inlineMessage from "./inline-message";
import * as avatar from "./avatar";
import * as count from "./count";

import * as link from "./link";
import * as menu from "./menu";
import * as tabs from "./tabs";
import * as navItem from "./nav-item";
import * as tooltip from "./tooltip";
import * as images from "./images";
import * as topBar from "./top-bar";
import * as navBar from "./nav-bar";
import * as pageHeader from "./page-header";
import * as appShell from "./app-shell";
import * as panel from "./panel";
import * as dataTable from "./data-table";
import * as card from "./card";
import * as popoverDialog from "./popover-dialog";
import * as messages from "./messages";
import * as form from "./form";

export type Part = { id: string; layer: "foundations" | "blocks" | "components" | "patterns" | "templates"; title: string; Demo: ComponentType };
export const PARTS: Part[] = [
  { id: "blocks", layer: "blocks", title: "Surface, text styles and divider", Demo: blocks.Demo },
  { id: "button", layer: "components", title: "Button", Demo: button.Demo },
  { id: "status-label", layer: "components", title: "Status label", Demo: statusLabel.Demo },
  { id: "section", layer: "components", title: "Section", Demo: section.Demo },
  { id: "progress", layer: "components", title: "Progress", Demo: progress.Demo },
  { id: "inline-message", layer: "components", title: "Inline message", Demo: inlineMessage.Demo },
  { id: "avatar", layer: "components", title: "Avatar", Demo: avatar.Demo },
  { id: "count", layer: "components", title: "Count", Demo: count.Demo },
  { id: "text-field", layer: "components", title: "Text field", Demo: textField.Demo },
  { id: "select", layer: "components", title: "Select", Demo: select.Demo },
  { id: "checkbox-radio", layer: "components", title: "Checkbox and radio", Demo: checkboxRadio.Demo },
  { id: "switch", layer: "components", title: "Switch", Demo: switchPart.Demo },
  { id: "link", layer: "components", title: "Link", Demo: link.Demo },
  { id: "menu", layer: "components", title: "Menu", Demo: menu.Demo },
  { id: "tabs", layer: "components", title: "Tabs", Demo: tabs.Demo },
  { id: "nav-item", layer: "components", title: "Navigation item", Demo: navItem.Demo },
  { id: "tooltip", layer: "components", title: "Tooltip", Demo: tooltip.Demo },
  { id: "images", layer: "patterns", title: "Images and logos", Demo: images.Demo },
  { id: "top-bar", layer: "patterns", title: "Top bar", Demo: topBar.Demo },
  { id: "nav-bar", layer: "patterns", title: "Nav bar", Demo: navBar.Demo },
  { id: "page-header", layer: "patterns", title: "Page header", Demo: pageHeader.Demo },
  { id: "app-shell", layer: "patterns", title: "App shell", Demo: appShell.Demo },
  { id: "panel", layer: "patterns", title: "Panel and section stack", Demo: panel.Demo },
  { id: "data-table", layer: "patterns", title: "Data table", Demo: dataTable.Demo },
  { id: "card", layer: "patterns", title: "Card", Demo: card.Demo },
  { id: "popover-dialog", layer: "patterns", title: "Popover and dialog", Demo: popoverDialog.Demo },
  { id: "messages", layer: "patterns", title: "Toast, banner and callout", Demo: messages.Demo },
  { id: "form", layer: "patterns", title: "Form", Demo: form.Demo },
];
