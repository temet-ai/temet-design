import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tiles } from "./Tiles";
import { Floor } from "./Floor";
import { Docked } from "./Docked";
import { Workspace } from "./Workspace";
import { WorkProvider } from "./work";

// Three sketches of how temet-work could lay out an area, its projects and the work in them. They
// share the sample data in ./data.ts and differ in how the work is placed and arranged.
const meta = {
  title: "Pages/temet-work workspace sketches",
  // Sketches are for choosing a direction, not parts for apps, so they stay out of the component manifest.
  tags: ["!autodocs", "!manifest"],
  parameters: { layout: "fullscreen", a11y: { context: "body" }, options: { showPanel: false } },
  decorators: [
    (Story) => (
      <WorkProvider>
        <div style={{ height: "100vh" }}>
          <Story />
        </div>
      </WorkProvider>
    ),
  ],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** All three layouts in one workspace: the person picks one in the top bar, and the open project and selected issue carry across. */
export const WorkspaceStory: Story = { name: "Workspace", render: () => <Workspace />, decorators: [(Story) => <div style={{ height: "100vh" }}><Story /></div>] };

/** The area as tiles, one per project, that the person drags and resizes; a tile shows more as it grows. Opening a project gives tiles of its parts. */
export const TilesSketch: Story = { name: "Tiles", render: () => <Tiles /> };

/** Work placed by stage: one column per stage, issues as cards with their agents on them, every project in the area as a row. */
export const FloorSketch: Story = { name: "Stage board", render: () => <Floor /> };

/** Panels the person docks, tabs, splits and floats, as in an editor; the layout is kept between visits. */
export const DockedSketch: Story = { name: "Docked", render: () => <Docked /> };
