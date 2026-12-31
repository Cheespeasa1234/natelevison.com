import { load } from "../../src/routes/(app)/blog/article/[slug]/+page.server";
import { getBlogArticle, isNameRealArticle, type BlogArticle } from "../../src/lib/blog";

jest.mock("../../src/lib/blog");
// SvelteKit's own error() and redirect() throw, which is what stops the page from loading.
jest.mock("@sveltejs/kit", () => ({
    error: (status: number, message: string) => { throw { status, message }; },
    redirect: (status: number, location: string) => { throw { status, location }; },
}), { virtual: true });

const visit = (slug: string) => load({ params: { slug } } as Parameters<typeof load>[0]);

describe("blog article page", () => {
    test("returns the article", () => {
        const article = { info: { name: "free-will" }, content: { type: "html" } } as BlogArticle;
        jest.mocked(isNameRealArticle).mockReturnValue(true);
        jest.mocked(getBlogArticle).mockReturnValue(article);
        expect(visit("free-will")).toEqual({ article });
        expect(getBlogArticle).toHaveBeenCalledWith("free-will");
    });

    test("goes to the other page when the article only points to one", () => {
        jest.mocked(isNameRealArticle).mockReturnValue(true);
        jest.mocked(getBlogArticle).mockReturnValue({ content: { type: "url", url: "/blog/updates" } } as BlogArticle);
        expect(() => visit("the-official-update-page")).toThrow(expect.objectContaining({ status: 307, location: "/blog/updates" }));
    });

    test("is a 404 when there is no such article", () => {
        jest.mocked(isNameRealArticle).mockReturnValue(false);
        expect(() => visit("nope")).toThrow(expect.objectContaining({ status: 404 }));
    });

    test("is a 500 when the article can't be read", () => {
        jest.mocked(isNameRealArticle).mockReturnValue(true);
        jest.mocked(getBlogArticle).mockReturnValue(undefined);
        expect(() => visit("broken")).toThrow(expect.objectContaining({ status: 500 }));
    });
});
