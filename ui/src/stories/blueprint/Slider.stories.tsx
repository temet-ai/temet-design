import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { RangeSlider, Slider } from "@temet-ai/design";

const meta = {
  title: "Blueprint/Slider",
  component: Slider,
  args: { min: 0, max: 100, stepSize: 5, labelStepSize: 25, initialValue: 60, onChange: fn() },
  argTypes: { vertical: { control: "boolean" } },
  decorators: [(Story) => <div style={{ width: 360, padding: "0 12px" }}><Story /></div>],
} satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Percent of a usage limit. */
export const Default: Story = {};

export const Range: Story = {
  render: function Render() {
    const [value, setValue] = useState<[number, number]>([2, 4]);
    return <RangeSlider min={0} max={6} stepSize={1} labelStepSize={1} value={value} onChange={setValue} />;
  },
};

export const Disabled: Story = { args: { disabled: true } };
