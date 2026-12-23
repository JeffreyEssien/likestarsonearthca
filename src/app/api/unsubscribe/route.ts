import { mutateAdminDb, recordAudit } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET(request: Request) {
  const email = new URL(request.url).searchParams.get("email")?.trim().toLowerCase() || "";
  if (email && email.includes("@")) {
    if (isPhpApiEnabled()) {
      await phpFetch("mail/unsubscribe", { method: "POST", body: { email }, token: null });
    } else {
      await mutateAdminDb((db) => {
        if (!db.unsubscribedEmails.includes(email)) {
          db.unsubscribedEmails.push(email);
          recordAudit(db, {
            actor: email,
            actorRole: "family",
            category: "record",
            action: "casl_unsubscribed",
            target: email,
            detail: "One-click unsubscribe from marketing email",
            source: "Unsubscribe Link",
          });
        }
      });
    }
  }

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Unsubscribed — Like Stars on Earth</title></head>
<body style="margin:0;padding:48px 20px;background:#F7F4EC;font-family:Inter,Arial,sans-serif;color:#191C1B;text-align:center;">
  <div style="max-width:480px;margin:0 auto;background:#FFFFFF;border:1px solid #DFDDD4;padding:36px 28px;">
    <h1 style="margin:0 0 12px;color:#175046;font-size:24px;">You&apos;re unsubscribed</h1>
    <p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#545D5A;">
      ${email ? `<strong>${email.replace(/</g, "&lt;")}</strong> has been removed` : "Your email has been removed"} from Like Stars on Earth marketing emails. You will still receive transactional booking confirmations and receipts.
    </p>
    <a href="/" style="display:inline-block;padding:12px 24px;background:#175046;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:0.1em;">Return to Website</a>
  </div>
</body></html>`;

  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
