import UpdatePost from "../../src/lib/components/UpdatePost.svelte";
import { children, cleanup, render } from "../helpers/render";

const post = { id: 1, title: "Security Upgrades", date: "October 25, 2026", children: children("<p>Thanks for reading, Grandma.</p>") };

describe("UpdatePost", () => {
    afterEach(cleanup);

    it("shows the title, date and text", () => {
        const el = render(UpdatePost, post);
        expect(el.querySelector(".card-title")?.textContent).toBe("Security Upgrades");
        expect(el.textContent).toContain("Published October 25, 2026");
        expect(el.querySelector(".card-text p")?.textContent).toBe("Thanks for reading, Grandma.");
    });

    it("only marks the newest one", () => {
        expect(render(UpdatePost, { ...post, first: true }).textContent).toContain("Newest");
        expect(render(UpdatePost, post).textContent).not.toContain("Newest");
    });

    it("lists edits, with the reason if there is one", () => {
        const el = render(UpdatePost, { ...post, modified: [{ date: "April 11", cause: "Fixed dead links" }, { date: "April 12", cause: "" }] });
        const edits = [...el.querySelectorAll("h6")].map(e => e.textContent).filter(t => t?.startsWith("Modified"));
        expect(edits).toEqual(["Modified April 11: Fixed dead links", "Modified April 12"]);
    });
});
