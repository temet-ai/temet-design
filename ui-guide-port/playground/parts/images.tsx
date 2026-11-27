import { Brand, Img, Mark, Row, Stack, Surface } from "../../src";

const PICTURE = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160"><rect width="240" height="160" fill="#c9c3b6"/><rect x="60" y="40" width="120" height="80" fill="#8a8473"/></svg>');

export function Demo() {
  return (
    <Stack gap="s5">
      <Row gap="s6" style={{ alignItems: "center" }}>
        <Mark />
        <Brand />
        <Brand href="#images" label="mike, start page" />
        <Surface tone="inverse" style={{ padding: "var(--s3)" }}><Brand onInk /></Surface>
      </Row>
      <Row gap="s5">
        <Img src={PICTURE} alt="A grey box on a pale ground" width={240} height={160} />
        <Img size="sm" src={PICTURE} alt="The same picture, small cut" width={120} height={80} />
      </Row>
    </Stack>
  );
}
