import { useState } from "react";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemDecorator,
  ListItemContent,
  ListSubheader,
  ListDivider,
  IconButton,
} from "tailwind-joy";
import { record } from "../render";

export function Lists() {
  const [selected, setSelected] = useState(false);
  return (
    <div className="column" style={{ width: 360 }}>
      <List aria-label="Folder" variant="outlined" style={{ width: "100%" }}>
        <ListItem>
          <ListItemButton
            selected={selected}
            onClick={() => {
              record("choose");
              setSelected(!selected);
            }}
          >
            <ListItemDecorator>+</ListItemDecorator>
            <ListItemContent>Add</ListItemContent>
          </ListItemButton>
        </ListItem>
        <ListDivider inset="startContent" />
        <ListItem nested>
          <ListSubheader id="title">Archive</ListSubheader>
          <List size="sm">
            <ListItem>
              <ListItemButton disabled>Old</ListItemButton>
            </ListItem>
            <ListItem
              endAction={
                <IconButton size="sm" aria-label="More">
                  ...
                </IconButton>
              }
            >
              <ListItemButton variant="soft" color="primary">
                Saved
              </ListItemButton>
            </ListItem>
          </List>
        </ListItem>
      </List>
      <List size="lg" orientation="horizontal" variant="soft">
        <ListItem>Start</ListItem>
        <ListDivider inset="gutter" />
        <ListItem>
          <ListItemButton orientation="vertical">
            <ListItemDecorator>A</ListItemDecorator>End
          </ListItemButton>
        </ListItem>
      </List>
      <List component="ol" marker="decimal" size="sm">
        <ListItem>First</ListItem>
        <ListItem>Second</ListItem>
      </List>
    </div>
  );
}
