import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const cookieName = "prakriti_access";
const sessionSeconds = 8 * 60 * 60;
const noStore = "private, no-store";

function matches(value: string, expected: string) {
  const digest = (input: string) => createHash("sha256").update(input).digest();
  return timingSafeEqual(digest(value), digest(expected));
}

function signExpiry(expiry: string, password: string) {
  return createHmac("sha256", password).update("prakriti-access:" + expiry).digest("hex");
}

function passwordPage(invalid = false) {
  return new NextResponse(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Unlock Prakriti</title>
  <style>
    body { margin: 0; min-height: 100dvh; display: grid; place-items: center; background: #111; color: #f2f2f2; font: 16px system-ui, sans-serif; }
    main { width: min(24rem, calc(100% - 4rem)); }
    form { display: grid; gap: .75rem; }
    input, button { font: inherit; padding: .75rem; border: 1px solid #777; border-radius: .5rem; }
    input { background: #222; color: inherit; }
    button { background: #f2f2f2; color: #111; cursor: pointer; font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <h1>Unlock Prakriti</h1>
    <form method="post" action="/site-access">
      <label for="password">Site password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
      ${invalid ? '<p role="alert">Incorrect password. Try again.</p>' : ""}
      <button type="submit">Unlock site</button>
    </form>
  </main>
</body>
</html>`,
    {
      status: 401,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": noStore },
    },
  );
}

export async function proxy(request: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  if (!password) {
    if (process.env.NODE_ENV === "development") return NextResponse.next();
    return new NextResponse("Site access is not configured.", {
      status: 503,
      headers: { "Cache-Control": noStore },
    });
  }

  const now = Math.floor(Date.now() / 1000);
  if (request.method === "POST" && request.nextUrl.pathname === "/site-access") {
    const form = await request.formData().catch(() => null);
    const submitted = form?.get("password");
    if (typeof submitted !== "string" || !matches(submitted, password)) {
      return passwordPage(true);
    }

    const expiry = String(now + sessionSeconds);
    const response = new NextResponse(null, {
      status: 303,
      headers: { Location: new URL("/", request.url).href, "Cache-Control": noStore },
    });
    response.cookies.set(cookieName, expiry + "." + signExpiry(expiry, password), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: sessionSeconds,
    });
    return response;
  }

  const [expiry, signature] = request.cookies.get(cookieName)?.value.split(".", 2) ?? [];
  if (expiry && signature && Number(expiry) > now && matches(signature, signExpiry(expiry, password))) {
    return NextResponse.next({ headers: { "Cache-Control": noStore, "Vercel-CDN-Cache-Control": "no-store" } });
  }

  return passwordPage();
}
