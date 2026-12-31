import type { RequestHandler } from "./$types";
import { getResumePdf } from "$lib/resume";
import { HTTP } from "$lib/apis";

// Shown only if Google has not answered since the server started.
const BACKUP_PDF = "/natelevison_resume_4.1.10.pdf";

export const GET: RequestHandler = async ({ url }) => {
    const pdf = await getResumePdf();

    if (pdf === null) {
        return new Response(null, {
            status: HTTP.TEMPORARY_REDIRECT,
            headers: { "Location": BACKUP_PDF, "Cache-Control": "no-store" }
        });
    }

    const disposition = url.searchParams.has("download") ? "attachment" : "inline";
    return new Response(pdf, {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": `${disposition}; filename="natelevison_resume.pdf"`,
            // "private" stops Cloudflare from holding on to an old copy.
            "Cache-Control": "private, no-cache"
        }
    });
};
