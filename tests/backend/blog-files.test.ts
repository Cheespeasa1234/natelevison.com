import { getAllBlogNames, getBlogArticle } from "../../src/lib/blog";

// Checks the real files in src/blog-data and src/blog-content.
describe("published articles", () => {
    const names = getAllBlogNames();

    test.each(names)("%s can be read", (name) => {
        const article = getBlogArticle(name);
        expect(article).toBeDefined();
        expect(article!.info.name).toBe(name);
        expect(article!.info.title).toBeTruthy();
        expect(article!.info.created).toBeGreaterThan(0);
    });

    test("no two articles share an id", () => {
        const ids = names.map(name => getBlogArticle(name)?.info.id);
        expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
    });
});
