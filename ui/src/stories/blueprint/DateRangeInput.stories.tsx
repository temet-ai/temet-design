import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { enGB } from "date-fns/locale";
import { DateRangeInput } from "@temet-ai/design";

const meta = {
  title: "Blueprint/DateRangeInput",
  component: DateRangeInput,
  args: {
    locale: enGB,
    dateFnsFormat: "dd/MM/yyyy",
    defaultValue: [new Date(2026, 11, 12), new Date(2027, 0, 16)],
    onChange: fn(),
    popoverProps: { minimal: true },
  },
  // The locale object prints its functions' source as a control; it is set in code only.
  argTypes: { locale: { control: false } },
  parameters: { docs: { story: { inline: false, height: "460px" } } },
  decorators: [(Story) => <div style={{ width: 360, minHeight: 440 }}><Story /></div>],
} satisfies Meta<typeof DateRangeInput>;
export default meta;
type Story = StoryObj<typeof meta>;

/** radar 0.4 due 12 Dec 2026 to radar 0.5 due 16 Jan 2027. */
export const Default: Story = {};

export const Empty: Story = { args: { defaultValue: [null, null] } };

export const Open: Story = {
  args: { popoverProps: { isOpen: true, usePortal: false, minimal: true } },
};

export const Disabled: Story = { args: { disabled: true } };
