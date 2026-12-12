/* Cloudflare Pages Function: proxy to Apps Script backend (server-side, not blocked in China) */
export async function onRequestPost(context) {
  const body = await context.request.text();
  const res = await fetch("https://script.google.com/macros/s/AKfycbzpw9gRJtIvGyrrVo9eSwSg_ZOchNVOYNFiKr6OdMU7i8cF6oSmf7nE-J_aRaCDHGaPDQ/exec", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: body,
    redirect: "follow"
  });
  const text = await res.text();
  return new Response(text, { status: res.status, headers: { "Content-Type": "application/json" } });
}
