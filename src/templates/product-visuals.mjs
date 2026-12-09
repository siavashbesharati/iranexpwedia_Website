/**
 * Product visuals for IranRoom and Exsora, in the same inline-SVG style as
 * src/templates/visuals.mjs (which draws the Bidar screens): a few KB, no
 * layout shift, and mirrored automatically for RTL/LTR.
 */

import { esc } from '../lib/html.mjs';

const W = 640;

function frame(locale, height, body, title) {
  const rtl = locale === 'fa';
  const dotX = rtl ? [W - 22, W - 40, W - 58] : [22, 40, 58];
  return `<svg viewBox="0 0 ${W} ${height}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${height}" rx="14" fill="#fffcf4"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${height - 1}" rx="13.5" fill="none" stroke="#ded0b6"/>
  <rect x="1" y="1" width="${W - 2}" height="38" rx="13" fill="#e7ebf3"/>
  <circle cx="${dotX[0]}" cy="20" r="4" fill="#c8b593"/>
  <circle cx="${dotX[1]}" cy="20" r="4" fill="#c8b593"/>
  <circle cx="${dotX[2]}" cy="20" r="4" fill="#c8b593"/>
  <text x="${W / 2}" y="24" text-anchor="middle" font-family="Vazirmatn, system-ui, sans-serif" font-size="12" fill="#6b5c46">${esc(title)}</text>
  ${body}
</svg>`;
}

const FONT = 'Vazirmatn, system-ui, sans-serif';

/** IranRoom: one live class — video tiles, shared board, attendee rail. */
export function classroomVisual(locale) {
  const rtl = locale === 'fa';
  const H = 420;
  const X = (x, w = 0) => (rtl ? W - x - w : x);
  const TX = (x) => (rtl ? W - x : x);
  const anchor = rtl ? 'end' : 'start';

  const tiles = [0, 1, 2, 3].map((i) => {
    const x = X(24 + i * 76, 68);
    return `<rect x="${x}" y="62" width="68" height="46" rx="8" fill="${i === 0 ? '#c3cfe4' : '#ece2d0'}" stroke="#ded0b6"/>
    <circle cx="${x + 34}" cy="${i === 0 ? 80 : 82}" r="9" fill="${i === 0 ? '#1f3c78' : '#c8b593'}"/>
    <rect x="${x + 18}" y="${i === 0 ? 92 : 94}" width="32" height="6" rx="3" fill="${i === 0 ? '#40639f' : '#ded0b6'}"/>`;
  }).join('\n');

  const label = locale === 'fa'
    ? { board: 'تخته‌ی مشترک', live: 'پخش زنده · ۴ ویدئو', sms: 'یادآوری با پیامک', pay: 'شهریه: ۱۲ دریافت' }
    : { board: 'Shared whiteboard', live: 'Live · 4 video feeds', sms: 'SMS reminder sent', pay: 'Tuition: 12 collected' };

  return frame(locale, H, `
  ${tiles}
  <rect x="${X(24, 380)}" y="124" width="380" height="180" rx="10" fill="#f4eee2" stroke="#ded0b6"/>
  <path d="M ${X(60, 0)} 200 q 60 -46 120 0 t 120 0" fill="none" stroke="#1f3c78" stroke-width="3" stroke-linecap="round"/>
  <text x="${TX(24 + 8)}" y="${124 + 26}" text-anchor="${anchor}" font-family="${FONT}" font-size="12" fill="#6b5c46">${esc(label.board)}</text>
  <rect x="${X(24, 380)}" y="320" width="380" height="34" rx="8" fill="#ece2d0"/>
  <circle cx="${X(44, 8) + 4}" cy="337" r="5" fill="#0f7c8c"/>
  <text x="${TX(60)}" y="341" text-anchor="${anchor}" font-family="${FONT}" font-size="12" fill="#241c12">${esc(label.live)}</text>
  <rect x="${X(420, 196)}" y="124" width="196" height="112" rx="10" fill="#fffcf4" stroke="#ded0b6"/>
  <text x="${TX(432)}" y="146" text-anchor="${anchor}" font-family="${FONT}" font-size="11" fill="#6b5c46">${esc(label.sms)}</text>
  ${[0, 1, 2].map((i) => `<circle cx="${X(434 + 4, 12) + 6}" cy="${166 + i * 22}" r="6" fill="#c3cfe4"/>
    <rect x="${X(452, 140)}" y="${162 + i * 22}" width="${140 - i * 26}" height="8" rx="4" fill="#ece2d0"/>`).join('\n')}
  <rect x="${X(420, 196)}" y="250" width="196" height="104" rx="10" fill="#f3e4d8" stroke="#ded0b6"/>
  <text x="${TX(432)}" y="272" text-anchor="${anchor}" font-family="${FONT}" font-size="11" fill="#6b5c46">${esc(label.pay)}</text>
  <rect x="${X(432, 100)}" y="286" width="100" height="22" rx="6" fill="#cbe4e7"/>
  <rect x="${X(432, 172)}" y="318" width="172" height="8" rx="4" fill="#c3cfe4"/>
  `, locale === 'fa' ? 'ایران‌روم — اتاق کلاس' : 'IranRoom — the classroom');
}

/** Exsora: a store grid built from posts, plus one paid order. */
export function storefrontVisual(locale) {
  const rtl = locale === 'fa';
  const H = 420;
  const X = (x, w = 0) => (rtl ? W - x - w : x);
  const TX = (x) => (rtl ? W - x : x);
  const anchor = rtl ? 'end' : 'start';

  const cards = [0, 1, 2, 3, 4, 5].map((i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = X(24 + col * 132, 120);
    const y = 64 + row * 120;
    return `<rect x="${x}" y="${y}" width="120" height="104" rx="10" fill="#fffcf4" stroke="#ded0b6"/>
    <rect x="${x + 10}" y="${y + 10}" width="100" height="52" rx="6" fill="#ece2d0"/>
    <rect x="${x + 10}" y="${y + 70}" width="62" height="8" rx="4" fill="#c3cfe4"/>
    <rect x="${x + 10}" y="${y + 84}" width="${40 + (i % 3) * 14}" height="8" rx="4" fill="#cbe4e7"/>`;
  }).join('\n');

  const label = locale === 'fa'
    ? { store: 'فروشگاه از پست‌ها', order: 'سفارش #۱۰۴۲ · پرداخت شد', pay: 'درگاه آنلاین', direct: 'دایرکت → سفارش' }
    : { store: 'Store built from posts', order: 'Order #1042 · paid', pay: 'Online gateway', direct: 'Direct → order' };

  return frame(locale, H, `
  <text x="${TX(24)}" y="52" text-anchor="${anchor}" font-family="${FONT}" font-size="12" fill="#6b5c46">${esc(label.store)}</text>
  ${cards}
  <rect x="${X(24, 380)}" y="308" width="380" height="88" rx="10" fill="#f3e4d8" stroke="#ded0b6"/>
  <circle cx="${X(48, 10) + 5}" cy="336" r="7" fill="#0f7c8c"/>
  <text x="${TX(68)}" y="340" text-anchor="${anchor}" font-family="${FONT}" font-size="12" fill="#241c12">${esc(label.order)}</text>
  <rect x="${X(68, 180)}" y="356" width="180" height="10" rx="5" fill="#c3cfe4"/>
  <rect x="${X(68, 120)}" y="374" width="120" height="10" rx="5" fill="#e7ebf3"/>
  <rect x="${X(420, 196)}" y="308" width="196" height="88" rx="10" fill="#fffcf4" stroke="#ded0b6"/>
  <text x="${TX(432)}" y="330" text-anchor="${anchor}" font-family="${FONT}" font-size="11" fill="#6b5c46">${esc(label.pay)}</text>
  <rect x="${X(432, 172)}" y="342" width="172" height="24" rx="6" fill="#cbe4e7"/>
  <text x="${TX(432)}" y="386" text-anchor="${anchor}" font-family="${FONT}" font-size="11" fill="#1f3c78">${esc(label.direct)}</text>
  `, locale === 'fa' ? 'اکسورا — فروشگاه اینستاگرام' : 'Exsora — the Instagram storefront');
}
