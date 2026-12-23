import { useState } from "react";
import {
  List,
  ListSubheader,
  ListItem,
  ListItemButton,
  ListItemDecorator,
  ListItemContent,
  ListDivider,
  Typography,
} from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  variant,
  color,
  sticky,
  t,
}: Settings<"List">) {
  const [active, setActive] = useState(0);
  const items = [
    [t("Inbox", "받은 편지함"), t("New messages", "새 메시지")],
    [t("Starred", "중요"), t("Saved for later", "나중에 읽을 메시지")],
    [t("Archive", "보관함"), t("Older messages", "이전 메시지")],
  ];
  return (
    <List
      className={
        sticky ? "w-72 max-h-40 overflow-auto rounded-xl" : "w-72 rounded-xl"
      }
      size={size}
      variant={variant}
      color={color}
    >
      <ListSubheader component="li" sticky={sticky}>
        {t("Mailboxes", "편지함")}
      </ListSubheader>
      <ListDivider aria-hidden />
      {items.map(([title, note], index) => (
        <ListItem key={title}>
          <ListItemButton
            selected={active === index}
            onClick={() => setActive(index)}
          >
            <ListItemDecorator aria-hidden>
              {["✉", "★", "▣"][index]}
            </ListItemDecorator>
            <ListItemContent>
              {title}
              <Typography level="body-sm">{note}</Typography>
            </ListItemContent>
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
