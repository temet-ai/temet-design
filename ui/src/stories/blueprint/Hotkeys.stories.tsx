import type { Meta, StoryObj } from "@storybook/react-vite";
import { useMemo, useState } from "react";
import { HotkeysProvider, KeyComboTag, Menu, MenuItem, useHotkeys, type HotkeyConfig } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Hotkeys",
  component: HotkeysProvider,
  parameters: { docs: { story: { inline: false, height: "420px" } } },
} satisfies Meta<typeof HotkeysProvider>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Focus the list, then press j, k and o. Shift and / opens Blueprint's list of the registered keys. */
export const Default: Story = {
  decorators: [(Story) => <HotkeysProvider><Story /></HotkeysProvider>],
  render: function Render() {
    const issues = [
      { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart" },
      { key: "radar#51", title: "Slack channel list pages past 1,000 channels" },
      { key: "radar#47", title: "Show unread counts per channel in the side bar" },
      { key: "radar#39", title: "Resize no longer clears the screen on kitty" },
    ];
    const [index, setIndex] = useState(0);
    const [opened, setOpened] = useState<string | null>(null);
    const hotkeys = useMemo<HotkeyConfig[]>(
      () => [
        { combo: "j", global: true, label: "Next issue", onKeyDown: () => setIndex((i) => Math.min(i + 1, 3)) },
        { combo: "k", global: true, label: "Previous issue", onKeyDown: () => setIndex((i) => Math.max(i - 1, 0)) },
        { combo: "o", global: true, label: "Open issue", onKeyDown: () => setOpened(["radar#44", "radar#51", "radar#47", "radar#39"][index]) },
      ],
      [index],
    );
    const { handleKeyDown, handleKeyUp } = useHotkeys(hotkeys);
    return (
      <div style={{ width: 480 }} tabIndex={0} onKeyDown={handleKeyDown} onKeyUp={handleKeyUp}>
          <Menu>
            {issues.map((issue, i) => (
              <MenuItem key={issue.key} active={i === index} text={issue.key + " " + issue.title} />
            ))}
          </Menu>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <KeyComboTag combo="j" /> <KeyComboTag combo="k" /> <span>move</span> <KeyComboTag combo="o" /> <span>opens</span>{" "}
            <KeyComboTag combo="shift+/" /> <span>lists the keys</span>
          </div>
          <p>{opened ? "Opened " + opened : "Nothing opened"}</p>
      </div>
    );
  },
};
