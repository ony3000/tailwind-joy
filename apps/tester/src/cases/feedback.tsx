import { useState } from "react";
import {
  Alert,
  Button,
  IconButton,
  Tooltip,
  Snackbar,
  Typography,
} from "tailwind-joy";
import { record } from "../render";

export function Alerts() {
  const [dismissed, dismiss] = useState(false);
  return (
    <div className="column">
      <Alert startDecorator="!" color="warning" size="sm">
        Proceed with care
      </Alert>
      {!dismissed && (
        <Alert
          color="success"
          variant="solid"
          invertedColors
          style={{ width: 320 }}
          startDecorator="+"
          endDecorator={
            <IconButton
              size="sm"
              variant="plain"
              aria-label="Dismiss"
              onClick={() => {
                record("dismiss");
                dismiss(true);
              }}
            >
              x
            </IconButton>
          }
        >
          <Typography>Complete</Typography>
        </Alert>
      )}
      <Alert
        component="aside"
        role="status"
        variant="outlined"
        color="danger"
        size="lg"
        slotProps={{ endDecorator: (state) => ({ "data-testid": state.size }) }}
        endDecorator={
          <Button variant="soft" color="danger">
            Retry
          </Button>
        }
      >
        Offline
      </Alert>
    </div>
  );
}

export function Tips() {
  return (
    <div style={{ margin: 64 }} className="row">
      <Tooltip
        title="More information"
        describeChild
        arrow
        enterDelay={250}
        leaveDelay={120}
        onOpen={() => record("open")}
        onClose={() => record("close")}
      >
        <Button>Help</Button>
      </Tooltip>
      <Tooltip
        title="Edit"
        arrow
        placement="right"
        variant="outlined"
        size="sm"
        color="primary"
      >
        <IconButton>+</IconButton>
      </Tooltip>
    </div>
  );
}
export function Notifications() {
  const [open, setOpen] = useState<boolean | null>(null);
  return (
    <div className="row">
      <Button
        onClick={() => {
          record("show");
          setOpen(true);
        }}
      >
        Notify
      </Button>
      <Button>Outside</Button>
      {open !== null && (
        <Snackbar
          open={open}
          data-testid="notice"
          animationDuration={200}
          autoHideDuration={3000}
          resumeHideDuration={600}
          onUnmount={() => record("unmount")}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          startDecorator="!"
          endDecorator={<Button size="sm">Undo</Button>}
          onClose={(_, reason) => {
            record(reason);
            setOpen(false);
          }}
        >
          Saved
        </Snackbar>
      )}
    </div>
  );
}
