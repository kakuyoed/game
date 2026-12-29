import * as T from 'three';
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, u) => a + (b - a) * u;
export const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); }, span = (t, a, b) => clamp((t - a) / (b - a)), step = (a, b, x) => ease((x - a) / (b - a));
export const back = u => { u = clamp(u); const c = 1.9; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };   // nảy quá đà rồi về chỗ
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const wob = (t, s) => Math.sin(t * 1.7 + s) * .5 + Math.sin(t * 2.9 + s * 2.3) * .3 + Math.sin(t * 5.3 + s * 4.1) * .2;
/* Bảng màu lấy đúng từ bàn cờ */
export const TEAM = {
  a: { main: '#1f5fe0', light: '#86b6ff', mid: '#3f7cf0', dark: '#123f9e', land: '#7ab8e6', land2: '#639fd0', css: '#5d97ff' },
  b: { main: '#d92b2b', light: '#ff9f8a', mid: '#ee5146', dark: '#941616', land: '#f0a283', land2: '#dd8468', css: '#ff6a5c' }
};
