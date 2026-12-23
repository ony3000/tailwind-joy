import { Grid, Sheet } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({ span, spacing, wrap }: Settings<"Grid">) {
  return (
    <Grid container spacing={spacing} wrap={wrap} className="w-full">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <Grid key={item} size={{ xs: 6, sm: span }}>
          <Sheet
            className="rounded-lg p-3 text-center"
            variant="soft"
            color="primary"
          >
            {item}
          </Sheet>
        </Grid>
      ))}
    </Grid>
  );
}
