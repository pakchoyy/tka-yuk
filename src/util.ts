export const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
// Teks soal memakai **tebal** dan \n; diubah menjadi HTML aman.
export const fmt = (s: string) => esc(s).replace(/\*\*([^*]+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
export const SITE = "https://tka-yuk.web.id";
export const GROUP = "https://chat.whatsapp.com/IncXzLhpxfa5gjB3JOVORF";
export const CHANNEL = "https://whatsapp.com/channel/0029VbEGfOh1XquXeYnHCw2V";
export const TIKTOK = "https://www.tiktok.com/@pak.choyy";
export const MARK = `<img class="mark" src="/icons/icon-192.png?v=1" width="36" height="36" alt="" style="border-radius:24%">`;
