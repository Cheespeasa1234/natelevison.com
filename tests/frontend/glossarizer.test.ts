// glossarizeParagraph.test.ts
import { glossarize, glossarizeParagraph, definitionHtml, termPattern } from "../../src/lib/glossarizer";

describe("glossarizeParagraph", () => {
  let p: HTMLParagraphElement;

  /** What the first tooltip says, without any bold */
  const tooltip = () => p.querySelector(".gloss")?.getAttribute("data-tippy-content")?.replace(/<\/?b>/g, "");

  beforeEach(() => {
    p = document.createElement("p");
  });

  it("wraps a single glossary term (API)", () => {
    p.innerHTML = "The API is useful.";
    glossarizeParagraph(p);
    expect(p.querySelector(".gloss")?.textContent).toBe("API");
    expect(p.querySelector(".gloss")?.getAttribute("data-tippy-allowHTML")).toBe("true");
    expect(tooltip()).toContain("Application Programming Interface");
  });

  it("wraps CSS glossary term", () => {
    p.innerHTML = "We use CSS for styling.";
    glossarizeParagraph(p);
    expect(p.innerHTML).toContain("class=\"gloss\"");
    expect(tooltip()).toContain("Cascading Style Sheets");
  });

  it("wraps JS alias correctly", () => {
    p.innerHTML = "JS is widely used.";
    glossarizeParagraph(p);
    expect(tooltip()).toContain("JS is a common abbreviation for JavaScript");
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

  it("explains JavaScript and JS separately, since each has its own definition", () => {
    p.innerHTML = "JavaScript, or JS.";
    glossarizeParagraph(p);
    expect([...p.querySelectorAll(".gloss")].map(e => e.textContent)).toEqual(["JavaScript", "JS"]);
  });

  it("ignores capitals and keeps the word as it was written", () => {
    p.innerHTML = "The Server runs java swing. NESTING is bad.";
    glossarizeParagraph(p);
    expect([...p.querySelectorAll(".gloss")].map(e => e.textContent)).toEqual(["Server", "java swing", "NESTING"]);
    expect(p.textContent).toBe("The Server runs java swing. NESTING is bad.");
  });

  it("explains plurals", () => {
    p.innerHTML = "Two servers and three APIs.";
    glossarizeParagraph(p);
    expect([...p.querySelectorAll(".gloss")].map(e => e.textContent)).toEqual(["servers", "APIs"]);
  });

  it("explains Node.js once, and skips file extensions", () => {
    p.innerHTML = "Run index.html with Node.js.";
    glossarizeParagraph(p);
    expect([...p.querySelectorAll(".gloss")].map(e => e.textContent)).toEqual(["Node"]);
  });

  it("never puts a definition inside of another one", () => {
    p.innerHTML = "HTML, JavaScript, TypeScript, a backend server, a domain, DNS and Nginx.";
    glossarizeParagraph(p);
    glossarizeParagraph(p);
    expect(p.querySelectorAll(".gloss .gloss")).toHaveLength(0);
    expect(p.textContent).toBe("HTML, JavaScript, TypeScript, a backend server, a domain, DNS and Nginx.");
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
    expect(p.textContent).toBe("JSON came from JS.");
    expect(p.firstChild?.textContent).toBe("JSON came from ");
    expect([...p.querySelectorAll(".gloss")].map(e => e.textContent)).toEqual(["JS"]);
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

describe("glossarize", () => {
  const glossed = (html: string) => {
    const page = document.createElement("div");
    page.innerHTML = html;
    glossarize(page);
    return [...page.querySelectorAll(".gloss")].map(e => `${e.closest("p, li")?.id}: ${e.textContent}`);
  };

  it("looks in paragraphs and in both kinds of list", () => {
    expect(glossed(`<p id="p">CSS</p><ul><li id="ul">CSS</li></ul><ol><li id="ol">CSS</li></ol>`)).toEqual(["p: CSS", "ul: CSS", "ol: CSS"]);
  });

  it("leaves headings and code blocks alone", () => {
    expect(glossed(`<h2>CSS</h2><pre><code>CSS</code></pre>`)).toEqual([]);
  });

  it("explains a term once per item when lists are nested", () => {
    expect(glossed(`<ul><li id="out">CSS and CSS<ul><li id="in">CSS and CSS</li></ul></li></ul>`)).toEqual(["out: CSS", "in: CSS"]);
  });

  it("explains a term once in a list item that holds a paragraph", () => {
    expect(glossed(`<ul><li id="li"><p id="p">CSS and CSS</p></li></ul>`)).toEqual(["p: CSS"]);
  });
});

describe("termPattern", () => {
  const found = (term: string, text: string) => termPattern(term).exec(text)?.[0];

  it.each([
    ["server", "servers"], ["patch", "patches"], ["thread", "threading"], ["asynchronous", "asynchronously"],
    ["dynamic", "dynamically"], ["library", "libraries"], ["query", "querying"], ["iterate", "iterating"],
    ["template", "templated"], ["commit", "committed"], ["bug", "bugs"], ["C++", "c++"],
  ])("finds %s in %s", (term, word) => {
    expect(found(term, `some ${word}, here`)).toBe(word);
    expect(found(term, `some ${term}, here`)).toBe(term);
  });

  it.each([
    ["js", "json"], ["java", "javascript"], ["ai", "aid"], ["ip", "ipad"], ["css", "the.css"],
    ["server", "observers"], ["express", "expressed"], ["rust", "rusted"],
  ])("does not find %s in %s", (term, word) => {
    expect(found(term, `some ${word}, here`)).toBeUndefined();
  });
});

describe("definitionHtml", () => {
  it.each([
    ["An *API* is useful.", "An <b>API</b> is useful."],
    ["*Java Swing* and *C++*", "<b>Java Swing</b> and <b>C++</b>"],
    ["No bold here.", "No bold here."],
    ["2 * 3 * 4 and one * alone", "2 * 3 * 4 and one * alone"],
    ["The *<p>* tag & more", "The <b>&lt;p&gt;</b> tag &amp; more"],
  ])("turns %s into HTML", (definition, html) => {
    expect(definitionHtml(definition)).toBe(html);
  });
});
