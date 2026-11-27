import type { Meta, StoryObj } from "@storybook/react-vite";
import { CutPanel, HTMLTable, ProgressBar, Section, SectionCard } from "@temet-ai/design";

const meta = {
  title: "temet/CutPanel",
  component: CutPanel,
  args: { padded: true, attention: false, buildUp: false },
  decorators: [(Story) => <div style={{ maxWidth: 520 }}><Story /></div>],
} satisfies Meta<typeof CutPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Padded: Story = {
  render: (args) => (
    <CutPanel {...args}>
      <strong>radar 0.4</strong>
      <div className="bp6-text-muted">7 / 12 done · due 12 Dec</div>
    </CutPanel>
  ),
};

/** A Section inside a CutPanel: the panel draws the border, the Section its header and body. */
export const WithSection: Story = {
  args: { padded: false },
  render: (args) => (
    <CutPanel {...args}>
      <Section compact title="Machines" subtitle="Build slots in use">
        <SectionCard padded={false}>
          <HTMLTable compact style={{ width: "100%" }}>
            <tbody>
              {[
                { name: "omit", used: 3, slots: 4 },
                { name: "deus", used: 1, slots: 2 },
                { name: "mac", used: 2, slots: 2 },
              ].map((m) => (
                <tr key={m.name}>
                  <td style={{ verticalAlign: "middle" }}>{m.name}</td>
                  <td style={{ verticalAlign: "middle" }}>
                    {m.used} / {m.slots} slots
                  </td>
                  <td style={{ width: 160, verticalAlign: "middle" }}>
                    <ProgressBar intent="primary" value={m.used / m.slots} stripes={false} animate={false} aria-label={`${m.name} slots in use`} />
                  </td>
                </tr>
              ))}
            </tbody>
          </HTMLTable>
        </SectionCard>
      </Section>
    </CutPanel>
  ),
};

/** The attention border, for the one panel that asks for the person. Switch the colour on the toolbar. */
export const Attention: Story = { args: { attention: true }, render: Padded.render };

/** Built up on mount: the body opens from the top, the border draws along the cut, the rows arrive. Remount the story to see it again. */
export const BuildUp: Story = { args: { padded: false, buildUp: true }, render: WithSection.render };
