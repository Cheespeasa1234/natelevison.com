import { API_Result, get, HTTP, post, responseError, responseRedirect, responseSuccess } from "../../src/lib/apis";

describe("API responses", () => {
    test("success carries a message, data and status", async () => {
        const res = responseSuccess("made it", { id: 1 }, HTTP.CREATED);
        expect(res.status).toBe(201);
        expect(await res.json()).toEqual({ message: "made it", status: "success", data: { id: 1 } });
    });

    test("success defaults to 200 and empty data", async () => {
        const res = responseSuccess("ok");
        expect(res.status).toBe(200);
        expect((await res.json()).data).toEqual({});
    });

    test("error carries a message and status", async () => {
        const res = responseError("nope", HTTP.UNAUTHORIZED);
        expect(res.status).toBe(401);
        expect(await res.json()).toEqual({ message: "nope", status: "error" });
    });

    test("redirect is temporary unless told otherwise", () => {
        const res = responseRedirect("https://natelevison.com/blog");
        expect(res.status).toBe(302);
        expect(res.headers.get("location")).toBe("https://natelevison.com/blog");
        expect(responseRedirect("https://natelevison.com/", HTTP.PERMANENT_REDIRECT).status).toBe(308);
    });
});

describe("API requests", () => {
    let fetchSpy: jest.SpyInstance;
    beforeEach(() => { fetchSpy = jest.spyOn(global, "fetch"); });
    afterEach(() => jest.restoreAllMocks());

    test("post sends JSON and reads a success", async () => {
        fetchSpy.mockResolvedValue(responseSuccess("saved", { id: 1 }));
        const result = await post("/api/thing", { name: "a" });
        expect(fetchSpy).toHaveBeenCalledWith("/api/thing", {
            method: "POST",
            body: '{"name":"a"}',
            headers: { "Content-Type": "application/json" },
        });
        expect(result).toBeInstanceOf(API_Result);
        expect(result.isSuccess()).toBe(true);
        expect(result.isError()).toBe(false);
        expect(result.data).toEqual({ id: 1 });
    });

    test("get reads an error", async () => {
        fetchSpy.mockResolvedValue(responseError("gone", HTTP.NOT_FOUND));
        const result = await get("/api/thing");
        expect(fetchSpy).toHaveBeenCalledWith("/api/thing", { method: "GET" });
        expect(result.isSuccess()).toBe(false);
        expect(result.isError()).toBe(true);
        expect(result.message).toBe("gone");
    });
});
