// Supabase Edge Function: melhorar-foto
// Recebe a foto do relógio, manda para o Photoroom e devolve a foto em estúdio:
// fundo branco, sombra suave, luz corrigida SEM mudar as cores, relógio intacto.
// A chave fica no cofre do Supabase (secret PHOTOROOM_API_KEY), nunca no site.

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const erro = (status: number, msg: string) =>
  new Response(JSON.stringify({ error: msg }), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return erro(405, "Use POST");

  // 1. Só aceita quem está logado no site
  const auth = req.headers.get("Authorization") ?? "";
  const apikey = req.headers.get("apikey") ?? "";
  const u = await fetch(`${Deno.env.get("SUPABASE_URL")}/auth/v1/user`, {
    headers: { Authorization: auth, apikey },
  });
  if (!u.ok) return erro(401, "Faça login no site para usar a IA.");

  // 2. Lê a foto enviada
  const form = await req.formData();
  const file = form.get("imageFile");
  if (!(file instanceof File)) return erro(400, "Nenhuma foto enviada.");
  if (file.size > 15_000_000) return erro(413, "Foto muito grande (máx. 15 MB).");

  const key = Deno.env.get("PHOTOROOM_API_KEY");
  if (!key) return erro(500, "Chave do Photoroom não configurada no Supabase.");

  // 3. Pede ao Photoroom: fundo branco, sombra suave, luz sem alterar cores
  const fd = new FormData();
  fd.append("imageFile", file, "foto.jpg");
  fd.append("background.color", "FFFFFF");
  fd.append("shadow.mode", "ai.soft");
  fd.append("lighting.mode", "ai.preserve-hue-and-saturation");
  fd.append("padding", "0.12");
  fd.append("outputSize", "1600x1600");
  fd.append("export.format", "jpeg");

  const r = await fetch("https://image-api.photoroom.com/v2/edit", {
    method: "POST",
    headers: { "x-api-key": key },
    body: fd,
  });
  if (!r.ok) {
    const t = (await r.text()).slice(0, 300);
    return erro(502, `Photoroom respondeu ${r.status}: ${t}`);
  }
  return new Response(r.body, { headers: { ...cors, "Content-Type": "image/jpeg" } });
});
