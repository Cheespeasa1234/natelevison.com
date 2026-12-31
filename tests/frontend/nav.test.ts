import { existsSync } from "fs";
import Nav from "../../src/lib/components/Nav.svelte";
import { cleanup, render } from "../helpers/render";

describe("Nav", () => {
    afterEach(cleanup);

    it("links to the main pages", () => {
        const links = [...render(Nav).querySelectorAll(".nav-link")].map(a => a.getAttribute("href"));
        expect(links).toEqual(expect.arrayContaining(["/", "/about", "/blog", "/projects"]));
    });

    it("loads the script its menu needs, and the script exists", () => {
        render(Nav);
        const src = document.head.querySelector("script")?.getAttribute("src");
        expect(src).toContain("bootstrap");
        expect(existsSync("static" + src)).toBe(true);
    });

    it("has a search box", () => {
        const el = render(Nav);
        expect(el.querySelector('form[role="search"] input[type="search"]')).not.toBeNull();
        expect(el.querySelector('form[role="search"] button')?.textContent).toBe("Search");
    });
});
