import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/contact/contact-form";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/content/projects";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
describe("project cards", () => {
  it("opens details as a dialog action and keeps the project summary visible", async () => {
    const user = userEvent.setup();
    const onView = vi.fn();
    render(<ProjectCard project={projects[0]} index={0} onView={onView} />);
    expect(screen.getByText(projects[0].shortDescription)).toBeVisible();
    const button = screen.getByRole("button", { name: "View NILE details" });
    expect(button).toHaveAttribute("aria-haspopup", "dialog");
    await user.click(button);
    expect(onView).toHaveBeenCalledWith(projects[0]);
    expect(screen.queryByRole("link")).toBeNull();
  });
});
describe("theme control", () => {
  it("toggles and persists light and dark themes", async () => {
    const user = userEvent.setup();
    localStorage.removeItem("portfolio-theme");
    document.documentElement.className = "";
    render(
      <ThemeProvider>
        <TooltipProvider>
          <ThemeToggle />
        </TooltipProvider>
      </ThemeProvider>,
    );
    const toggle = screen.getByRole("button", {
      name: /switch to (light|dark) theme/i,
    });
    await user.click(toggle);
    const stored = localStorage.getItem("portfolio-theme");
    expect(stored === "light" || stored === "dark").toBe(true);
    expect(document.documentElement.classList.contains(stored!)).toBe(true);
    await user.click(
      screen.getByRole("button", { name: /switch to (light|dark) theme/i }),
    );
    const next = localStorage.getItem("portfolio-theme");
    expect(next === "light" || next === "dark").toBe(true);
    expect(next).not.toBe(stored);
  });
});
describe("contact form", () => {
  beforeEach(() => {
    vi.stubEnv(
      "VITE_FORMSPREE_ENDPOINT",
      "https://formspree.io/f/automated-test",
    );
  });
  it("offers direct email when no endpoint is configured", () => {
    vi.stubEnv("VITE_FORMSPREE_ENDPOINT", "");
    render(<ContactForm />);
    expect(screen.queryByRole("form")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent(
      "temporarily unavailable",
    );
    expect(
      screen.getByRole("link", { name: /Email me directly/ }),
    ).toHaveAttribute("href", "mailto:kamalwamanish@gmail.com");
  });
  it("shows field errors without sending invalid input", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);
    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(await screen.findAllByRole("alert")).toHaveLength(4);
    expect(fetchMock).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
  it("posts JSON to Formspree and preserves inputs on failure", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);
    await user.type(screen.getByLabelText(/Full name/), "Test Person");
    await user.type(screen.getByLabelText(/Email address/), "test@example.com");
    await user.type(screen.getByLabelText(/Subject/), "Engineering role");
    await user.type(
      screen.getByLabelText(/^Message/),
      "A valid enquiry about an engineering position.",
    );
    await user.click(screen.getByRole("button", { name: "Send message" }));
    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "could not be submitted",
      ),
    );
    expect(screen.getByLabelText(/^Message/)).toHaveValue(
      "A valid enquiry about an engineering position.",
    );
    expect(fetchMock).toHaveBeenCalledWith(
      "https://formspree.io/f/automated-test",
      expect.objectContaining({
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }),
    );
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body._gotcha).toBe("");
    expect(body.email).toBe("test@example.com");
    vi.unstubAllGlobals();
  });
});
