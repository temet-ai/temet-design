import { Divider, Grid, Stack, Surface, Text } from "../../src";

export function Demo() {
  return (
    <Stack gap="s5">
      <Grid cols={3} gap="s4">
        <Surface><Text role="label" em>Flat</Text></Surface>
        <Surface level="card"><Text role="label" em>Card</Text></Surface>
        <Surface level="raised"><Text role="label" em>Raised</Text></Surface>
        <Surface tone="sunken"><Text role="label" em>Sunken</Text></Surface>
        <Surface tone="inverse"><Text role="label" em>Inverse</Text></Surface>
        <Surface material="regular"><Text role="label" em>Material</Text></Surface>
      </Grid>
      <Stack gap="s2">
        <Text role="title">Title</Text><Text role="section">Section</Text><Text role="subsection">Subsection</Text>
        <Text role="body">Body text sits at the default size.</Text><Text role="caption">Caption</Text><Text role="code">npm run build</Text>
      </Stack>
      <Divider /><Divider strong />
    </Stack>
  );
}
