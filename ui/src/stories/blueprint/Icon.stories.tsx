import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon, type IconName } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Icon",
  component: Icon,
  args: { icon: "git-merge", size: 16 },
  argTypes: {
    intent: { control: "inline-radio", options: ["none", "primary", "success", "warning", "danger"] },
    size: { control: "inline-radio", options: [16, 20] },
    icon: { control: "text", description: "The icon's name, such as git-merge; prefer the icon components from @blueprintjs/icons." },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The icons temet-work uses, at 16 px. */
export const Size16: Story = {
  render: () => {
    const names: IconName[] = [
      "console",
      "database",
      "search",
      "link",
      "layout",
      "desktop",
      "box",
      "edit",
      "cog",
      "eye-open",
      "comparison",
      "properties",
      "git-merge",
      "rocket",
      "git-branch",
      "notifications",
      "undo",
    ];
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 96px)", gap: 16 }}>
        {names.map((name) => (
          <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <Icon icon={name} size={16} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    );
  },
};

export const Size20: Story = {
  render: () => {
    const names: IconName[] = [
      "console",
      "database",
      "search",
      "link",
      "layout",
      "desktop",
      "box",
      "edit",
      "cog",
      "eye-open",
      "comparison",
      "properties",
      "git-merge",
      "rocket",
      "git-branch",
      "notifications",
      "undo",
    ];
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 96px)", gap: 16 }}>
        {names.map((name) => (
          <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <Icon icon={name} size={20} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    );
  },
};
