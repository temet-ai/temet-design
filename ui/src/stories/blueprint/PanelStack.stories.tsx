import type { Meta, StoryObj } from "@storybook/react-vite";
import { Menu, MenuItem, PanelStack, type PanelProps } from "@temet-ai/design";

function Milestone({ openPanel }: PanelProps<object>) {
  const issues = [
    { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", stage: "In review" },
    { key: "radar#51", title: "Slack channel list pages past 1,000 channels", stage: "With arbiter" },
    { key: "radar#47", title: "Show unread counts per channel in the side bar", stage: "Refining" },
  ];
  return (
    <Menu>
      {issues.map((issue) => (
        <MenuItem
          key={issue.key}
          text={issue.key}
          label={issue.stage}
          onClick={() =>
            openPanel({
              title: issue.key,
              renderPanel: () => (
                <div style={{ padding: 16 }}>
                  <p>{issue.title}</p>
                  <p>Stage: {issue.stage}</p>
                </div>
              ),
            })
          }
        />
      ))}
    </Menu>
  );
}

const meta = {
  title: "Blueprint/PanelStack",
  component: PanelStack,
  args: { initialPanel: { title: "radar 0.4", renderPanel: (props: PanelProps<object>) => <Milestone {...props} /> } },
  decorators: [(Story) => <div style={{ width: 360, height: 170, display: "grid" }}><Story /></div>],
  parameters: { docs: { story: { inline: false, height: "200px" } } },
  argTypes: { className: { description: "Class names for the stack's outer element." } },
} satisfies Meta<typeof PanelStack>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Choose an issue to drill from the milestone into it; the header goes back. */
export const Default: Story = {};

export const WithoutHeader: Story = { args: { showPanelHeader: false } };
