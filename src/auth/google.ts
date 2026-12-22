// Login Google (OIDC, alur kode otorisasi + PKCE + state + nonce), tanpa pustaka.
// Token ID diterima langsung dari server Google lewat TLS, jadi (OIDC Core 3.1.3.7) cukup periksa klaimnya.
import { sha256, tokenAcak, type Identitas } from "./sesi";

const AUTH = "https://accounts.google.com/o/oauth2/v2/auth", TOKEN = "https://oauth2.googleapis.com/token";
const b64url = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export type Mulai = { url: string; simpan: string };

export async function mulaiGoogle(clientId: string, redirectUri: string): Promise<Mulai> {
  const state = tokenAcak(), nonce = tokenAcak(), verifier = tokenAcak();
  const challenge = b64url(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  const q = new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri, response_type: "code", scope: "openid email profile", state, nonce, code_challenge: challenge, code_challenge_method: "S256", prompt: "select_account" });
  return { url: `${AUTH}?${q}`, simpan: `${state}.${nonce}.${verifier}` };
}

export async function selesaiGoogle(o: { clientId: string; clientSecret: string; redirectUri: string; code: string; state: string; simpan: string; now: number; ambil?: typeof fetch }): Promise<Identitas> {
  const [state, nonce, verifier] = o.simpan.split(".");
  if (!state || !nonce || !verifier || !o.code || (await sha256(o.state)) !== (await sha256(state))) throw new Error("state");
  const r = await (o.ambil ?? fetch)(TOKEN, {
    method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", code: o.code, client_id: o.clientId, client_secret: o.clientSecret, redirect_uri: o.redirectUri, code_verifier: verifier }).toString(),
  });
  if (!r.ok) throw new Error("tukar-kode");
  const { id_token } = (await r.json()) as { id_token?: string };
  const isi = id_token?.split(".")[1];
  if (!isi) throw new Error("token");
  const k = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(isi.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)))) as
    { iss?: string; aud?: string; exp?: number; nonce?: string; sub?: string; email?: string; email_verified?: boolean; name?: string };
  if ((k.iss !== "https://accounts.google.com" && k.iss !== "accounts.google.com") || k.aud !== o.clientId || !k.exp || k.exp * 1000 <= o.now || k.nonce !== nonce || !k.sub || !k.email || k.email_verified !== true) throw new Error("klaim");
  return { sub: k.sub, email: k.email, nama: k.name?.trim() || k.email.split("@")[0] };
}
