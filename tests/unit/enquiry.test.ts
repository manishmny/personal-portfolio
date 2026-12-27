import { describe, expect, it, vi } from "vitest";
import { getFormspreeEndpoint, submitEnquiry } from "@/lib/enquiry";
const endpoint = "https://formspree.io/f/automated-test";
const values = {
  name: "Test Person",
  email: "test@example.com",
  subject: "Engineering opportunity",
  message: "I would like to discuss a software engineering opportunity.",
  _gotcha: "",
};
describe("Formspree configuration", () => {
  it("accepts the public Formspree endpoint", () =>
    expect(getFormspreeEndpoint(endpoint)).toBe(endpoint));
  it.each([
    "",
    "not-a-url",
    "http://formspree.io/f/test",
    "https://example.com/f/test",
    "https://formspree.io/",
    "https://formspree.io/f/test?secret=x",
    "https://user:pass@formspree.io/f/test",
  ])("rejects missing or unsafe endpoints: %s", (value) =>
    expect(getFormspreeEndpoint(value)).toBeNull(),
  );
});
describe("enquiry submission", () => {
  it("never posts without a configured endpoint", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(submitEnquiry(values, null)).rejects.toThrow();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("accepts only a verified successful JSON response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) }),
    );
    await expect(submitEnquiry(values, endpoint)).resolves.toBeUndefined();
  });
  it.each([{ ok: false }, {}, null, "accepted"])(
    "does not treat an unexpected 200 response as success: %j",
    async (result) => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({ ok: true, json: async () => result }),
      );
      await expect(submitEnquiry(values, endpoint)).rejects.toThrow();
    },
  );
  it("rejects a plain HTML response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => {
          throw new SyntaxError("HTML");
        },
      }),
    );
    await expect(submitEnquiry(values, endpoint)).rejects.toThrow();
  });
  it("handles provider errors without claiming delivery", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 429 }),
    );
    await expect(submitEnquiry(values, endpoint)).rejects.toThrow();
  });
});
