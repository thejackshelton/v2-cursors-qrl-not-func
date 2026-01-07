import {
  component$,
  createContextId,
  type PropsOf,
  type Signal,
  Slot,
  useContextProvider,
  useSignal,
  useStyles$,
  useTask$
} from "@qwik.dev/core";
import { Render } from "../render/render";
import tabsStyles from "./tabs.css?inline";

export type TabsRootProps = Omit<PropsOf<"div">, "align" | "onChange$"> & {
  value?: string;
  orientation?: "horizontal" | "vertical";
  loop?: boolean;
  onChange$?: (value: string) => void;
  selectOnFocus?: boolean;
};

type TriggerRef = Signal<HTMLButtonElement | undefined>;

export const tabsContextId = createContextId<TabsContext>("qds-tabs");

type TabsContext = {
  triggerRefs: Signal<TriggerRef[]>;
  selectedValueSig: Signal<string>;
  orientationSig: Signal<string>;
  loopSig: Signal<boolean>;
  selectOnFocus: boolean;
  currTriggerIndex: number;
  currContentIndex: number;
};

export const TabsRoot = component$((props: TabsRootProps) => {
  const { onChange$, selectOnFocus = true, ...rest } = props;

  useStyles$(tabsStyles);
  const triggerRefs = useSignal<TriggerRef[]>([]);
  const isInitialRenderSig = useSignal(true);
  const currTriggerIndex = 0;
  const currContentIndex = 0;

  const selectedValueSig = useSignal("0");
  const orientationSig = useSignal("horizontal");
  const loopSig = useSignal(false);

  const context: TabsContext = {
    triggerRefs,
    selectedValueSig,
    orientationSig,
    loopSig,
    selectOnFocus,
    currTriggerIndex,
    currContentIndex
  };

  useContextProvider(tabsContextId, context);

  useTask$(function handleTabChange({ track, cleanup }) {
    track(() => selectedValueSig.value);

    if (!isInitialRenderSig.value) {
      onChange$?.(selectedValueSig.value);
    }

    cleanup(() => {
      isInitialRenderSig.value = false;
    });
  });

  return (
    <Render
      ui-qds-tabs-root
      fallback="div"
      ui-orientation={
        context.orientationSig.value === "vertical" ? "vertical" : "horizontal"
      }
      {...rest}
    >
      <Slot />
    </Render>
  );
});
