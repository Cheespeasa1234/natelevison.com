const pdf = (text: string) => new Response(text, { headers: { "content-type": "application/pdf" } });
const text = (buffer: ArrayBuffer | null) => buffer && Buffer.from(buffer).toString();

describe("resume from Google Docs", () => {
    let getResumePdf: () => Promise<ArrayBuffer | null>;
    let google: jest.SpyInstance;
    let now = 0;

    beforeEach(() => {
        jest.resetModules();
        getResumePdf = require("../../src/lib/resume").getResumePdf;
        google = jest.spyOn(global, "fetch");
        now = 1_000_000;
        jest.spyOn(Date, "now").mockImplementation(() => now);
        jest.spyOn(console, "error").mockImplementation(() => {});
    });
    afterEach(() => jest.restoreAllMocks());

    test("asks Google once for visitors at the same time, then picks up edits", async () => {
        google.mockImplementation(async () => pdf("old"));
        const both = await Promise.all([getResumePdf(), getResumePdf()]);
        expect(both.map(text)).toEqual(["old", "old"]);
        expect(google).toHaveBeenCalledTimes(1);

        google.mockImplementation(async () => pdf("new"));
        expect(text(await getResumePdf())).toBe("old");
        now += 2 * 60 * 1000;
        expect(text(await getResumePdf())).toBe("new");
    });

    test("keeps the last good copy when Google fails", async () => {
        google.mockImplementation(async () => pdf("good"));
        await getResumePdf();
        now += 2 * 60 * 1000;
        google.mockRejectedValue(new Error("offline"));
        expect(text(await getResumePdf())).toBe("good");
    });

    test("does not mistake a sign-in page for a resume, and recovers", async () => {
        google.mockImplementation(async () => new Response("<html>", { headers: { "content-type": "text/html" } }));
        expect(await getResumePdf()).toBeNull();
        now += 30 * 1000;
        google.mockImplementation(async () => pdf("shared now"));
        expect(text(await getResumePdf())).toBe("shared now");
    });

    test("waits before asking again after a failure", async () => {
        google.mockImplementation(async () => new Response("no", { status: 500, headers: { "content-type": "application/pdf" } }));
        expect(await getResumePdf()).toBeNull();
        now += 29 * 1000;
        await getResumePdf();
        expect(google).toHaveBeenCalledTimes(1);
        now += 1000;
        await getResumePdf();
        expect(google).toHaveBeenCalledTimes(2);
    });
});
