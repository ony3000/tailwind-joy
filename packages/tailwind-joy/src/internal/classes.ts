import clsx, { type ClassValue } from "clsx";

// Slots are unique to a component. State classes are shared so that e.g.
// an outlined button and an outlined checkbox can use the same CSS.
export function slotClasses<Key extends string>(
  name: string,
  slots: Record<Key, ClassValue[]>,
): Record<Key, string> {
  const result = {} as Record<Key, string>;
  for (const key in slots) {
    result[key] = clsx(
      `tj-${name}-${key}`,
      slots[key].map((value) => value && value !== key && `tj-${value}`),
    );
  }
  return result;
}

export function modifier(name: string, value?: string | null) {
  return value && `tj-${name}${value[0].toUpperCase()}${value.slice(1)}`;
}

export function palette({
  color,
  variant,
}: {
  color?: string;
  variant?: string;
}) {
  return clsx(modifier("color", color), modifier("variant", variant));
}
