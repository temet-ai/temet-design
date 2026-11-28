import { useLayoutEffect, useRef, type ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Help, User } from "@blueprintjs/icons";
import { AppShell, Button, TopBar } from "@temet-ai/design";

// AppShell fills the window. On the docs page the example is cut off at the bottom of the shell's
// bar, so the props table follows the bar, with a margin that keeps the frame's edge in view.
function BarFrame({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = frame.current!;
    const bar = el.querySelector<HTMLElement>(".tm-shell-bar")!;
    const fit = () => {
      el.style.height = `${bar.offsetHeight}px`;
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(bar);
    return () => watch.disconnect();
  }, []);
  return (
    // The docs frame is as wide as its story: asking for the window's width fills the column.
    <div style={{ boxSizing: "border-box", width: "100vw", maxWidth: "100%", padding: "var(--tm-space-5)" }}>
      <div ref={frame} style={{ overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
}

const meta = {
  title: "temet/TopBar",
  component: TopBar,
  parameters: { layout: "fullscreen", docs: { source: { excludeDecorators: true } } },
  decorators: [(Story, context) => (context.viewMode === "docs" ? <BarFrame><Story /></BarFrame> : <Story />)],
} satisfies Meta<typeof TopBar>;
export default meta;
type Story = StoryObj<typeof meta>;

/** In AppShell: the product's name over the left column, search over the main column, help and the account at the end. */
export const InAppShell: Story = {
  render: (args) => (
    <AppShell
      navLabel="Projects"
      nav={null}
      top={
        <TopBar
          {...args}
          product="temet-work"
          search={{ label: "Search issues in every project" }}
          end={
            <>
              <Button size="small" variant="minimal" icon={<Help />} aria-label="Help" />
              <Button size="small" variant="minimal" icon={<User />} aria-label="Account" />
            </>
          }
        />
      }
    />
  ),
};

/** A search with text in it. */
export const Searching: Story = {
  render: (args) => (
    <AppShell
      navLabel="Projects"
      nav={null}
      top={<TopBar {...args} product="temet-work" search={{ label: "Search issues in every project", defaultValue: "keyring" }} />}
    />
  ),
};

/** Search alone keeps its place over the main column. */
export const SearchOnly: Story = {
  render: (args) => (
    <AppShell navLabel="Projects" nav={null} top={<TopBar {...args} search={{ label: "Search issues in every project" }} />} />
  ),
};
