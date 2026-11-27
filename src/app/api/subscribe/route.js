/**
 * POST /api/subscribe  { email, source? }
 *
 * Adds the address to MailerLite and drops it into the "EMAIL LIST" group.
 * Runs on the server so the API token never reaches the browser.
 *
 * `source` is matched against a fixed list, so a visitor can't pick an
 * arbitrary group. "card-flip" (the Pick 2 Cards popup) also adds the
 * subscriber to MAILERLITE_CARD_FLIP_GROUP_ID when that is set.
 *
 * Env:
 *   MAILERLITE_API_KEY             — token from MailerLite → Integrations → API (secret)
 *   MAILERLITE_GROUP_ID            — main group to add subscribers to (not secret)
 *   MAILERLITE_CARD_FLIP_GROUP_ID  — optional extra group for card-flip signups
 */
const API = "https://connect.mailerlite.com/api/subscribers";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  const key = process.env.MAILERLITE_API_KEY;
  const group = process.env.MAILERLITE_GROUP_ID || "205105993252603234";
  if (!key) {
    return Response.json({ error: "Newsletter is not configured yet." }, { status: 500 });
  }

  let email = "";
  let source = "";
  try {
    ({ email = "", source = "" } = await request.json());
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  email = String(email).trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const groups = [group];
  const cardFlipGroup = process.env.MAILERLITE_CARD_FLIP_GROUP_ID;
  if (source === "card-flip" && cardFlipGroup) groups.push(cardFlipGroup);

  try {
    const res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${key}`,
      },
      // Upserts: an existing subscriber is updated and added to the group,
      // so re-submitting the same address is not an error.
      body: JSON.stringify({ email, groups }),
    });

    if (res.ok) return Response.json({ ok: true });

    const data = await res.json().catch(() => ({}));
    console.error("MailerLite error", res.status, data?.message);
    if (res.status === 422) {
      return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  } catch (err) {
    console.error("MailerLite request failed", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }
}
