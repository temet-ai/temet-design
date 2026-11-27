import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { enGB } from "date-fns/locale";
import { DatePicker } from "@temet-ai/design";

const meta = {
  title: "Blueprint/DatePicker",
  component: DatePicker,
  args: {
    locale: enGB,
    defaultValue: new Date(2026, 11, 12),
    initialMonth: new Date(2026, 11, 1),
    onChange: fn(),
  },
  // The locale object prints its functions' source as a control; it is set in code only.
  argTypes: { locale: { control: false } },
  // Blueprint's picker is a block that fills its row; in an app it sits in a popover of its own width.
  decorators: [(Story) => <div style={{ display: "inline-block" }}><Story /></div>],
} satisfies Meta<typeof DatePicker>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Due date of radar 0.4. */
export const Default: Story = {};

export const WithShortcuts: Story = {
  args: {
    shortcuts: [
      { label: "Today", date: new Date(2026, 10, 27) },
      { label: "Tomorrow", date: new Date(2026, 10, 28) },
      { label: "In a week", date: new Date(2026, 11, 4) },
      { label: "radar 0.4 due", date: new Date(2026, 11, 12) },
      { label: "End of the year", date: new Date(2026, 11, 31) },
      { label: "radar 0.5 due", date: new Date(2027, 0, 16) },
    ],
  },
};

export const WithTime: Story = {
  args: { timePrecision: "minute", defaultValue: new Date(2026, 11, 12, 14, 20) },
};

export const Bounded: Story = {
  args: { minDate: new Date(2026, 10, 27), maxDate: new Date(2027, 1, 27), defaultValue: new Date(2027, 0, 16), initialMonth: new Date(2027, 0, 1) },
};
