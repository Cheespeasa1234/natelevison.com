import { load } from "../../src/routes/(app)/blog/+page.server";
import * as blog from "../../src/lib/blog";

jest.mock("../../src/lib/blog", () => ({
    ...jest.requireActual("../../src/lib/blog"),
    getAllBlogNames: jest.fn(),
    getBlogArticle: jest.fn(),
}));

const article = (id: number, created: number, name: string, title: string, flags = {}): blog.BlogArticle => ({
    info: { id, created, name, title, tags: [], enableGlossary: false, starred: false, unlisted: false, ...flags },
    content: { type: "html", file: "", url: "" },
});

/** Runs a search and returns the page data. */
function search(query: string) {
    return load({ url: new URL("https://natelevison.com/blog" + query), params: {} } as Parameters<typeof load>[0]) as {
        data: { results: blog.BlogArticle[], count: number, time: number }, message: string, success: boolean
    };
}
const names = (query: string) => search(query).data.results.map(a => a.info.name);

describe("blog search", () => {
    beforeEach(() => {
        const articles = [
            article(1, 3000, "egg-ranking", "Egg Ranking"),
            article(2, 1000, "free-will", "Free Will", { starred: true }),
            article(3, 2000, "free-speech", "Free Speech"),
            article(4, 4000, "secret", "Secret", { unlisted: true }),
        ];
        jest.mocked(blog.getAllBlogNames).mockReturnValue(articles.map(a => a.info.name));
        jest.mocked(blog.getBlogArticle).mockImplementation(name => articles.find(a => a.info.name === name));
    });

    test("lists newest first with starred on top, and hides unlisted", () => {
        expect(names("")).toEqual(["free-will", "egg-ranking", "free-speech"]);
        expect(names("?sort=date")).toEqual(["free-will", "egg-ranking", "free-speech"]);
        expect(names("?sort=relevance")).toEqual(["free-will", "egg-ranking", "free-speech"]);
        expect(search("").data.count).toBe(3);
    });

    test("sorts by id with starred on top", () => {
        expect(names("?sort=id")).toEqual(["free-will", "free-speech", "egg-ranking"]);
    });

    test("puts the closest match first when sorting by relevance", () => {
        expect(names("?name=free+speech&sort=relevance")[0]).toBe("free-speech");
    });

    test("leaves out articles that are not similar", () => {
        expect(names("?name=egg")).toContain("egg-ranking");
        expect(names("?name=zzzzzzzz")).toEqual([]);
    });

    test("never finds an unlisted article", () => {
        expect(names("?name=secret")).not.toContain("secret");
    });

    test("does not send the text of the articles", () => {
        const [result] = search("").data.results;
        expect(Object.keys(result).sort()).toEqual(["info", "url"]);
    });

    test("leaves out an article that can't be read, and still lists the rest", () => {
        jest.mocked(blog.getAllBlogNames).mockReturnValue(["egg-ranking", "broken", "free-will"]);
        expect(names("")).toEqual(["free-will", "egg-ranking"]);
    });

    test("refuses a sort it does not know", () => {
        const result = search("?sort=banana");
        expect(result.success).toBe(false);
        expect(result.data.results).toEqual([]);
        expect(result.message).toContain("banana");
    });
});
