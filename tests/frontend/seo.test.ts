import Seo from "../../src/lib/components/Seo.svelte";
import { page } from "../helpers/app-state";
import { cleanup, render } from "../helpers/render";

const meta = (name: string) => document.head.querySelector(`meta[name="${name}"], meta[property="${name}"]`)?.getAttribute("content");
const canonical = () => document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");

describe("Seo", () => {
    beforeEach(() => { page.url = new URL("https://natelevison.com/about"); });
    afterEach(cleanup);

    it("sets the title once, with my name after it", () => {
        render(Seo, { title: "About Me", desc: "Hello." });
        expect(document.title).toBe("About Me | Nate Levison");
        expect(meta("og:title")).toBe("About Me | Nate Levison");
    });

    it("uses the same description everywhere", () => {
        render(Seo, { title: "About Me", desc: "Hello." });
        expect(meta("description")).toBe("Hello.");
        expect(meta("og:description")).toBe("Hello.");
    });

    it("adds the page's keywords to the ones every page has", () => {
        render(Seo, { title: "About Me", desc: "Hello.", keys: ["dog", "portfolio"] });
        expect(meta("keywords")).toMatch(/^blog,.*,dog,portfolio$/);
    });

    it("works out the page's address, without the search", () => {
        page.url = new URL("http://localhost:5173/blog?name=egg");
        render(Seo, { title: "Blog", desc: "Hello." });
        expect(canonical()).toBe("https://natelevison.com/blog");
        expect(meta("og:url")).toBe("https://natelevison.com/blog");
    });

    it("keeps hidden pages out of search results", () => {
        render(Seo, { title: "404", desc: "Hello.", hidden: true });
        expect(meta("robots")).toBe("noindex");
        expect(canonical()).toBeUndefined();
    });

    it("lets search engines see pages by default", () => {
        render(Seo, { title: "About Me", desc: "Hello." });
        expect(meta("robots")).toBeUndefined();
        expect(meta("og:type")).toBe("website");
    });

    it("says when an article was published", () => {
        render(Seo, { title: "Post", desc: "Hello.", type: "article", published: new Date(0) });
        expect(meta("og:type")).toBe("article");
        expect(meta("article:published_time")).toBe("1970-01-01T00:00:00.000Z");
    });
});
