import Project from "../../src/lib/components/Project.svelte";
import { cleanup, render } from "../helpers/render";

const project = {
    name: "FRTree", code: "project-frtree", desc: "A robotics tool.", tags: ["web", "robotics"], start: "2024", end: "2025",
    links: [{ url: "https://frtree.team1676.com", name: "Website" }, { url: "blog/article/project-frtree", name: "Read More" }],
};

describe("Project", () => {
    afterEach(cleanup);

    it("shows the name, dates, tags and description", () => {
        const el = render(Project, project);
        expect(el.querySelector("h2")?.textContent).toContain("FRTree");
        expect(el.querySelector("h3")?.textContent).toBe("2024 - 2025");
        expect([...el.querySelectorAll(".tag")].map(t => t.textContent)).toEqual(["web", "robotics"]);
        expect(el.querySelector(".card-text")?.textContent).toBe("A robotics tool.");
    });

    it("links to everything it is given", () => {
        const links = [...render(Project, project).querySelectorAll("a")];
        expect(links.map(a => [a.textContent, a.getAttribute("href")])).toEqual(project.links.map(l => [l.name, l.url]));
    });

    it("can be jumped to from its article's Back button", () => {
        expect(render(Project, project).querySelector("#project-frtree")).not.toBeNull();
    });
});
