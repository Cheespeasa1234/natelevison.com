// glossarizeParagraph.test.ts
import { glossarizeParagraph } from "../../src/lib/glossarizer";

describe("glossarizeParagraph", () => {
  let p: HTMLParagraphElement;

  beforeEach(() => {
    p = document.createElement("p");
  });

  it("wraps a single glossary term (API)", () => {
    p.innerHTML = "The API is useful.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toContain(
      `<span class="gloss" data-tippy-content="Short for Application Programming Interface- a method for two aspects of a complex program, or even separate programs, to communicate.">API</span>`
    );
  });

  it("wraps CSS glossary term", () => {
    p.innerHTML = "We use CSS for styling.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toContain("class=\"gloss\"");
    expect(p.innerHTML).toContain("Cascading Style Sheets");
  });

  it("wraps JS alias correctly", () => {
    p.innerHTML = "JS is widely used.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toContain("JavaScript is a programming language");
    expect(p.innerHTML).toContain(">JS<");
  });

  it("wraps JavaScript alias correctly", () => {
    p.innerHTML = "JavaScript powers the web.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toContain(">JavaScript<");
  });

  it("wraps HTML glossary term", () => {
    p.innerHTML = "HTML is the structure of web pages.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toContain(">HTML<");
  });

  it("does not change text without glossary terms", () => {
    p.innerHTML = "No glossary terms here.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toBe("No glossary terms here.");
  });

  it("only explains the first time a term is used", () => {
    p.innerHTML = "CSS and more CSS.";
    glossarizeParagraph(p);
    expect(p.querySelectorAll(".gloss")).toHaveLength(1);
    expect(p.innerHTML).toMatch(/<\/span> and more CSS\.$/);
  });

  it("explains JS once when both names are used", () => {
    p.innerHTML = "JavaScript, or JS.";
    glossarizeParagraph(p);
    expect(p.querySelectorAll(".gloss")).toHaveLength(1);
  });

  it("handles every term together without changing the text or other tags", () => {
    p.innerHTML = "An <b>API</b> for HTML, CSS and JS.";
    glossarizeParagraph(p);
    expect(p.querySelectorAll(".gloss")).toHaveLength(4);
    expect(p.textContent).toBe("An API for HTML, CSS and JS.");
    expect(p.querySelector("b .gloss")?.textContent).toBe("API");
  });

  it.each(["JSON", "RAPID", "HTMLElement", "SCSS"])("does not pick a term out of the middle of %s", (word) => {
    p.innerHTML = `Then there is ${word}.`;
    glossarizeParagraph(p);
    expect(p.innerHTML).toBe(`Then there is ${word}.`);
  });

  it("skips a longer word and explains the real term after it", () => {
    p.innerHTML = "JSON came from JS.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toMatch(/^JSON came from <span class="gloss"[^>]*>JS<\/span>\.$/);
  });

  it("does not touch links or other attributes", () => {
    p.innerHTML = `Read <a href="/blog/CSS-tips" title="HTML tips">this</a>.`;
    glossarizeParagraph(p);
    expect(p.innerHTML).toBe(`Read <a href="/blog/CSS-tips" title="HTML tips">this</a>.`);
  });

  it("explains a term in the text even when a link before it contains the term", () => {
    p.innerHTML = `<a href="/CSS">This</a> is about CSS.`;
    glossarizeParagraph(p);
    expect(p.querySelector("a")?.getAttribute("href")).toBe("/CSS");
    expect(p.querySelector(".gloss")?.textContent).toBe("CSS");
  });
});
