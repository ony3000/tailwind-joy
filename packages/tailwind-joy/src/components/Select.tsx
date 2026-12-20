"use client";
import * as React from "react";
import clsx from "clsx";
import type { OverrideProps, DefaultComponentProps } from "@mui/types";
import {
  unstable_capitalize as capitalize,
  unstable_useForkRef as useForkRef,
} from "@mui/utils";
import ListProvider from "./ListProvider.js";
import GroupListContext from "./GroupListContext.js";
import useSlot from "../internal/useSlot.js";
import FormControlContext from "./FormControlContext.js";
import { slotClasses, palette, modifier } from "../internal/classes.js";
import { Popper, type PopperProps } from "../internal/Popper.js";
import {
  useSelect,
  SelectProvider,
  type SelectValue,
} from "../internal/useSelect/index.js";
import type { SelectOption } from "../internal/useOption/index.js";
import { UnfoldIcon as Unfold } from "../internal/icons.js";
import type {
  SelectOwnProps,
  SelectOwnerState,
  SelectSlotsAndSlotProps,
  SelectTypeMap,
} from "./SelectProps.js";
import type { ListOwnerState } from "./ListProps.js";
import { VariantColorProvider } from "../internal/variantColor.js";

function defaultRenderValue<OptionValue>(
  selectedOptions:
    | SelectOption<OptionValue>
    | SelectOption<OptionValue>[]
    | null,
) {
  if (Array.isArray(selectedOptions)) {
    return (
      <React.Fragment>
        {selectedOptions.map((o) => o.label).join(", ")}
      </React.Fragment>
    );
  }

  return selectedOptions?.label ?? "";
}
const defaultModifiers: PopperProps["modifiers"] = [
  {
    name: "offset",
    options: {
      offset: [0, 4],
    },
  },
  {
    // popper will have the same width as root element when open
    name: "equalWidth",
    enabled: true,
    phase: "beforeWrite",
    requires: ["computeStyles"],
    fn: ({ state }) => {
      state.styles.popper.width = `${state.rects.reference.width}px`;
    },
  },
];
const useUtilityClasses = (ownerState: SelectOwnerState<any, boolean>) => {
  const { color, disabled, focusVisible, size, variant, open, multiple } =
    ownerState;

  const slots = {
    root: [
      "root",
      disabled && "disabled",
      focusVisible && "focusVisible",
      open && "expanded",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
      multiple && "multiple",
    ],
    button: ["button"],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
    indicator: ["indicator", open && "expanded"],
    listbox: ["listbox", open && "expanded", disabled && "disabled"],
  };

  return slotClasses("Select", slots);
};

const Select = React.forwardRef(function Select<
  OptionValue extends {},
  Multiple extends boolean,
>(
  inProps: SelectOwnProps<OptionValue, Multiple>,
  ref: React.ForwardedRef<any>,
) {
  const props = inProps;

  const {
    action,
    autoFocus,
    children,
    defaultValue,
    defaultListboxOpen = false,
    disabled: disabledExternalProp,
    getSerializedValue,
    placeholder,
    listboxId,
    listboxOpen: listboxOpenProp,
    onChange,
    onListboxOpenChange,
    onClose,
    renderValue: renderValueProp,
    required = false,
    value: valueProp,
    size: sizeProp = "md",
    variant = "outlined",
    color: colorProp = "neutral",
    startDecorator,
    endDecorator,
    indicator = <Unfold />,
    // props to forward to the button (all handlers should go through slotProps.button)
    "aria-describedby": ariaDescribedby,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    id,
    name,
    multiple = false as Multiple,
    slots = {},
    slotProps = {},
    ...other
  } = props as typeof inProps & {
    // need to cast types because SelectOwnProps does not have these properties
    "aria-describedby"?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    id?: string;
    name?: string;
  };

  const formControl = React.useContext(FormControlContext);

  const disabledProp =
    inProps.disabled ?? formControl?.disabled ?? disabledExternalProp;
  const size = inProps.size ?? formControl?.size ?? sizeProp;
  const color =
    inProps.color ??
    (formControl?.error ? "danger" : (formControl?.color ?? colorProp));

  const renderValue: (
    option: SelectValue<SelectOption<OptionValue>, Multiple>,
  ) => React.ReactNode = renderValueProp ?? defaultRenderValue;

  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  const rootRef = React.useRef<HTMLElement>(null);
  const buttonRef = React.useRef<HTMLElement>(null);

  const handleRef = useForkRef(ref, rootRef);

  React.useImperativeHandle(
    action,
    () => ({
      focusVisible: () => {
        buttonRef.current?.focus();
      },
    }),
    [],
  );

  React.useEffect(() => {
    setAnchorEl(rootRef.current);
  }, []);

  React.useEffect(() => {
    if (autoFocus) {
      buttonRef.current!.focus();
    }
  }, [autoFocus]);

  const handleOpenChange = React.useCallback(
    (isOpen: boolean) => {
      onListboxOpenChange?.(isOpen);
      if (!isOpen) {
        onClose?.();
      }
    },
    [onClose, onListboxOpenChange],
  );

  const {
    buttonActive,
    buttonFocusVisible,
    contextValue,
    disabled,
    getButtonProps,
    getListboxProps,
    getHiddenInputProps,
    getOptionMetadata,
    open: listboxOpen,
    value,
  } = useSelect({
    buttonRef,
    defaultOpen: defaultListboxOpen,
    defaultValue,
    disabled: disabledProp,
    getSerializedValue,
    listboxId,
    multiple,
    name,
    required,
    onChange,
    onOpenChange: handleOpenChange,
    open: listboxOpenProp,
    value: valueProp,
  });

  const ownerState: SelectOwnerState<OptionValue, Multiple> = {
    ...props,
    active: buttonActive,
    defaultListboxOpen,
    disabled,
    focusVisible: buttonFocusVisible,
    open: listboxOpen,
    renderValue,
    value,
    size,
    variant,
    color,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = {
    ...other,
    slots,
    slotProps,
  } as SelectSlotsAndSlotProps<boolean> & typeof other;

  const selectedOption = React.useMemo(() => {
    let selectedOptionsMetadata: SelectValue<
      SelectOption<OptionValue>,
      Multiple
    >;
    if (multiple) {
      selectedOptionsMetadata = (value as OptionValue[])
        .map((v) => getOptionMetadata(v))
        .filter((o) => o !== undefined) as SelectValue<
        SelectOption<OptionValue>,
        Multiple
      >;
    } else {
      selectedOptionsMetadata = (getOptionMetadata(value as OptionValue) ??
        null) as SelectValue<SelectOption<OptionValue>, Multiple>;
    }

    return selectedOptionsMetadata;
  }, [getOptionMetadata, value, multiple]);

  const [SlotRoot, rootProps] = useSlot("root", {
    ref: handleRef,
    className: [classes.root, "tj-surface"],
    elementType: "div",
    externalForwardedProps,
    ownerState: ownerState as SelectOwnerState<any, boolean>,
  });

  const [SlotButton, buttonProps] = useSlot("button", {
    additionalProps: {
      "aria-describedby": ariaDescribedby ?? formControl?.["aria-describedby"],
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby ?? formControl?.labelId,
      "aria-required": required ? "true" : undefined,
      id: id ?? formControl?.htmlFor,
      name,
    },
    className: [classes.button, value == null && "tj-placeholder"],
    elementType: "button",
    externalForwardedProps,
    getSlotProps: getButtonProps,
    ownerState: ownerState as SelectOwnerState<any, boolean>,
  });

  const [ListboxRoot, listboxProps, listboxState] = useSlot("listbox", {
    additionalProps: {
      anchorEl,
      open: listboxOpen,
      placement: "bottom" as const,
      keepMounted: true,
    },
    className: classes.listbox,
    elementType: "ul",
    externalForwardedProps,
    getSlotProps: getListboxProps,
    ownerState: {
      ...ownerState,
      nesting: false,
      row: false,
      wrap: false,
    } as SelectOwnerState<any, boolean> & ListOwnerState,
    getSlotOwnerState: (mergedProps) => ({
      size: mergedProps.size || size,
      variant: mergedProps.variant || variant,
      color:
        mergedProps.color || (!mergedProps.disablePortal ? colorProp : color),
      disableColorInversion: !mergedProps.disablePortal,
    }),
  });

  const [SlotStartDecorator, startDecoratorProps] = useSlot("startDecorator", {
    className: classes.startDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState: ownerState as SelectOwnerState<any, boolean>,
  });

  const [SlotEndDecorator, endDecoratorProps] = useSlot("endDecorator", {
    className: classes.endDecorator,
    elementType: "span",
    externalForwardedProps,
    ownerState: ownerState as SelectOwnerState<any, boolean>,
  });

  const [SlotIndicator, indicatorProps] = useSlot("indicator", {
    className: classes.indicator,
    elementType: "span",
    externalForwardedProps,
    ownerState: ownerState as SelectOwnerState<any, boolean>,
  });

  const SlotListbox: React.ElementType = slots.listbox || Popper;
  // Wait for `listboxProps` because `slotProps.listbox` could be a function.
  const modifiers = React.useMemo(
    () => [...defaultModifiers, ...(listboxProps.modifiers || [])],
    [listboxProps.modifiers],
  );

  let displayValue = placeholder;

  if (
    (Array.isArray(selectedOption) && selectedOption.length > 0) ||
    (!Array.isArray(selectedOption) && !!selectedOption)
  ) {
    displayValue = renderValue(selectedOption);
  }

  return (
    <React.Fragment>
      <SlotRoot {...rootProps}>
        {startDecorator && (
          <SlotStartDecorator {...startDecoratorProps}>
            {startDecorator}
          </SlotStartDecorator>
        )}

        <SlotButton {...buttonProps}>{displayValue}</SlotButton>
        {endDecorator && (
          <SlotEndDecorator {...endDecoratorProps}>
            {endDecorator}
          </SlotEndDecorator>
        )}

        {indicator && (
          <SlotIndicator {...indicatorProps}>{indicator}</SlotIndicator>
        )}
        <input {...getHiddenInputProps()} />
      </SlotRoot>
      {anchorEl && (
        <SlotListbox
          {...listboxProps}
          className={clsx(
            listboxProps.className,
            "tj-List-root tj-listScope tj-surface",
            palette(listboxState),
            modifier("size", listboxState.size),
          )}
          modifiers={modifiers}
          {...(!props.slots?.listbox && {
            slots: { root: ListboxRoot },
          })}
        >
          <SelectProvider value={contextValue}>
            <VariantColorProvider variant={variant} color={colorProp}>
              <GroupListContext.Provider value="select">
                {/* for building grouped options */}
                <ListProvider nested>{children}</ListProvider>
              </GroupListContext.Provider>
            </VariantColorProvider>
          </SelectProvider>
        </SlotListbox>
      )}
    </React.Fragment>
  );
}) as SelectComponent;
interface SelectComponent {
  <
    OptionValue extends {},
    C extends React.ElementType,
    Multiple extends boolean = false,
  >(
    props: {
      /**
       * The component used for the root node.
       * Either a string to use a HTML element or a component.
       */
      component: C;
      multiple?: Multiple;
    } & OverrideProps<SelectTypeMap<OptionValue, Multiple>, C>,
  ): React.JSX.Element | null;
  <OptionValue extends {}, Multiple extends boolean = false>(
    props: {
      multiple?: Multiple;
    } & DefaultComponentProps<SelectTypeMap<OptionValue, Multiple>>,
  ): React.JSX.Element | null;
  propTypes?: any;
}
export default Select;
