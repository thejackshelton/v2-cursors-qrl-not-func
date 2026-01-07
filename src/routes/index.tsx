import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { useStyles$ } from "@qwik.dev/core";
import { Tabs } from "../components/tabs";

export default component$(() => {

  return (
    <Tabs.Root>
      <Tabs.List>
        <Tabs.Trigger>Tab 1</Tabs.Trigger>
        <Tabs.Trigger>Tab 2</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content>Content 1</Tabs.Content>
      <Tabs.Content>Content 2</Tabs.Content>
    </Tabs.Root>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
