// The docs page of every component: no table of contents (Storybook draws it as a left rail), the
// primary story with its controls, then the other stories under "Examples".
import { Controls, Description, Primary, Stories, Title } from "@storybook/addon-docs/blocks";
import "../src/docs/docs.css";

export function DocsPage() {
  return (
    <>
      <Title />
      <Description />
      <Primary />
      <Controls />
      <Stories includePrimary={false} title="Examples" />
    </>
  );
}
