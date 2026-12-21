import { Fragment, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import type { ComponentType, ReactNode } from "react";

declare global {
  interface Window {
    events: unknown[][];
  }
}

export function record(...data: unknown[]) {
  window.events.push(data);
}

export function mount(
  scenes: Record<string, ComponentType>,
  Provider?: ComponentType<{ children: ReactNode; defaultMode: string }>,
  Breakpoints: ComponentType<{ children: ReactNode }> = Fragment,
) {
  const id = location.pathname.slice(1);
  const Scene = scenes[id];
  if (!Scene) throw new Error("Unknown test case " + id);
  window.events = [];
  const mode = document.documentElement.dataset.joyColorScheme!;
  const root = createRoot(document.getElementById("fixture")!);
  root.render(
    Provider ? (
      <Provider defaultMode={mode}>
        <Scene />
      </Provider>
    ) : (
      <StrictMode>
        <Breakpoints>
          <Scene />
        </Breakpoints>
      </StrictMode>
    ),
  );
}
