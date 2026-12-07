/**
 * Sends a form submission to our own API route (/api/enquiry), which emails it
 * to site.enquiryEmail on the server. See .env.local.example for setup.
 */
export async function sendEnquiry(
  subject: string,
  fields: Record<string, string | undefined>,
  replyTo?: string,
) {
  const res = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, fields, replyTo }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    throw new Error(data.message || "Could not send your enquiry.");
  }
}
