import type { Meta, StoryObj } from "@storybook/react-vite";
import { CutPanel, HTMLTable, ProgressBar, Section, SectionCard } from "@temet-ai/design";

const meta = {
  title: "temet/Section",
  component: Section,
  args: { title: "radar 0.4", subtitle: "7 / 12 done · due 12 Dec", compact: true, elevation: 0 },
} satisfies Meta<typeof Section>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A milestone's issues in a Section, inside the CutPanel that draws its border. */
export const Default: Story = {
  render: (args) => (
    <CutPanel style={{ maxWidth: 680 }}>
      <Section
        {...args}
        rightElement={
          <div style={{ width: 140 }}>
            <ProgressBar intent="primary" value={7 / 12} stripes={false} animate={false} aria-label="radar 0.4 done" />
          </div>
        }
      >
        <SectionCard padded={false}>
          <HTMLTable compact style={{ width: "100%" }}>
            <tbody>
              {[
                { key: "radar#44", title: "Signing in from radar stores a user token that outlives a restart", agent: "reviewer · Codex" },
                { key: "radar#51", title: "Slack channel list pages past 1,000 channels", agent: "arbiter · Claude" },
                { key: "radar#47", title: "Show unread counts per channel in the side bar", agent: "refiner · Claude" },
              ].map((i) => (
                <tr key={i.key}>
                  <td>{i.key}</td>
                  <td>{i.title}</td>
                  <td>{i.agent}</td>
                </tr>
              ))}
            </tbody>
          </HTMLTable>
        </SectionCard>
      </Section>
    </CutPanel>
  ),
};

/** Several cards in one section, each with its own padding. */
export const Cards: Story = {
  args: { title: "Plan", subtitle: "omit:~/work/radar-2" },
  render: (args) => (
    <CutPanel style={{ maxWidth: 520 }}>
      <Section {...args}>
        <SectionCard>Signing in stores a user token in the system keyring</SectionCard>
        <SectionCard>The token is read back after radar restarts</SectionCard>
      </Section>
    </CutPanel>
  ),
};
