import { Button, ButtonGroup, Row, SplitButton, Stack } from "../../src";

export function Demo() {
  return (
    <Stack gap="s4">
      <Row gap="s3">
        <Button kind="primary">Start session</Button><Button>Rename</Button><Button kind="quiet">Cancel</Button><Button kind="danger">Delete session</Button>
        <Button kind="secondary" icon="plus">Add agent</Button><Button kind="quiet" icon="more" iconOnly>More actions</Button>
      </Row>
      <Row gap="s3">
        <Button state="hover">Hover</Button><Button state="pressed">Pressed</Button><Button state="focus">Focus</Button>
        <Button state="sel">Selected</Button><Button disabled>Disabled</Button><Button loading>Starting fleet</Button>
      </Row>
      <Row gap="s3">
        <Button size="sm">Small</Button><Button>Default</Button><Button size="lg">Large</Button>
        <ButtonGroup connected role="radiogroup" label="Span"><Button size="sm">24 hours</Button><Button size="sm" aria-pressed>7 days</Button><Button size="sm">30 days</Button></ButtonGroup>
        <SplitButton menuLabel="More ways to run">Run checks</SplitButton>
      </Row>
    </Stack>
  );
}
