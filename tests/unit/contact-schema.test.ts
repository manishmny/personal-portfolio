import { describe, expect, it } from "vitest";
import { contactSchema } from "@/schemas/contact.schema";
const valid = {
  name: "A Recruiter",
  email: "hello@example.com",
  subject: "Engineering opportunity",
  message: "I would like to discuss an engineering opportunity.",
  _gotcha: "",
};
describe("enquiry validation", () => {
  it("accepts and trims valid submissions", () => {
    expect(
      contactSchema.parse({ ...valid, name: "  A Recruiter  " }).name,
    ).toBe("A Recruiter");
  });
  it.each([
    { name: " " },
    { email: "invalid" },
    { subject: "Hi" },
    { subject: "Hello\r\nBcc: other@example.com" },
    { message: "Too short" },
    { message: "a".repeat(5001) },
    { name: "a".repeat(101) },
    { _gotcha: "spam" },
  ])("rejects invalid or spam input: %j", (override) => {
    expect(contactSchema.safeParse({ ...valid, ...override }).success).toBe(
      false,
    );
  });
});
