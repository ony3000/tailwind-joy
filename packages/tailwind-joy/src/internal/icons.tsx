import {
  MdCheck,
  MdHorizontalRule,
  MdUnfoldMore,
  MdArrowDropDown,
  MdKeyboardArrowDown,
  MdPerson,
  MdClose,
} from "react-icons/md";
import type { IconType } from "react-icons";

function icon(Icon: IconType, name: string) {
  return function Indicator({
    className = "",
    ...props
  }: React.ComponentProps<IconType>) {
    return (
      <Icon
        data-testid={name + "Icon"}
        className={`tj-SvgIcon-root tj-defaultColor ${className}`}
        aria-hidden="true"
        focusable="false"
        {...props}
      />
    );
  };
}

export const CheckIcon = icon(MdCheck, "Check");
export const IndeterminateIcon = icon(MdHorizontalRule, "HorizontalRule");
export const UnfoldIcon = icon(MdUnfoldMore, "Unfold");
export const ArrowDropDownIcon = icon(MdArrowDropDown, "ArrowDropDown");
export const KeyboardArrowDownIcon = icon(
  MdKeyboardArrowDown,
  "KeyboardArrowDown",
);
export const PersonIcon = icon(MdPerson, "Person");
export const CloseIcon = icon(MdClose, "Close");

export const Cancel = icon(MdClose, "Cancel");
