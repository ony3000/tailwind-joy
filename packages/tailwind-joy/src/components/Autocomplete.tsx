"use client";
import * as React from "react";
import clsx from "clsx";
import {
  unstable_useForkRef as useForkRef,
  unstable_capitalize as capitalize,
} from "@mui/utils";
import Chip from "./Chip.js";
import ChipDelete from "./ChipDelete.js";
import List from "./List.js";
import ListProvider from "./ListProvider.js";
import ListSubheader from "./ListSubheader.js";
import ListItem from "./ListItem.js";
import FormControlContext from "./FormControlContext.js";
import useSlot from "../internal/useSlot.js";
import { slotClasses, palette, modifier } from "../internal/classes.js";
import type {
  AutocompleteProps,
  AutocompleteRenderGroupParams,
  AutocompleteRenderGetTagProps,
  AutocompleteOwnerState,
} from "./AutocompleteProps.js";
import {
  useAutocomplete,
  type AutocompleteGroupedOption,
} from "../internal/autocomplete/useAutocomplete.js";
import { Popper } from "../internal/Popper.js";
import {
  CloseIcon as ClearIcon,
  ArrowDropDownIcon,
} from "../internal/icons.js";
import {
  VariantColorProvider,
  getChildVariantAndColor,
} from "../internal/variantColor.js";

type OwnerState = Omit<
  AutocompleteOwnerState<any, any, any, any>,
  "onChange" | "defaultValue"
>;
const defaultIsActiveElementInListbox = (
  listboxRef: React.RefObject<HTMLElement | null>,
) =>
  listboxRef.current !== null &&
  listboxRef.current.contains(document.activeElement);
const defaultGetOptionLabel = (option: any) => option.label ?? option;
const defaultLimitTagsText = (more: string | number) => `+${more}`;
const defaultRenderGroup = (params: AutocompleteRenderGroupParams) => (
  <ListItem key={params.key} nested>
    <ListSubheader sticky>{params.group}</ListSubheader>
    <List>{params.children}</List>
  </ListItem>
);
const useUtilityClasses = (ownerState: OwnerState) => {
  const {
    disabled,
    focused,
    hasClearIcon,
    hasPopupIcon,
    popupOpen,
    variant,
    color,
    size,
    multiple,
  } = ownerState;

  const slots = {
    root: [
      "root",
      focused && "focused",
      hasClearIcon && "hasClearIcon",
      hasPopupIcon && "hasPopupIcon",
      variant && `variant${capitalize(variant)}`,
      color && `color${capitalize(color)}`,
      size && `size${capitalize(size)}`,
    ],
    wrapper: ["wrapper", multiple && "multiple"],
    input: ["input"],
    startDecorator: ["startDecorator"],
    endDecorator: ["endDecorator"],
    clearIndicator: ["clearIndicator"],
    popupIndicator: [
      "popupIndicator",
      popupOpen && "popupIndicatorOpen",
      disabled && "disabled",
    ],
    listbox: ["listbox"],
    option: ["option"],
    loading: ["loading"],
    noOptions: ["noOptions"],
    limitTag: ["limitTag"],
  };

  return slotClasses("Autocomplete", slots);
};

const Autocomplete = React.forwardRef(function Autocomplete(
  inProps: AutocompleteProps<any, any, any, any>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const props = inProps as AutocompleteProps<any, any, any, any> & {
    component?: React.ElementType;
  };

  const {
    "aria-describedby": ariaDescribedby,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    autoComplete,
    autoHighlight,
    autoSelect,
    autoFocus,
    blurOnSelect,
    clearIcon = <ClearIcon className="tj-fontSizeMd" />,
    clearOnBlur,
    clearOnEscape,
    clearText = "Clear",
    closeText = "Close",
    defaultValue,
    disableCloseOnSelect,
    disabledItemsFocusable,
    disableListWrap,
    disableClearable = false,
    disabled: disabledProp,
    endDecorator,
    error: errorProp = false,
    filterOptions,
    filterSelectedOptions,
    forcePopupIcon = "auto",
    freeSolo = false,
    getLimitTagsText = defaultLimitTagsText,
    getOptionDisabled,
    getOptionKey,
    getOptionLabel = defaultGetOptionLabel,
    handleHomeEndKeys,
    includeInputInList,
    isOptionEqualToValue,
    groupBy,
    id,
    inputValue: inputValueProp,
    limitTags = -1,
    loading = false,
    loadingText = "Loading…",
    multiple = false,
    name,
    noOptionsText = "No options",
    onChange,
    onClose,
    onHighlightChange,
    onInputChange,
    onOpen,
    open,
    openOnFocus,
    openText = "Open",
    options,
    placeholder,
    popupIcon = <ArrowDropDownIcon />,
    readOnly = false,
    renderGroup = defaultRenderGroup,
    renderOption: renderOptionProp,
    renderTags,
    required,
    type,
    startDecorator,
    size: sizeProp = "md",
    color: colorProp = "neutral",
    variant = "outlined",
    value: valueProp,
    component,
    selectOnFocus,
    slots = {},
    slotProps = {},
    ...other
  } = props;

  const formControl = React.useContext(FormControlContext);
  const error = inProps.error ?? formControl?.error ?? errorProp;
  const size = inProps.size ?? formControl?.size ?? sizeProp;
  const color =
    inProps.color ?? (error ? "danger" : (formControl?.color ?? colorProp));
  const disabled = disabledProp ?? formControl?.disabled ?? false;

  const {
    getRootProps,
    getInputProps,
    getPopupIndicatorProps,
    getClearProps,
    getTagProps,
    getListboxProps,
    getOptionProps,
    value,
    dirty,
    popupOpen,
    focused,
    focusedTag,
    anchorEl,
    setAnchorEl,
    inputValue,
    groupedOptions,
  } = useAutocomplete({
    ...props,
    id: id ?? formControl?.htmlFor,
    componentName: "Autocomplete",
    unstable_classNamePrefix: "tj",
    unstable_isActiveElementInListbox: defaultIsActiveElementInListbox,
  });

  const { onMouseDown: handleInputMouseDown } = getInputProps();
  const { onClick: handleRootOnClick } = getRootProps();
  const hasClearIcon = !disableClearable && !disabled && dirty && !readOnly;
  const hasPopupIcon =
    (!freeSolo || forcePopupIcon === true) && forcePopupIcon !== false;

  // If you modify this, make sure to keep the `AutocompleteOwnerState` type in sync.
  const ownerState = {
    instanceColor: inProps.color,
    ...props,
    value,
    disabled,
    focused,
    getOptionLabel,
    hasOptions: !!groupedOptions.length,
    hasClearIcon,
    hasPopupIcon,
    inputFocused: focusedTag === -1,
    popupOpen,
    size,
    color,
    variant,
  };

  const classes = useUtilityClasses(ownerState);
  const externalForwardedProps = { ...other, component, slots, slotProps };

  let selectedOptions;

  if (multiple && (value as Array<unknown>).length > 0) {
    const getCustomizedTagProps: AutocompleteRenderGetTagProps = (params) => {
      const { onDelete, ...tagProps } = getTagProps(params);
      return {
        disabled,
        size,
        onClick: onDelete,
        ...tagProps,
      };
    };

    if (renderTags) {
      selectedOptions = renderTags(
        value as Array<unknown>,
        getCustomizedTagProps,
        ownerState,
      );
    } else {
      selectedOptions = (value as Array<unknown>).map((option, index) => {
        const { key: endDecoratorKey, ...endDecoratorProps } =
          getCustomizedTagProps({ index });
        return (
          <Chip
            key={index}
            size={size}
            variant="soft"
            color="neutral"
            endDecorator={
              <ChipDelete key={endDecoratorKey} {...endDecoratorProps} />
            }
            className="tj-Autocomplete-tag"
          >
            {getOptionLabel(option)}
          </Chip>
        );
      });
    }
  }

  const rootRef = useForkRef(ref, setAnchorEl);

  const rootStateClasses = {
    ["tj-disabled"]: disabled,
    ["tj-error"]: error,
    ["tj-focused"]: focused,
    ["tj-formControl"]: Boolean(formControl),
  };

  const [SlotRoot, rootProps] = useSlot("root", {
    ref: rootRef,
    className: [
      classes.root,
      rootStateClasses,
      "tj-Input-root tj-surface",
      ownerState.instanceColor && "tj-explicitColor",
      multiple && "tj-multiple",
      startDecorator && "tj-withStart",
      endDecorator && "tj-withEnd",
    ],
    elementType: "div",
    externalForwardedProps,
    ownerState,
    getSlotProps: getRootProps,
    additionalProps: {
      onClick: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (handleRootOnClick) {
          handleRootOnClick(event);
        }
        if (event.currentTarget === event.target && handleInputMouseDown) {
          handleInputMouseDown(
            event as React.MouseEvent<HTMLInputElement, MouseEvent>,
          );
        }
      },
    },
  });

  const [SlotWrapper, wrapperProps] = useSlot("wrapper", {
    className: classes.wrapper,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const inputStateClasses = {
    ["tj-disabled"]: disabled,
  };

  const [SlotInput, inputProps] = useSlot("input", {
    className: [
      classes.input,
      inputStateClasses,
      "tj-Input-input",
      !ownerState.inputFocused && "tj-tagFocused",
    ],
    elementType: "input",
    getSlotProps: (handlers) => {
      const { onBlur, onFocus, onMouseDown, ...inputSlotProps } =
        getInputProps();
      return {
        ...inputSlotProps,
        onBlur: (event: React.FocusEvent<HTMLInputElement>) => {
          onBlur?.(event);
          handlers.onBlur?.(event);
        },
        onFocus: (event: React.FocusEvent<HTMLInputElement>) => {
          onFocus?.(event);
          handlers.onFocus?.(event);
        },
        onMouseDown: (event: React.MouseEvent<HTMLInputElement>) => {
          onMouseDown?.(event);
          handlers.onMouseDown?.(event);
        },
      };
    },
    externalForwardedProps,
    ownerState,
    additionalProps: {
      autoFocus,
      placeholder,
      name,
      readOnly,
      disabled,
      required: required ?? formControl?.required,
      type,
      "aria-invalid": error || undefined,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      "aria-describedby": ariaDescribedby ?? formControl?.["aria-describedby"],
    },
  });

  const [SlotStartDecorator, startDecoratorProps] = useSlot("startDecorator", {
    className: [classes.startDecorator, "tj-Input-startDecorator"],
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotEndDecorator, endDecoratorProps] = useSlot("endDecorator", {
    className: [classes.endDecorator, "tj-Input-endDecorator"],
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  const [SlotClearIndicator, clearIndicatorProps, clearIndicatorState] =
    useSlot("clearIndicator", {
      className: classes.clearIndicator,
      elementType: "button",
      getSlotProps: getClearProps,
      externalForwardedProps,
      ownerState,
      getSlotOwnerState: (mergedProps) => ({
        size: mergedProps.size || size,
        variant:
          mergedProps.variant ||
          getChildVariantAndColor(variant, color).variant ||
          "plain",
        color:
          mergedProps.color ||
          getChildVariantAndColor(variant, color).color ||
          "neutral",
        disableColorInversion: !!inProps.color,
      }),
      additionalProps: {
        "aria-label": clearText,
        title: clearText,
      },
    });

  const [SlotPopupIndicator, popupIndicatorProps, popupIndicatorState] =
    useSlot("popupIndicator", {
      className: classes.popupIndicator,
      elementType: "button",
      getSlotProps: getPopupIndicatorProps,
      externalForwardedProps,
      ownerState,
      getSlotOwnerState: (mergedProps) => ({
        size: mergedProps.size || size,
        variant:
          mergedProps.variant ||
          getChildVariantAndColor(variant, color).variant ||
          "plain",
        color:
          mergedProps.color ||
          getChildVariantAndColor(variant, color).color ||
          "neutral",
        disableColorInversion: !!inProps.color,
      }),
      additionalProps: {
        disabled,
        "aria-label": popupOpen ? closeText : openText,
        title: popupOpen ? closeText : openText,
        type: "button",
      },
    });

  const [ListboxRoot, listboxProps, listboxState] = useSlot("listbox", {
    className: classes.listbox,
    elementType: "ul",
    getSlotProps: getListboxProps,
    externalForwardedProps,
    ownerState,
    getSlotOwnerState: (mergedProps) => ({
      size: mergedProps.size || size,
      variant: mergedProps.variant || variant,
      color: mergedProps.color || color,
      disableColorInversion: !mergedProps.disablePortal,
    }),
    additionalProps: {
      anchorEl,
      open: popupOpen,
      style: anchorEl
        ? {
            width: anchorEl.clientWidth,
          }
        : {},
    },
  });

  const [SlotLoading, loadingProps] = useSlot("loading", {
    className: classes.loading,
    elementType: ListItem,
    externalForwardedProps,
    ownerState,
  });

  const [SlotNoOptions, noOptionsProps] = useSlot("noOptions", {
    className: classes.noOptions,
    elementType: ListItem,
    externalForwardedProps,
    ownerState,
    additionalProps: {
      role: "presentation",
      onMouseDown: (event: React.MouseEvent<HTMLLIElement>) => {
        // Prevent input blur when interacting with the "no options" content
        event.preventDefault();
      },
    },
  });

  const [SlotLimitTag, limitTagProps] = useSlot("limitTag", {
    className: classes.limitTag,
    elementType: "div",
    externalForwardedProps,
    ownerState,
  });

  if (limitTags > -1 && Array.isArray(selectedOptions)) {
    const more = selectedOptions.length - limitTags;
    if (!focused && more > 0) {
      selectedOptions = selectedOptions.splice(0, limitTags);
      selectedOptions.push(
        <SlotLimitTag key={selectedOptions.length} {...limitTagProps}>
          {getLimitTagsText(more)}
        </SlotLimitTag>,
      );
    }
  }

  const [SlotOption, baseOptionProps, optionState] = useSlot("option", {
    className: classes.option,
    elementType: "li",
    externalForwardedProps,
    ownerState,
    getSlotOwnerState: (mergedProps) => ({
      variant:
        mergedProps.variant ||
        getChildVariantAndColor(variant, color).variant ||
        "plain",
      color:
        mergedProps.color ||
        getChildVariantAndColor(variant, color).color ||
        "neutral",
      disableColorInversion: !listboxProps.disablePortal,
    }),
  });

  clearIndicatorProps.className = clsx(
    clearIndicatorProps.className,
    "tj-IconButton-root tj-surface tj-interactive tj-focus",
    palette(clearIndicatorState),
    modifier("size", clearIndicatorState.size),
  );
  popupIndicatorProps.className = clsx(
    popupIndicatorProps.className,
    "tj-IconButton-root tj-surface tj-interactive tj-focus",
    palette(popupIndicatorState),
    modifier("size", popupIndicatorState.size),
  );
  baseOptionProps.className = clsx(
    baseOptionProps.className,
    "tj-ListItemButton-root tj-surface tj-interactive tj-focus",
    palette(optionState),
  );
  const defaultRenderOption = (optionProps: any, option: unknown) => {
    const { key, ...rest } = optionProps;
    return (
      <SlotOption key={key} {...rest}>
        {getOptionLabel(option)}
      </SlotOption>
    );
  };

  const renderOption = renderOptionProp || defaultRenderOption;

  const renderListOption = (option: unknown, index: number) => {
    const optionProps = getOptionProps({ option, index });

    return renderOption({ ...baseOptionProps, ...optionProps }, option, {
      // `aria-selected` prop will always by boolean, see useAutocomplete hook.
      selected: !!optionProps["aria-selected"],
      inputValue,
      ownerState,
    });
  };

  const SlotListbox: React.ElementType = slots.listbox || Popper;
  // Wait for `listboxProps` because `slotProps.listbox` could be a function.
  const modifiers = React.useMemo(
    () => [
      {
        name: "offset",
        options: {
          offset: [0, 4],
        },
      },
      ...(listboxProps.modifiers || []),
    ],
    [listboxProps.modifiers],
  );

  let popup = null;
  if (anchorEl) {
    popup = (
      <VariantColorProvider variant={variant} color={color}>
        <ListProvider nested>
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
            {groupedOptions.map((option, index) => {
              if (groupBy) {
                const typedOption = option as AutocompleteGroupedOption;
                return renderGroup({
                  key: String(typedOption.key),
                  group: typedOption.group,
                  children: typedOption.options.map((option2, index2) =>
                    renderListOption(option2, typedOption.index + index2),
                  ),
                });
              }
              return renderListOption(option, index);
            })}
            {loading && groupedOptions.length === 0 ? (
              <SlotLoading {...loadingProps}>{loadingText}</SlotLoading>
            ) : null}
            {groupedOptions.length === 0 && !freeSolo && !loading ? (
              <SlotNoOptions {...noOptionsProps}>{noOptionsText}</SlotNoOptions>
            ) : null}
          </SlotListbox>
        </ListProvider>
      </VariantColorProvider>
    );
  }

  return (
    <React.Fragment>
      <SlotRoot {...rootProps}>
        {startDecorator && (
          <SlotStartDecorator {...startDecoratorProps}>
            {startDecorator}
          </SlotStartDecorator>
        )}

        <SlotWrapper {...wrapperProps}>
          {selectedOptions}
          <SlotInput {...inputProps} />
        </SlotWrapper>
        {endDecorator && (
          <SlotEndDecorator {...endDecoratorProps}>
            {endDecorator}
          </SlotEndDecorator>
        )}
        {hasClearIcon ? (
          <SlotClearIndicator {...clearIndicatorProps}>
            {clearIcon}
          </SlotClearIndicator>
        ) : null}
        {hasPopupIcon ? (
          <SlotPopupIndicator {...popupIndicatorProps}>
            {popupIcon}
          </SlotPopupIndicator>
        ) : null}
      </SlotRoot>
      {popup}
    </React.Fragment>
  );
}) as AutocompleteComponent;
interface AutocompleteComponent {
  <
    T,
    Multiple extends boolean | undefined = undefined,
    DisableClearable extends boolean | undefined = undefined,
    FreeSolo extends boolean | undefined = undefined,
  >(
    props: AutocompleteProps<T, Multiple, DisableClearable, FreeSolo>,
  ): React.JSX.Element;
  propTypes?: any;
}
export default Autocomplete;
