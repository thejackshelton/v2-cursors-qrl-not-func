import { getNextEnabledIndex, getPrevEnabledIndex } from "../helpers";
import {
  $,
  component$,
  type PropsOf,
  Slot,
  sync$,
  useComputed$,
  useConstant,
  useContext,
  useSignal,
  useTask$
} from "@qwik.dev/core";
import { tabsContextId } from "./tabs-root";

export type TabsTriggerProps = PropsOf<"button"> & {
  _index?: number;
  value?: string;
};

export const TabsTrigger = component$((props: TabsTriggerProps) => {
  const triggerRef = useSignal<HTMLButtonElement>();
  const context = useContext(tabsContextId);

  const currIndex = useConstant(() => {
    const currTriggerIndex = context.currTriggerIndex;
    context.currTriggerIndex++;

    return currTriggerIndex;
  });

  useTask$(function setIndexOrder() {
    const index = currIndex;
    if (index === undefined) return;

    context.triggerRefs.value[index] = triggerRef;
  });

  const handleSelect$ = $(() => {
    if (props.value) {
      context.selectedValueSig.value = props.value;
    } else {
      context.selectedValueSig.value = currIndex?.toString() ?? "No index";
    }
  });

  const handleNavigation$ = $((e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowRight": {
        const nextIndex = getNextEnabledIndex({
          items: context.triggerRefs.value,
          currentIndex: currIndex ?? 0,
          loop: context.loopSig.value
        });

        context.triggerRefs.value[nextIndex].value?.focus();
        break;
      }

      case "ArrowLeft": {
        const prevIndex = getPrevEnabledIndex({
          items: context.triggerRefs.value,
          currentIndex: currIndex ?? 0,
          loop: context.loopSig.value
        });

        context.triggerRefs.value[prevIndex].value?.focus();
        break;
      }
    }
  });

  return (
    <button
      ref={triggerRef}
      ui-qds-tabs-trigger
      role="tab"
      onFocus$={handleSelect$}
      onKeyDown$={[handleNavigation$, props.onKeyDown$]}
      {...props}
    >
      <Slot />
    </button>
  );
});
