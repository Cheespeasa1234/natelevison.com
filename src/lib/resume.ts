// The resume lives in this Google Doc. Edit the doc and the website follows.
// It must be shared as "Anyone with the link: Viewer".
const DOC_ID = "1zt2IfmxwBCzzNbA0nhm8P7jQ6mgH69bkZcCasutOUs4";
const PDF_URL = `https://docs.google.com/document/d/${DOC_ID}/export?format=pdf`;

const FRESH_MS = 2 * 60 * 1000;
const RETRY_MS = 30 * 1000;
const TIMEOUT_MS = 8 * 1000;

let lastGood: ArrayBuffer | null = null;
let checkAgainAt = 0;
let inProgress: Promise<void> | null = null;

async function refresh(): Promise<void> {
    try {
        const res = await fetch(PDF_URL, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        // A doc that isn't shared can answer with a sign-in page instead of a PDF.
        if (!res.ok || !res.headers.get("content-type")?.startsWith("application/pdf")) {
            throw new Error(`Google answered ${res.status} ${res.headers.get("content-type")}`);
        }
        lastGood = await res.arrayBuffer();
        checkAgainAt = Date.now() + FRESH_MS;
    } catch (error) {
        console.error("Could not get the resume from Google Docs:", error);
        checkAgainAt = Date.now() + RETRY_MS;
    }
}

/** The latest resume PDF, the last one that worked, or null if there has never been one. */
export async function getResumePdf(): Promise<ArrayBuffer | null> {
    if (Date.now() >= checkAgainAt) {
        inProgress ??= refresh().finally(() => { inProgress = null; });
        await inProgress;
    }
    return lastGood;
}
