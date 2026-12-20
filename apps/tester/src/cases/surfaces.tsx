import {
  Card,
  CardOverflow,
  CardCover,
  CardContent,
  CardActions,
  Typography,
  Button,
  Divider,
  AspectRatio,
} from "tailwind-joy";
import { record } from "../render";

export function Cards() {
  return (
    <div className="row">
      <Card component="article" style={{ width: 250 }}>
        <CardOverflow>
          <AspectRatio ratio="3/1">
            <span>Preview</span>
          </AspectRatio>
        </CardOverflow>
        <CardContent>
          <Typography level="title-md">Product</Typography>
          <span>Ready</span>
        </CardContent>
        <Divider />
        <CardActions buttonFlex={1}>
          <Button size="sm" onClick={() => record("buy")}>
            Buy
          </Button>
          <Button size="sm" variant="plain">
            Save
          </Button>
        </CardActions>
        <CardOverflow color="primary" variant="soft">
          <CardContent>Free shipping</CardContent>
        </CardOverflow>
      </Card>
      <Card orientation="horizontal" size="sm" variant="soft" color="success">
        <CardOverflow variant="solid" color="success">
          <span>01</span>
        </CardOverflow>
        <CardContent orientation="horizontal">Report</CardContent>
        <Divider />
        <CardActions>
          <Button size="sm">View</Button>
        </CardActions>
      </Card>
      <Card
        size="lg"
        variant="solid"
        color="primary"
        invertedColors
        style={{ width: 180 }}
      >
        <CardCover>
          <div
            style={{
              background: "linear-gradient(45deg, #194287, transparent)",
            }}
          />
        </CardCover>
        <CardContent>Get started</CardContent>
        <CardActions>
          <Button>Next</Button>
        </CardActions>
      </Card>
    </div>
  );
}
