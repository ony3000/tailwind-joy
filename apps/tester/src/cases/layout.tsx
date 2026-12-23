import { useState } from "react";
import {
  Avatar,
  AvatarGroup,
  Badge,
  Skeleton,
  LinearProgress,
  Table,
  Box,
  Container,
  Stack,
  Grid,
  Divider,
  Sheet,
  AspectRatio,
  Link,
  Breadcrumbs,
  Typography,
  Button,
} from "tailwind-joy";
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

export function Content() {
  return (
    <div className="column">
      <Breadcrumbs aria-label="Navigation" size="sm" separator=">">
        <Link href="#home" onClick={() => record("home")}>
          Home
        </Link>
        <Link href="#docs" color="neutral" underline="always">
          Docs
        </Link>
        <Typography>Current</Typography>
      </Breadcrumbs>
      <div className="row">
        <Link
          level="title-lg"
          variant="soft"
          color="danger"
          startDecorator="!"
          endDecorator="?"
        >
          Message
        </Link>
        <Link disabled>Disabled</Link>
        <Link color="success" underline="none">
          Green
        </Link>
      </div>
      <div className="row">
        <Sheet component="section" style={{ padding: 12 }}>
          Plain
        </Sheet>
        <Sheet variant="outlined" style={{ padding: 12 }}>
          Border
        </Sheet>
        <Sheet
          color="primary"
          variant="solid"
          invertedColors
          style={{ padding: 12 }}
        >
          <Typography>Inverse</Typography>
          <Button variant="soft">Read</Button>
        </Sheet>
        <Sheet
          color="success"
          variant="soft"
          invertedColors
          style={{ padding: 12 }}
        >
          <Typography>Inverse</Typography>
          <Button>Save</Button>
        </Sheet>
      </div>
      <div className="row">
        <AspectRatio ratio="4/3" style={{ width: 160 }}>
          <div>Picture</div>
        </AspectRatio>
        <AspectRatio maxHeight={60} style={{ width: 240 }} variant="outlined">
          <span>Wide</span>
        </AspectRatio>
      </div>
    </div>
  );
}

export function Avatars() {
  const [bad, setBad] = useState(false);
  return (
    <div className="column">
      <AvatarGroup size="sm" color="primary">
        <Avatar>A</Avatar>
        <Avatar>B</Avatar>
        <Avatar variant="outlined" color="danger">
          C
        </Avatar>
        <Avatar />
      </AvatarGroup>
      <div className="row">
        <Avatar
          size="lg"
          onClick={() => setBad(true)}
          alt="Taylor"
          src={
            bad
              ? "/missing.png"
              : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Crect width='12' height='12' fill='teal'/%3E%3C/svg%3E"
          }
        />
        <Badge badgeContent={bad ? 2 : 103} color="danger" badgeInset="4px 2px">
          <Avatar>J</Avatar>
        </Badge>
        <Badge badgeContent={0}>
          <Avatar>S</Avatar>
        </Badge>
        <Badge
          badgeContent={0}
          showZero
          variant="soft"
          size="lg"
          anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
        >
          <Avatar>Q</Avatar>
        </Badge>
        <Badge variant="outlined" size="sm" color="warning">
          <Avatar>T</Avatar>
        </Badge>
      </div>
    </div>
  );
}

export function Loading() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", width: 320, gap: 14 }}>
      <LinearProgress />
      <LinearProgress
        determinate
        value={loading ? 36 : 100}
        thickness={12}
        variant="solid"
        color="success"
      />
      <LinearProgress
        determinate
        value={75}
        size="sm"
        variant="outlined"
        color="danger"
      />
      <Skeleton
        loading={loading}
        variant="rectangular"
        animation="wave"
        height={40}
        width={0.8}
      >
        <span>Revealed</span>
      </Skeleton>
      <Skeleton loading={loading} variant="text" level="h2" />
      <Skeleton
        loading={loading}
        variant="circular"
        animation={false}
        width={32}
        height={32}
      />
      <Typography>
        <Skeleton loading={loading}>Title</Skeleton>
      </Typography>
      <Button onClick={() => setLoading(false)}>Load</Button>
    </div>
  );
}

export function Tables() {
  return (
    <div
      style={{ height: 210, width: 500, overflow: "auto" }}
      data-testid="scroll"
    >
      <Table
        hoverRow
        stripe="odd"
        borderAxis="bothBetween"
        stickyHeader
        stickyFooter
        noWrap
      >
        <caption>Order details</caption>
        <thead>
          <tr>
            <th>Name</th>
            <th>Unit</th>
            <th>Cost</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 8 }, (_, i) => (
            <tr key={i}>
              <th scope="row">Row {i}</th>
              <td>
                <Typography>Quantity {i}</Typography>
              </td>
              <td>Long text here with number {i}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Total</td>
            <td>8</td>
            <td>23</td>
          </tr>
        </tfoot>
      </Table>
    </div>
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
        {/* Joy indexes a mixed array by the other prop's named keys. The
            package test checks Tailwind Joy's independent array ordering. */}
        <Stack
          spacing={{ xs: 1, md: 3 }}
          direction={{ xs: "row", md: "column" }}
        >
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
