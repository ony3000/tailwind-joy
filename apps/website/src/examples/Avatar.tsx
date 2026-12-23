import { Avatar, AvatarGroup } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  variant,
  color,
  image,
  overlap,
}: Settings<"Avatar">) {
  const portrait = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
    <rect width="40" height="40" fill="#bfdbfe"/>
    <circle cx="20" cy="15" r="9" fill="#f4b795"/>
    <path d="M10 16Q8 1 21 4Q31 5 30 15L19 10Z" fill="#253961"/>
    <circle cx="20" cy="41" r="15" fill="#4167bd"/>
  </svg>`;
  return (
    <AvatarGroup
      size={size}
      color={color}
      variant={variant}
      className={overlap ? "" : "[--AvatarGroup-gap:4px]"}
    >
      <Avatar
        alt="Mina"
        src={
          image
            ? "data:image/svg+xml," + encodeURIComponent(portrait)
            : undefined
        }
      >
        M
      </Avatar>
      <Avatar>JK</Avatar>
      <Avatar>SY</Avatar>
      <Avatar>+2</Avatar>
    </AvatarGroup>
  );
}
