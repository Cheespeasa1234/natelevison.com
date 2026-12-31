import PostResult from "../../src/lib/components/PostResult.svelte";
import { cleanup, render } from "../helpers/render";

const result = (info = {}) => ({
    info: { id: 1, created: new Date(2025, 5, 20).getTime(), tags: ["food", "ranking"], name: "eggs", title: "Egg Ranking", enableGlossary: false, starred: false, unlisted: false, ...info },
    url: "/blog/article/eggs",
});

describe("PostResult", () => {
    afterEach(cleanup);

    it("shows the title, date and tags", () => {
        const el = render(PostResult, { result: result(), index: 1 });
        expect(el.querySelector(".card-title")?.textContent?.trim()).toBe("Egg Ranking");
        expect(el.textContent).toContain(new Date(2025, 5, 20).toLocaleDateString());
        expect([...el.querySelectorAll(".post-tag")].map(t => t.textContent)).toEqual(["food", "ranking"]);
    });

    it("is a real link, so it can be opened in a new tab", () => {
        const link = render(PostResult, { result: result(), index: 1 }).querySelector("a");
        expect(link?.getAttribute("href")).toBe("/blog/article/eggs");
        expect(link?.textContent).toBe("Egg Ranking");
    });

    it("only calls the first one the top result", () => {
        expect(render(PostResult, { result: result(), index: 0 }).textContent).toContain("Top Result");
        expect(render(PostResult, { result: result(), index: 1 }).textContent).not.toContain("Top Result");
    });

    it.each([["starred", ".fa-star"], ["unlisted", ".fa-eye-slash"], ["enableGlossary", ".fa-code"]])("shows an icon when it is %s", (flag, icon) => {
        expect(render(PostResult, { result: result(), index: 1 }).querySelector(icon)).toBeNull();
        expect(render(PostResult, { result: result({ [flag]: true }), index: 1 }).querySelector(icon)).not.toBeNull();
    });
});
