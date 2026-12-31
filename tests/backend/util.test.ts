import { sanitize, onlyHasGivenChars, removeAllInvalidCharacters, alphanum, stringHasContent, similarity, wordSimilarity } from "../../src/lib/util";

describe("string operation testing suite", () => {
    test("checks if string only has given chars", () => {
        expect(onlyHasGivenChars("abc", "abcdef")).toBe(true);
        expect(onlyHasGivenChars("a", "abcdef")).toBe(true);
        expect(onlyHasGivenChars("abcdefg", "abcdef")).toBe(false);
        expect(onlyHasGivenChars("129su82j8", "abcdef")).toBe(false);
        expect(onlyHasGivenChars("129su82j8", "1289suj")).toBe(true);
    });

    test("allows letters and numbers when no characters are given", () => {
        expect(onlyHasGivenChars("abcXYZ123", "")).toBe(true);
        expect(onlyHasGivenChars("not allowed!", "")).toBe(false);
    });

    test("empty text never has a wrong character", () => {
        expect(onlyHasGivenChars("", "abc")).toBe(true);
    });
    
    test("properly removes chars from string", () => {
        expect(removeAllInvalidCharacters("abcdef", alphanum, '')).toBe("abcdef");
        expect(removeAllInvalidCharacters("abcef 1358", alphanum + " ", '')).toBe("abcef 1358");
        expect(removeAllInvalidCharacters("abce!!!f1358", alphanum, '')).toBe("abcef1358");
        expect(removeAllInvalidCharacters("#(*@$&(!@&$(*!@%&", alphanum, '')).toBe("");
        expect(removeAllInvalidCharacters("he!!o", alphanum, 'l')).toBe("hello");
    });

    test("treats an emoji as one character", () => {
        expect(removeAllInvalidCharacters("a😀b", alphanum, "-")).toBe("a-b");
    });

    test("sanitize keeps only letters, numbers and spaces", () => {
        expect(sanitize("<b>C++ & Java 21</b>")).toBe("bC  Java 21b");
        expect(sanitize("")).toBe("");
    });

    test("detects non existent strings", () => {
        expect(stringHasContent("hello")).toBe(true);
        expect(stringHasContent(undefined)).toBe(false);
        expect(stringHasContent(null)).toBe(false);
        expect(stringHasContent("")).toBe(false);
        expect(stringHasContent(" ")).toBe(true);
        expect(stringHasContent({} as string)).toBe(true);
    });

    test("correct string similarities", () => {
        expect(similarity("hello", "hewwo")).toBeGreaterThan(similarity("hello", "fartshitting"));
        expect(similarity("hello", "hello")).toEqual(similarity("bye", "bye"));
        expect(similarity("word1", "thing2")).toEqual(similarity("thing2", "word1"));
        expect(similarity("hello", "hello")).toEqual(1.0);
        expect(similarity("hello", "1ello")).toEqual(0.8);
        expect(similarity("hello", "12llo")).toEqual(0.6);
        expect(similarity("hello", "123lo")).toEqual(0.4);
        expect(similarity("hello", "1234o")).toEqual(0.2);
        expect(similarity("hello", "12345")).toEqual(0.0);
    });

    test("similarity ignores case and handles empty strings", () => {
        expect(similarity("HELLO", "hello")).toEqual(1.0);
        expect(similarity("", "")).toEqual(1.0);
        expect(similarity("hello", "")).toEqual(0.0);
    });

    test("similarity counts added and missing letters", () => {
        expect(similarity("hell", "hello")).toEqual(0.8);
        expect(similarity("kitten", "sitting")).toBeCloseTo(4 / 7, 5);
    });

    test("correct sentence similarities", () => {
        expect(wordSimilarity("hello world", "world hello")).toEqual(1.0);
        expect(wordSimilarity("a b c d", "a b c e")).toEqual(0.75);
        expect(wordSimilarity("a b c d", "a b e e")).toEqual(0.50);
        expect(wordSimilarity("", "a")).toEqual(0);
        expect(wordSimilarity("!$%$", "!$%$")).toEqual(1);
        expect(wordSimilarity("abe !$%$", "!$%$ abc")).toBeCloseTo(5/6, 5);
        expect(wordSimilarity("abc", "edau")).toEqual(similarity("abc", "edau"));
        expect(wordSimilarity("a432983fh4bc", "edau")).toEqual(similarity("a432983fh4bc", "edau"));
        expect(wordSimilarity("a4329 83fh4bc", "edau")).toEqual(similarity("a43 29 83fh4 bc", "edau"));
    });

    test("sentence similarity ignores case, and extra words in the source", () => {
        expect(wordSimilarity("How I Made My Own Server Fast", "server")).toEqual(1.0);
    });

    test("an empty query matches nothing", () => {
        expect(wordSimilarity("hello world", "")).toEqual(0);
    });
});