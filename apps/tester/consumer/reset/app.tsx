import { useEffect } from "react";
import { Container, Stack } from "tailwind-joy";
import { Grid } from "tailwind-joy/components";
import { BreakpointProvider } from "./generated/tailwind-joy.js";

// @ts-expect-error Reset removed md from object props.
<Grid size={{ md: 6 }} />;
// @ts-expect-error Reset removed lg from named widths.
<Container maxWidth="lg" />;

export default function App() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);
  return (
    <BreakpointProvider>
      <Stack id="array" direction={["row", "column", "row-reverse"]} />
      <Stack id="object" direction={{ xs: "row", tablet: "column-reverse" }} />
      <Container id="fluid" />
      <Container id="desktop" maxWidth="desktop" />
    </BreakpointProvider>
  );
}
