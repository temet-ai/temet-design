import type { Meta, StoryObj } from "@storybook/react-vite";
import { WarningSign } from "@blueprintjs/icons";
import { AttentionButton, AttentionText, CutPanel, Heading, ListRow, PropertyList, StatusTag, Tag } from "@temet-ai/design";

const meta = {
  title: "temet/ListRow",
  component: ListRow,
  args: { title: "builder", compact: false, strong: false, metaFirst: false, inset: false },
  decorators: [(Story) => <div style={{ maxWidth: 440 }}><Story /></div>],
} satisfies Meta<typeof ListRow>;
export default meta;
type Story = StoryObj<typeof meta>;

/** An agent under its group in the left column: role, where it runs, its status. */
export const Agent: Story = {
  args: { compact: true, strong: true },
  render: (args) => <ListRow {...args} title="builder" meta="omit · opus" end={<StatusTag status="running" />} />,
};

/** A compact row whose meta is too long: it is cut short before the status. */
export const AgentLongMeta: Story = {
  args: { compact: true, strong: true },
  render: (args) => (
    <ListRow {...args} title="reviewer" meta="deus · claude-sonnet-5 · worktree radar-44-keyring-token" end={<StatusTag status="waiting" />} />
  ),
};

/** A check in an issue's plan: what done means, what proves it. */
export const Check: Story = {
  args: { strong: true },
  render: (args) => (
    <ListRow
      {...args}
      title="The token never appears in a CI log"
      meta="Proven by ci/log-scan.sh"
      end={<StatusTag status="passed" />}
    />
  ),
};

/** A review point: the reviewer's text, the author's reply under it, its state at the right. */
export const ReviewPoint: Story = {
  render: (args) => (
    <ListRow {...args} title="Retry should not print the request body." meta="Author: masked in retry.rs" end={<StatusTag status="resolved" />} />
  ),
};

/** A decision: who and when above, the decision, then what was weighed and why. */
export const Decision: Story = {
  args: { metaFirst: true, strong: true },
  render: (args) => (
    <ListRow {...args} title="Store the token in the system keyring" meta="builder-2 · 11:42">
      <PropertyList
        labelWidth="narrow"
        items={[
          { label: "Weighed", value: [<Tag minimal key="a">Keyring</Tag>, <Tag minimal key="b">Encrypted file</Tag>] },
          { label: "Why", value: "Already unlocked on omit and deus; the token never touches the disk." },
        ]}
      />
    </ListRow>
  ),
};

/** A decision that needs the person, inset to a panel's padding, with its one action at the right. */
export const NeedsYou: Story = {
  args: { metaFirst: true, inset: true },
  render: (args) => (
    <CutPanel attention>
      <ListRow
        {...args}
        title="Drop the cached session on every retry"
        meta={
          <>
            <span>radar#44</span>
            <span>builder-2</span>
            <Tag minimal intent="warning" icon={<WarningSign />}>
              high to undo
            </Tag>
          </>
        }
        end={
          <>
            <AttentionText>Overturn before merge</AttentionText>
            <AttentionButton size="small" text="Overturn" />
          </>
        }
      />
    </CutPanel>
  ),
};

/** A group's agents as a list in a side column. */
export const List: Story = {
  render: () => (
    <div style={{ maxWidth: 260 }}>
      <Heading note="radar 0.4">keyring</Heading>
      <ListRow compact strong title="builder" meta="omit · opus" end={<StatusTag status="running" />} />
      <ListRow compact strong title="reviewer" meta="deus · sonnet" end={<StatusTag status="waiting" />} />
      <ListRow compact strong title="tester" meta="mac · haiku" end={<StatusTag status="idle" />} />
    </div>
  ),
};
