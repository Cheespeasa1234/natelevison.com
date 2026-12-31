import { createRawSnippet, flushSync, mount, unmount, type Component } from "svelte";

let mounted: Record<string, any>[] = [];

/** Puts a component on the page and returns the element it is in. */
export function render(component: Component<any>, props: Record<string, any> = {}): HTMLElement {
    const target = document.createElement("div");
    document.body.append(target);
    mounted.push(mount(component, { target, props }));
    flushSync();
    return target;
}

/** Takes everything off the page again. */
export function cleanup() {
    mounted.forEach(component => unmount(component));
    mounted = [];
    document.body.innerHTML = "";
}

/** HTML to put between a component's tags. */
export const children = (html: string) => createRawSnippet(() => ({ render: () => html }));
