import { GET } from "../../src/routes/resume.pdf/+server";
import { getResumePdf } from "../../src/lib/resume";

jest.mock("../../src/lib/resume");
const mockedPdf = jest.mocked(getResumePdf);

const visit = (path: string) => GET({ url: new URL(path, "https://natelevison.com") } as Parameters<typeof GET>[0]);

describe("/resume.pdf", () => {
    test("shows the PDF in the browser and keeps it out of shared caches", async () => {
        mockedPdf.mockResolvedValue(new TextEncoder().encode("the pdf").buffer as ArrayBuffer);
        const res = await visit("/resume.pdf");
        expect(res.status).toBe(200);
        expect(res.headers.get("content-type")).toBe("application/pdf");
        expect(res.headers.get("content-disposition")).toBe('inline; filename="natelevison_resume.pdf"');
        expect(res.headers.get("cache-control")).toContain("private");
        expect(await res.text()).toBe("the pdf");
    });

    test("?download saves it as a file", async () => {
        mockedPdf.mockResolvedValue(new ArrayBuffer(1));
        const res = await visit("/resume.pdf?download");
        expect(res.headers.get("content-disposition")).toBe('attachment; filename="natelevison_resume.pdf"');
    });

    test("sends people to a backup that exists when there is no PDF", async () => {
        mockedPdf.mockResolvedValue(null);
        const res = await visit("/resume.pdf");
        expect(res.status).toBe(307);
        expect(res.headers.get("cache-control")).toBe("no-store");
        const { existsSync } = jest.requireActual<typeof import("fs")>("fs");
        expect(existsSync("static" + res.headers.get("location"))).toBe(true);
    });
});
