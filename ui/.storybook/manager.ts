import { addons } from "storybook/manager-api";
import { temetTheme } from "./temet-theme";

addons.setConfig({ theme: temetTheme, sidebar: { showRoots: true } });
