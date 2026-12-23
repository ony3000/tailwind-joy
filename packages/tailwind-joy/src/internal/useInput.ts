"use client";
import * as React from "react";
import {
  unstable_useForkRef as useForkRef,
  unstable_extractEventHandlers as extractEventHandlers,
} from "@mui/utils";

export function useInput(
  parameters: UseInputParameters = {},
): UseInputReturnValue {
  const { onBlur, onChange, onFocus, inputRef: inputRefProp } = parameters;

  const {
    defaultValue,
    disabled = false,
    error = false,
    required = false,
    value,
  } = parameters;
  const inputRef = React.useRef<HTMLInputElement>(null);
  const handleInputRef = useForkRef(inputRef, inputRefProp);

  const [focused, setFocused] = React.useState(false);

  // The blur won't fire when the disabled state is set on a focused input.
  // We need to book keep the focused state manually.
  React.useEffect(() => {
    if (disabled && focused) {
      setFocused(false);

      (onBlur as (() => void) | undefined)?.();
    }
  }, [disabled, focused, onBlur]);

  const handleFocus =
    (otherHandlers: Record<string, React.EventHandler<any> | undefined>) =>
    (event: React.FocusEvent<HTMLInputElement>) => {
      otherHandlers.onFocus?.(event);

      setFocused(true);
    };

  const handleBlur =
    (otherHandlers: Record<string, React.EventHandler<any> | undefined>) =>
    (event: React.FocusEvent<HTMLInputElement>) => {
      otherHandlers.onBlur?.(event);

      setFocused(false);
    };

  const handleChange =
    (otherHandlers: Record<string, React.EventHandler<any> | undefined>) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      otherHandlers.onChange?.(event);
    };

  const handleClick =
    (otherHandlers: Record<string, React.EventHandler<any>>) =>
    (event: React.MouseEvent<HTMLInputElement>) => {
      if (inputRef.current && event.currentTarget === event.target) {
        inputRef.current.focus();
      }

      otherHandlers.onClick?.(event);
    };

  const getRootProps = <ExternalProps extends Record<string, any> = {}>(
    externalProps: ExternalProps = {} as ExternalProps,
  ): UseInputRootSlotProps<ExternalProps> => {
    // onBlur, onChange and onFocus are forwarded to the input slot.
    const propsEventHandlers = extractEventHandlers(parameters, [
      "onBlur",
      "onChange",
      "onFocus",
    ]);
    const externalEventHandlers = {
      ...propsEventHandlers,
      ...extractEventHandlers(externalProps),
    };

    return {
      ...externalProps,
      ...externalEventHandlers,
      onClick: handleClick(externalEventHandlers),
    };
  };

  const getInputProps = <ExternalProps extends Record<string, any> = {}>(
    externalProps: ExternalProps = {} as ExternalProps,
  ): UseInputInputSlotProps<ExternalProps> => {
    const propsEventHandlers: Record<
      string,
      React.EventHandler<any> | undefined
    > = {
      onBlur,
      onChange,
      onFocus,
    };

    const externalEventHandlers = {
      ...propsEventHandlers,
      ...extractEventHandlers(externalProps),
    };

    const mergedEventHandlers = {
      ...externalEventHandlers,
      onBlur: handleBlur(externalEventHandlers),
      onChange: handleChange(externalEventHandlers),
      onFocus: handleFocus(externalEventHandlers),
    };

    return {
      ...mergedEventHandlers,
      "aria-invalid": error || undefined,
      defaultValue: defaultValue as
        | string
        | number
        | readonly string[]
        | undefined,
      value: value as string | number | readonly string[] | undefined,
      required,
      disabled,
      ...externalProps,
      ref: handleInputRef,
      ...mergedEventHandlers,
    };
  };

  return {
    disabled,
    error,
    focused,

    getInputProps,
    getRootProps,
    inputRef: handleInputRef,
    required,
    value,
  };
}

export interface UseInputParameters {
  /**
   * The default value. Use when the component is not controlled.
   */
  defaultValue?: unknown;
  /**
   * If `true`, the component is disabled.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  disabled?: boolean;
  /**
   * If `true`, the `input` will indicate an error by setting the `aria-invalid` attribute.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  error?: boolean;
  onBlur?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onClick?: React.MouseEventHandler;
  onChange?: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onFocus?: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  inputRef?: React.Ref<HTMLInputElement | HTMLTextAreaElement>;
  /**
   * If `true`, the `input` element is required.
   * The prop defaults to the value (`false`) inherited from the parent FormControl component.
   */
  required?: boolean;
  value?: unknown;
}

export interface UseInputRootSlotOwnProps {
  onClick: React.MouseEventHandler | undefined;
}

export type UseInputRootSlotProps<ExternalProps = {}> = Omit<
  ExternalProps,
  keyof UseInputRootSlotOwnProps | "onBlur" | "onChange" | "onFocus"
> &
  UseInputRootSlotOwnProps;

export interface UseInputInputSlotOwnProps {
  "aria-invalid": React.AriaAttributes["aria-invalid"];
  defaultValue: string | number | readonly string[] | undefined;
  ref: React.RefCallback<HTMLInputElement | HTMLTextAreaElement> | null;
  value: string | number | readonly string[] | undefined;
  onBlur: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onChange: React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onFocus: React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  required: boolean;
  disabled: boolean;
}

export type UseInputInputSlotProps<ExternalProps = {}> = Omit<
  ExternalProps,
  keyof UseInputInputSlotOwnProps
> &
  UseInputInputSlotOwnProps;

export interface UseInputReturnValue {
  /**
   * If `true`, the component will be disabled.
   */
  disabled: boolean;
  /**
   * If `true`, the `input` will indicate an error by setting the `aria-invalid` attribute.
   */
  error: boolean;
  /**
   * If `true`, the `input` will be focused.
   */
  focused: boolean;

  /**
   * Resolver for the input slot's props.
   * @param externalProps props for the input slot
   * @returns props that should be spread on the input slot
   */
  getInputProps: <ExternalProps extends Record<string, any> = {}>(
    externalProps?: ExternalProps,
  ) => UseInputInputSlotProps<ExternalProps>;
  /**
   * Resolver for the root slot's props.
   * @param externalProps props for the root slot
   * @returns props that should be spread on the root slot
   */
  getRootProps: <ExternalProps extends Record<string, any> = {}>(
    externalProps?: ExternalProps,
  ) => UseInputRootSlotProps<ExternalProps>;
  inputRef: React.RefCallback<HTMLInputElement | HTMLTextAreaElement> | null;
  /**
   * If `true`, the `input` will indicate that it's required.
   */
  required: boolean;
  /**
   * The `value` of the `input` element.
   */
  value: unknown;
}
