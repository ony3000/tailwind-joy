"use client";
import * as React from "react";

type UseRootElementNameParameters = {
  /**
   * The HTML element expected to be rendered, for example 'div', 'button' etc
   * @default ''
   */
  rootElementName?: keyof HTMLElementTagNameMap;
  /**
   * The name of the component using useRootElementName.
   * For debugging purposes.
   */
  componentName?: string;
};

export function useRootElementName(
  parameters: UseRootElementNameParameters,
): [string, (instance: HTMLElement | null) => void] {
  const { rootElementName: rootElementNameProp = "" } = parameters;

  const [rootElementName, setRootElementName] = React.useState<string>(
    rootElementNameProp.toUpperCase(),
  );

  const updateRootElementName = React.useCallback(
    (instance: HTMLElement | null) => {
      setRootElementName(instance?.tagName ?? "");
    },
    [],
  );

  return [rootElementName, updateRootElementName];
}
