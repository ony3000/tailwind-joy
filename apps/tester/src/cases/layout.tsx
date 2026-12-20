import { Box, Container, Stack, Grid, Divider } from "tailwind-joy";
import { record } from "../render";

export function Layout() {
  return (
    <Container component="section">
      <Box
        component="article"
        role="region"
        aria-label="Layout"
        onClick={() => record("article")}
      >
        <Stack
          spacing={2}
          direction={{ xs: "column", md: "row" }}
          data-testid="stack"
        >
          <span>First</span>
          <span>Second</span>
        </Stack>
        <Stack
          direction="row"
          spacing={{ xs: 1, sm: 2, md: 3, lg: 4, xl: 5 }}
          useFlexGap
          divider={<Divider orientation="vertical" />}
        >
          <span>Alpha</span>
          <span>Beta</span>
          <span>Gamma</span>
        </Stack>
        <Grid
          container
          spacing={{ xs: 1, sm: 2, md: 3, lg: 4, xl: 5 }}
          columns={{ xs: 6, sm: 12 }}
          data-testid="grid"
        >
          <Grid
            size={{ xs: 3, sm: 4, md: 6, lg: 7, xl: 8 }}
            style={{ background: "salmon" }}
          >
            Item
          </Grid>
          <Grid size="grow" style={{ background: "lightblue" }}>
            Grow
          </Grid>
          <Grid size={2} offset={1} style={{ background: "tan" }}>
            Left
          </Grid>
          <Grid size="auto">Right</Grid>
        </Grid>
        <Container fixed maxWidth="md">
          Fixed
        </Container>
        <Container disableGutters maxWidth="xs">
          Small
        </Container>
      </Box>
    </Container>
  );
}

export function ResponsiveValues() {
  return (
    <div className="column">
      <Grid
        container
        columns={{ sm: 8, lg: 10 }}
        columnSpacing={{ md: 1 }}
        rowSpacing={{ xs: 1, lg: 2 }}
        style={{ width: "100%" }}
      >
        <Grid size={4}>Left</Grid>
        <Grid size={{ sm: "auto", md: 2, lg: "grow" }}>Middle</Grid>
        <Grid
          size={{ xs: "auto", md: "grow", lg: 1 }}
          offset={{ md: 1, lg: 0 }}
        >
          End
        </Grid>
      </Grid>
      <Grid container spacing={1} columns={6} style={{ width: "100%" }}>
        <Grid container columns={{ md: 10 }} columnSpacing={{ sm: 2 }} size={4}>
          <Grid size={2}>Child</Grid>
          <Grid size={3}>Body</Grid>
        </Grid>
        <Grid size={2}>Leftover</Grid>
      </Grid>
      <Stack spacing={2} direction={{ md: "row" }}>
        <div>North</div>
        <div>South</div>
      </Stack>
      <Stack
        useFlexGap
        spacing={1}
        direction={{ sm: "row-reverse", lg: "column" }}
      >
        <Stack spacing={{ xs: 1, md: 3 }} direction={["row", null, "column"]}>
          <span>A</span>
          <span>B</span>
        </Stack>
        <div>West</div>
      </Stack>
      <Stack
        spacing={{ xs: 1, md: 2 }}
        direction={{ sm: "row", md: "column-reverse" }}
      >
        <p style={{ margin: 0 }}>One</p>
        <span>Two</span>
      </Stack>
      <Container fixed maxWidth="sm">
        Fixed
      </Container>
      <Container maxWidth={false} disableGutters>
        Fluid
      </Container>
    </div>
  );
}
