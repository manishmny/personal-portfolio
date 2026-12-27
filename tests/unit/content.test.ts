import { describe, expect, it } from "vitest";
import { projects, getProject } from "@/content/projects";
import { resume } from "@/content/resume";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
describe("verified content", () => {
  it("publishes only the confirmed featured projects with unique identifiers", () => {
    expect(projects.map((project) => project.slug)).toEqual(["nile", "lony"]);
    expect(new Set(projects.map((project) => project.id)).size).toBe(
      projects.length,
    );
  });
  it("does not fabricate unknown projects", () => {
    expect(getProject("linxed")).toBeUndefined();
  });
  it("publishes only the supplied full-stack resume", () => {
    expect(readdirSync("public/resumes")).toEqual([
      "manish-kamalwa-full-stack.pdf",
    ]);
    expect(
      readFileSync(join(process.cwd(), "public", resume.path))
        .subarray(0, 5)
        .toString(),
    ).toBe("%PDF-");
  });
});
