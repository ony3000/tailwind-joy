import { useState } from "react";
import {
  Accordion,
  AccordionGroup,
  AccordionSummary,
  AccordionDetails,
  Avatar,
  Badge,
  Button,
  ButtonGroup,
  Card,
  CardOverflow,
  CardContent,
  CardActions,
  Chip,
  ChipDelete,
  IconButton,
  Link,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  ListDivider,
  ListSubheader,
  RadioGroup,
  Radio,
  Sheet,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Table,
  Typography,
  SvgIcon,
  ToggleButtonGroup,
} from "tailwind-joy";
import { record } from "../render";

const combinations = [
  { variant: "plain", color: "primary", size: "sm" },
  { variant: "outlined", color: "success", size: "lg" },
  { variant: "soft", color: "warning", size: "md" },
  { variant: "solid", color: "danger", size: "sm" },
  { variant: "soft", color: "neutral", size: "lg" },
] as const;
const symbol = (
  <SvgIcon>
    <path d="M4 4h16v16H4z" />
  </SvgIcon>
);

export function ListVariants() {
  return (
    <div className="row">
      {combinations.map(({ variant, color, size }, i) => (
        <List
          key={i}
          variant={variant}
          color={color}
          size={size}
          style={{ width: 280 }}
        >
          <ListSubheader variant={variant} color={color} sticky>
            Items {i}
          </ListSubheader>
          <ListItem
            startAction={<IconButton aria-label="Save">{symbol}</IconButton>}
            endAction={
              <IconButton size="sm" aria-label="More">
                +
              </IconButton>
            }
          >
            <ListItemButton
              variant={variant}
              color={color}
              selected={i % 2 === 0}
              onClick={() => record("select", i)}
            >
              <ListItemDecorator>{symbol}</ListItemDecorator>
              <ListItemContent>Open {i}</ListItemContent>
            </ListItemButton>
          </ListItem>
          <ListDivider inset="gutter" />
          <ListItem variant={variant} color={color}>
            <ListItemDecorator>
              <Avatar>A</Avatar>
            </ListItemDecorator>
            Other
          </ListItem>
        </List>
      ))}
      <List
        orientation="horizontal"
        wrap
        marker="decimal"
        component="ol"
        style={{ width: 220 }}
      >
        <ListItem>Welcome</ListItem>
        <ListDivider />
        <ListItem>Check</ListItem>
        <ListItem>Continue</ListItem>
      </List>
    </div>
  );
}

export function AccordionVariants() {
  const [current, select] = useState(-1);
  return (
    <div className="column">
      {combinations.map((params, i) => (
        <AccordionGroup
          key={i}
          {...params}
          style={{ width: 380 }}
          disableDivider={i % 2 === 0}
          transition={{ initial: "0.3s ease-in", expanded: "0.1s ease-out" }}
        >
          <Accordion
            expanded={current === i}
            onChange={(_, next) => {
              record(i, next);
              select(next ? i : -1);
            }}
          >
            <AccordionSummary indicator={symbol}>Open {i}</AccordionSummary>
            <AccordionDetails>
              <Typography>Details {i}</Typography>
            </AccordionDetails>
          </Accordion>
          <Accordion variant={params.variant} color={params.color}>
            <AccordionSummary indicator={null}>Other {i}</AccordionSummary>
            <AccordionDetails>Read more</AccordionDetails>
          </Accordion>
        </AccordionGroup>
      ))}
    </div>
  );
}

export function TabVariants() {
  return (
    <div className="column">
      {combinations.map((params, i) => (
        <Tabs
          key={i}
          {...params}
          style={{ width: 490 }}
          orientation={i % 2 ? "vertical" : "horizontal"}
          onChange={(_, v) => record(i, v)}
        >
          <TabList
            variant={params.variant}
            color={params.color}
            underlinePlacement={i % 2 ? "left" : "top"}
            tabFlex={1}
          >
            <Tab
              orientation="vertical"
              indicatorPlacement={i % 2 ? "left" : "top"}
            >
              {symbol} First {i}
            </Tab>
            <Tab color={params.color} variant={params.variant} indicatorInset>
              Next {i}
            </Tab>
          </TabList>
          <TabPanel value={0}>Content</TabPanel>
          <TabPanel value={1}>Result {i}</TabPanel>
        </Tabs>
      ))}
    </div>
  );
}

export function TableVariants() {
  const axes = [
    "none",
    "x",
    "xBetween",
    "y",
    "yBetween",
    "both",
    "bothBetween",
  ] as const;
  return (
    <div className="row">
      {axes.map((axis, i) => (
        <Table
          key={i}
          {...combinations[i % 5]}
          style={{ width: 284 }}
          borderAxis={axis}
          stripe={i % 2 ? "even" : "3n+1"}
          hoverRow
          noWrap
          aria-label={axis}
        >
          <caption>{axis}</caption>
          <thead>
            <tr>
              <th colSpan={2}>Quarter</th>
            </tr>
            <tr>
              <th>Name</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map((n) => (
              <tr key={n}>
                <th scope="row">
                  Task {i}-{n}
                </th>
                <td>{n}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th>Total</th>
              <td>10</td>
            </tr>
          </tfoot>
        </Table>
      ))}
    </div>
  );
}

export function Segments() {
  const [picked, set] = useState<string | null>("a");
  return (
    <div className="column">
      {combinations.map((params, i) => (
        <div key={i} className="row">
          <ButtonGroup
            {...params}
            orientation={i % 2 ? "vertical" : "horizontal"}
            buttonFlex="1 0 auto"
            spacing={[0, 1, 2]}
            style={{ width: 190 }}
          >
            <Button>Approve</Button>
            <Button disabled>Hold</Button>
            <IconButton aria-label="more">{symbol}</IconButton>
          </ButtonGroup>
          <ToggleButtonGroup
            {...params}
            value={picked}
            onChange={(_, v) => {
              record("pick", v);
              set(v);
            }}
          >
            <Button value="a">One</Button>
            <IconButton value="b" aria-label={"Two " + i}>
              {symbol}
            </IconButton>
            <Button value="c">End</Button>
          </ToggleButtonGroup>
          <RadioGroup
            {...params}
            orientation="horizontal"
            defaultValue="m"
            disableIcon
          >
            <Radio value="m" label="Morning" />
            <Radio value="e" label={"Evening " + i} />
          </RadioGroup>
        </div>
      ))}
    </div>
  );
}

export function CardVariants() {
  return (
    <div className="row">
      {combinations.map((params, i) => (
        <Card key={i} {...params} style={{ width: 240 }}>
          <CardOverflow {...{ variant: params.variant, color: params.color }}>
            <CardContent>
              <Typography level="title-lg">Heading {i}</Typography>
            </CardContent>
          </CardOverflow>
          <CardContent>
            <Typography level="body-sm">Details</Typography>
            <Chip
              {...params}
              startDecorator={symbol}
              endDecorator={
                <ChipDelete
                  aria-label="Delete"
                  onDelete={() => record("delete", i)}
                />
              }
            >
              Saved
            </Chip>
          </CardContent>
          <CardActions
            orientation={i % 2 ? "vertical" : "horizontal"}
            buttonFlex={1}
          >
            <Button>Save</Button>
            <Button variant="plain">Ignore</Button>
          </CardActions>
        </Card>
      ))}
      <Sheet variant="soft" className="row" style={{ padding: 12 }}>
        {combinations.map((params, i) => (
          <Badge
            key={i}
            {...params}
            badgeContent={i * 100}
            max={150}
            showZero
            badgeInset={i % 2 ? "14%" : "0px 3px 2px 4px"}
            anchorOrigin={{
              horizontal: i % 2 ? "left" : "right",
              vertical: i % 3 ? "bottom" : "top",
            }}
          >
            <Avatar {...params}>A</Avatar>
          </Badge>
        ))}
      </Sheet>
      <div className="row">
        {combinations.map(({ variant, color }, i) => (
          <Link
            key={i}
            color={color}
            variant={variant}
            startDecorator={symbol}
            endDecorator="→"
            href={"#" + i}
          >
            View {i}
          </Link>
        ))}
      </div>
    </div>
  );
}
