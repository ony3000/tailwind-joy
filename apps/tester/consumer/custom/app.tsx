import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ButtonGroup,
  Container,
  ModalDialog,
  Stack,
  type Breakpoint,
} from "tailwind-joy";
import {
  Grid,
  Skeleton,
  ToggleButtonGroup,
  type Breakpoint as LegacyBreakpoint,
  type GridOwnerState,
} from "tailwind-joy/components";
import { BreakpointProvider } from "./generated/tailwind-joy.js";

const wide: Breakpoint = "3xl";
const tablet: LegacyBreakpoint = "tablet";

// These checks must fail even when a valid key is present.
// @ts-expect-error Misspelled key.
<Stack spacing={{ xs: 1, "3lx": 2 }} />;
// @ts-expect-error Misspelled key on the legacy import.
<Grid size={{ "3xl": 6, "3lx": 4 }} />;
// @ts-expect-error Deleted default on the legacy import.
<Grid columns={{ xl: 10 }} />;
// @ts-expect-error Deleted default on the root import.
<Container maxWidth="xl" />;
// @ts-expect-error Unknown breakpoint.
<Skeleton width={{ foo: 3 }} />;
const cssWidth: string = "min(60ch, 90vw)";
<ModalDialog minWidth={360} maxWidth={cssWidth} />;

function Slot({ ownerState }: { ownerState: GridOwnerState }) {
  return (
    <output>
      {JSON.stringify([ownerState.columns, ownerState.rowSpacing])}
    </output>
  );
}

// Exercise a replacement slot both under the generated Provider and in an
// independent React root using the package's default order.
function SlotProbe() {
  return (
    <Grid container columns={{ xs: 8, lg: 16 }} spacing={{ xs: 1, md: 2 }}>
      <Grid
        container
        columns={{ md: 10 }}
        rowSpacing={{ lg: 3 }}
        slots={{ root: Slot }}
      />
    </Grid>
  );
}

export default function App() {
  useEffect(() => {
    const other = document.createElement("div");
    other.id = "other";
    document.body.appendChild(other);
    createRoot(other).render(<SlotProbe />);
    document.documentElement.dataset.hydrated = "true";
  }, []);
  return (
    <BreakpointProvider>
      <SlotProbe />
      <div
        id="utility"
        className="flex flex-col md:flex-row 3xl:flex-row-reverse"
      />
      <Stack
        id="stack"
        direction={{ xs: "column", md: "row", "3xl": "row-reverse" }}
        spacing={[1, null, 2, 3]}
      >
        <span>A</span>
        <span>B</span>
      </Stack>
      <Stack
        id="mixed"
        direction={["row", null, "column"]}
        spacing={{ xs: 1, md: 3 }}
      >
        <span>A</span>
        <span>B</span>
      </Stack>
      <Stack
        id="gap"
        direction={{ xs: "column", lg: "row" }}
        spacing={[1, 2]}
        useFlexGap
      />
      <ButtonGroup id="buttons" spacing={{ xs: 0, tablet: 2, "3xl": 1 }} />
      <ToggleButtonGroup id="toggle" spacing={[0, 1, null, 3]} />
      <Skeleton
        id="skeleton"
        variant="rectangular"
        width={{ xs: 120, tablet: 160, "3xl": 220 }}
        height={[8, 12, 16, 20]}
      />
      <Container id="fixed" fixed maxWidth={false} />
      <Container id="limited" fixed maxWidth={tablet} />
      <Container id="wide" maxWidth={wide} />
      <ModalDialog id="dialog" minWidth="tablet" maxWidth="md" />
      <ModalDialog id="raw" minWidth={280} maxWidth="40rem" />
      <Grid
        id="parent"
        container
        style={{ width: 800 }}
        columns={{ xs: 8, "3xl": 16 }}
        spacing={{ xs: 1, md: 2 }}
        columnSpacing={{ xs: 0, tablet: 2, "3xl": 3 }}
        direction={{ xs: "row", "3xl": "row-reverse" }}
      >
        <Grid
          id="child"
          container
          size={8}
          columns={{ md: 10 }}
          rowSpacing={{ tablet: 3 }}
          slotProps={{
            root: ({ columns, rowSpacing }) => ({
              "data-slots": JSON.stringify([columns, rowSpacing]),
            }),
          }}
        >
          <Grid
            id="grandchild"
            container
            size={4}
            offset={{ tablet: 1, md: 0 }}
          >
            <Grid size={2} />
          </Grid>
        </Grid>
        <Grid
          id="history"
          size={{ xs: "auto", tablet: "grow", md: 2, lg: false, "3xl": 1 }}
        />
      </Grid>
    </BreakpointProvider>
  );
}
