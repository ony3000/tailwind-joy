import { useState } from "react";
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
  Modal,
  ModalDialog,
  ModalClose,
  ModalOverflow,
  DialogTitle,
  DialogContent,
  DialogActions,
  Drawer,
  Select,
  Option,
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

export function Dialogs() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Show dialog</Button>
      <Modal
        open={open}
        slotProps={{ backdrop: { "data-testid": "backdrop" } }}
        onClose={(_, reason) => {
          record(reason);
          setOpen(false);
        }}
      >
        <ModalDialog minWidth={320} maxWidth="sm">
          <ModalClose aria-label="Close" />
          <DialogTitle>Settings</DialogTitle>
          <DialogContent>Change your language</DialogContent>
          <Select
            aria-label="Language"
            defaultValue="en"
            onChange={(_, v) => record("lang", v)}
          >
            <Option value="en">English</Option>
            <Option value="ko">Korean</Option>
          </Select>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Apply</Button>
            <Button variant="plain">Undo</Button>
          </DialogActions>
        </ModalDialog>
      </Modal>
    </>
  );
}

export function LongDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open overflow</Button>
      <Modal
        open={open}
        disablePortal
        onClose={(_, reason) => {
          record(reason);
          setOpen(false);
        }}
      >
        <ModalOverflow data-testid="overflow">
          <ModalDialog variant="soft" size="sm" color="success">
            <DialogTitle>Reading list</DialogTitle>
            <DialogContent>
              {Array.from({ length: 55 }, (_, i) => (
                <span key={i}>Chapter {i + 1}</span>
              ))}
            </DialogContent>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </>
  );
}
export function Drawers() {
  const [anchor, setAnchor] = useState<"right" | "bottom">("right");
  const [open, setOpen] = useState(false);
  const show = (side: typeof anchor) => {
    setAnchor(side);
    setOpen(true);
  };
  return (
    <div className="row">
      <Button onClick={() => show("right")}>Side</Button>
      <Button onClick={() => show("bottom")}>Bottom</Button>
      <Drawer
        open={open}
        anchor={anchor}
        color="primary"
        variant="soft"
        size="sm"
        onClose={(_, reason) => {
          record(reason);
          setOpen(false);
        }}
      >
        <ModalClose aria-label="Dismiss" />
        <DialogTitle>Details</DialogTitle>
        <DialogContent>Drawer contents</DialogContent>
      </Drawer>
    </div>
  );
}
