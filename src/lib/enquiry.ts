import type { ContactValues } from "@/schemas/contact.schema";

export function getFormspreeEndpoint(
  value: string | undefined = import.meta.env.VITE_FORMSPREE_ENDPOINT,
): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (
      url.origin !== "https://formspree.io" ||
      !/^\/f\/[A-Za-z0-9_-]+$/.test(url.pathname) ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    )
      return null;
    return url.href;
  } catch {
    return null;
  }
}

export async function submitEnquiry(
  data: ContactValues,
  endpoint = getFormspreeEndpoint(),
): Promise<void> {
  if (!endpoint || !getFormspreeEndpoint(endpoint))
    throw new Error("Enquiry form unavailable");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error("Enquiry was not accepted");
  const result: unknown = await response.json();
  if (
    typeof result !== "object" ||
    !result ||
    !("ok" in result) ||
    result.ok !== true
  )
    throw new Error("Invalid enquiry response");
}
