import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { enGB } from "date-fns/locale";
import { useState } from "react";
import { DateInput } from "@temet-ai/design";

const meta = {
  title: "Blueprint/DateInput",
  component: DateInput,
  args: {
    locale: enGB,
    dateFnsFormat: "dd/MM/yyyy",
    placeholder: "dd/mm/yyyy",
    defaultValue: "2026-12-12T00:00:00.000Z",
    onChange: fn(),
    popoverProps: { minimal: true },
  },
  // The locale object prints its functions' source as a control; it is set in code only.
  argTypes: { locale: { control: false } },
  parameters: { docs: { story: { inline: false, height: "420px" } } },
  decorators: [(Story) => <div style={{ width: 280, minHeight: 400 }}><Story /></div>],
} satisfies Meta<typeof DateInput>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Due date of radar 0.4. */
export const Default: Story = {};

export const Empty: Story = { args: { defaultValue: undefined } };

/** Calendar open on load. */
export const Open: Story = {
  args: { popoverProps: { isOpen: true, usePortal: false, minimal: true } },
};

export const Bounded: Story = {
  args: { minDate: new Date(2026, 10, 27), maxDate: new Date(2027, 1, 27), defaultValue: "2027-01-16T00:00:00.000Z" },
};

export const Controlled: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<string | null>("2027-01-16T00:00:00.000Z");
    return <DateInput {...args} defaultValue={undefined} value={value} onChange={(next) => setValue(next)} />;
  },
};
