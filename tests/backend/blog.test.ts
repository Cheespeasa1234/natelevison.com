import fs from "fs";
import path from "path";
import * as blog from "../../src/lib/blog";
import { type BlogArticle } from "../../src/lib/blog";

// Mock fs and path
jest.mock("fs");
jest.mock("path");

const mockedFs = fs as jest.Mocked<typeof fs>;
const mockedPath = path as jest.Mocked<typeof path>;

describe("Sorting functions", () => {
    const baseArticles: BlogArticle[] = [
        { info: { id: 3, created: 1000, tags: [], name: "c", title: "C", enableGlossary: false, starred: false, unlisted: false }, content: { type: "html", file: "", url: "" }, data: { similarity: 0.1 } },
        { info: { id: 1, created: 3000, tags: [], name: "a", title: "A", enableGlossary: false, starred: true, unlisted: false }, content: { type: "html", file: "", url: "" }, data: { similarity: 0.9 } },
        { info: { id: 2, created: 2000, tags: [], name: "b", title: "B", enableGlossary: false, starred: false, unlisted: false }, content: { type: "html", file: "", url: "" }, data: { similarity: 0.5 } },
    ];

    test("sortBySimilarity", () => {
        const articles = [...baseArticles];
        blog.sortBySimilarity(articles);
        expect(articles.map(a => a.info.id)).toEqual([1, 2, 3]);
    });

    test("sortByCreated", () => {
        const articles = [...baseArticles];
        blog.sortByCreated(articles);
        expect(articles.map(a => a.info.created)).toEqual([3000, 2000, 1000]);
    });

    test("sortById", () => {
        const articles = [...baseArticles];
        blog.sortById(articles);
        expect(articles.map(a => a.info.id)).toEqual([3, 2, 1]);
    });

    test("sortByStarred", () => {
        const articles = [...baseArticles];
        blog.sortByStarred(articles);
        // Starred goes first, and the rest keep the order they were in
        expect(articles.map(a => a.info.id)).toEqual([1, 3, 2]);
    });
});

describe("isNameRealArticle", () => {
    beforeEach(() => {
        mockedPath.join.mockImplementation((...args: string[]) => args.join("/"));
    });

    test("returns true for safe and existing article", () => {
        mockedFs.existsSync.mockReturnValue(true);
        expect(blog.isNameRealArticle("valid-name")).toBe(true);
    });

    test("returns false for unsafe name", () => {
        mockedFs.existsSync.mockReturnValue(true);
        for (const name of ["invalid/name", "../../package", "a\\b", "a%2Fb", "a<b"]) {
            expect(blog.isNameRealArticle(name)).toBe(false);
        }
    });

    test("returns false if file does not exist", () => {
        mockedFs.existsSync.mockReturnValue(false);
        expect(blog.isNameRealArticle("nonexistent")).toBe(false);
    });
});

describe("getAllBlogNames", () => {
    beforeEach(() => {
        mockedPath.join.mockImplementation((...args: string[]) => args.join("/"));
    });

    test("returns filenames without extension", () => {
        mockedFs.readdirSync.mockReturnValue(["a.xml", "b.xml"] as unknown as fs.Dirent<NonSharedBuffer>[]);
        const names = blog.getAllBlogNames();
        expect(names).toEqual(["a", "b"]);
    });
});

describe("getBlogArticle", () => {
    beforeEach(() => {
        mockedPath.join.mockImplementation((...args: string[]) => args.join("/"));
    });

    const xml = `
    <article>
      <info>
        <id>1</id>
        <created>1630000000</created>
        <tag>tag1</tag>
        <title>Sample Article</title>
        <name>sample-article</name>
        <enableGlossary/>
        <starred/>
        <unlisted/>
      </info>
      <content>
        <html>test-content.html</html>
      </content>
    </article>
  `;

    test("returns parsed article from valid xml", () => {
        // Mock safe name and file exists
        mockedFs.existsSync.mockReturnValue(true);
        mockedFs.readFileSync.mockImplementation((file) => {
            if (typeof file === "string" && file.endsWith(".xml")) {
                return xml;
            }
            return "HTML content";
        });

        const result = blog.getBlogArticle("sample-article");

        expect(result).toBeDefined();
        expect(result?.info.title).toBe("Sample Article");
        expect(result?.info.enableGlossary).toBe(true);
        expect(result?.info.starred).toBe(true);
        expect(result?.info.unlisted).toBe(true);
        expect(result?.content.type).toBe("html");
        expect(result?.content.text).toBe("HTML content");
    });

    test("returns undefined if article doesn't exist", () => {
        mockedFs.existsSync.mockReturnValue(false);
        const result = blog.getBlogArticle("bad-name");
        expect(result).toBeUndefined();
    });

    /** Makes every article file hold this info and content. */
    function useArticle(info: string, content: string) {
        mockedFs.existsSync.mockReturnValue(true);
        mockedFs.readFileSync.mockImplementation((file) => String(file).endsWith(".xml")
            ? `<article><info><id>7</id><created>1000</created><title>T</title><name>t</name>${info}</info><content>${content}</content></article>`
            : "HTML content");
    }

    test("reads numbers, one or many tags, and leaves flags off by default", () => {
        useArticle("<tag>one</tag>", "<html>t.html</html>");
        const single = blog.getBlogArticle("t");
        expect(single?.info).toEqual({
            id: 7, created: 1000, tags: ["one"], name: "t", title: "T",
            enableGlossary: false, starred: false, unlisted: false,
        });
        expect(single?.content.url).toBe("/blog/article/t");

        useArticle("<tag>one</tag><tag>two</tag>", "<html>t.html</html>");
        expect(blog.getBlogArticle("t")?.info.tags).toEqual(["one", "two"]);
    });

    test("reads an article that points to another page", () => {
        useArticle("<tag>one</tag>", "<url>/blog/updates</url>");
        const content = blog.getBlogArticle("t")?.content;
        expect(content?.type).toBe("url");
        expect(content?.url).toBe("/blog/updates");
        expect(content?.text).toBeUndefined();
    });

    const link = (name: string) => `<link><url>https://${name}.com</url><name>${name}</name></link>`;
    const project = (links: string) => `<project><html>t.html</html><desc>D</desc><start>2023</start><end>2024</end>${links}</project>`;

    test("reads a project and adds a Read More link", () => {
        useArticle("<tag>one</tag>", project(link("a")));
        const content = blog.getBlogArticle("t")?.content;
        expect(content?.type).toBe("project");
        expect(content?.projectData).toEqual({
            name: "T", code: "t", desc: "D", start: "2023", end: "2024", tags: ["one"],
            links: [{ url: "https://a.com", name: "a" }, { url: "/blog/article/t", name: "Read More" }],
        });

        useArticle("<tag>one</tag>", project(link("a") + link("b")));
        expect(blog.getBlogArticle("t")?.content.projectData?.links.map(l => l.name)).toEqual(["a", "b", "Read More"]);
    });

    test("returns undefined and logs when the xml is broken", () => {
        const log = jest.spyOn(console, "error").mockImplementation(() => {});
        mockedFs.existsSync.mockReturnValue(true);
        mockedFs.readFileSync.mockReturnValue("<article><info></article>");
        expect(blog.getBlogArticle("t")).toBeUndefined();
        expect(log).toHaveBeenCalledTimes(1);
        log.mockRestore();
    });

    test("getAllProjects takes only projects, lowest id first", () => {
        const ids: Record<string, number> = { "project-new": 9, "project-old": 2, "post": 5 };
        mockedFs.readdirSync.mockReturnValue(Object.keys(ids).map(n => n + ".xml") as unknown as fs.Dirent<NonSharedBuffer>[]);
        mockedFs.existsSync.mockReturnValue(true);
        mockedFs.readFileSync.mockImplementation((file) => {
            const name = String(file).split("/").pop()!.replace(".xml", "");
            return name in ids
                ? `<article><info><id>${ids[name]}</id><created>1</created><tag>x</tag><title>${name}</title><name>${name}</name></info><content>${project(link("a"))}</content></article>`
                : "HTML content";
        });
        expect(blog.getAllProjects().map(p => p.name)).toEqual(["project-old", "project-new"]);

        // One that can't be read is skipped
        ids["project-broken"] = NaN;
        const log = jest.spyOn(console, "error").mockImplementation(() => {});
        const read = mockedFs.readFileSync.getMockImplementation()!;
        mockedFs.readdirSync.mockReturnValue(Object.keys(ids).map(n => n + ".xml") as unknown as fs.Dirent<NonSharedBuffer>[]);
        mockedFs.readFileSync.mockImplementation((file, ...rest) => String(file).includes("broken") ? "<article>" : read(file, ...rest));
        expect(blog.getAllProjects().map(p => p.name)).toEqual(["project-old", "project-new"]);
        log.mockRestore();
    });
});
