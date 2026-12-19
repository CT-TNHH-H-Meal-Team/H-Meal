// Trang trí Giáng sinh: thanh đếm ngược + dây đèn, tuyết rơi, quả châu treo banner
import { useMemo } from "react";
import { isXmas } from "../lib/season.js";

function daysToXmas() {
  const now = new Date();
  const xmas = new Date(now.getFullYear(), 11, 25);
  const day = 86400000;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((xmas - start) / day);
}

export function XmasTopbar() {
  if (!isXmas()) return null;
  const d = daysToXmas();
  const msg = d > 1 ? `Còn ${d} ngày nữa là Giáng Sinh` : d === 1 ? "Ngày mai là Giáng Sinh" : d === 0 ? "Merry Christmas! Chúc bạn một mùa Giáng Sinh ấm áp" : "Cảm ơn bạn đã đồng hành cùng H-Meal";
  return (
    <div className="xmas-top" role="note">
      <div className="xmas-msg">
        <span aria-hidden="true">🎄</span>
        <b>{msg}</b>
        <span className="xmas-sep">·</span>
        <span className="xmas-promo">Giảm đến 50%, giảm 140K đơn từ 499K, freeship toàn quốc</span>
        <span className="xmas-gift" aria-hidden="true">🎁</span>
      </div>
      <ul className="bulbs" aria-hidden="true">
        {Array.from({ length: 48 }, (_, i) => <li key={i} />)}
      </ul>
    </div>
  );
}

export function Snow() {
  const on = isXmas();
  const flakes = useMemo(() => Array.from({ length: 36 }, (_, i) => ({
    left: Math.random() * 100,
    size: 4 + Math.random() * 8,
    dur: 9 + Math.random() * 12,
    delay: -Math.random() * 20,
    drift: (Math.random() - 0.5) * 80,
    op: 0.5 + Math.random() * 0.5,
    k: i
  })), []);
  if (!on) return null;
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f) => (
        <i key={f.k} style={{ left: `${f.left}%`, width: f.size, height: f.size, opacity: f.op,
          animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, "--drift": `${f.drift}px` }} />
      ))}
    </div>
  );
}

function Ball({ x, len, r, c1, c2 }) {
  return (
    <g>
      <line x1={x} y1="0" x2={x} y2={len} stroke="#E9D9A6" strokeWidth="1.5" />
      <rect x={x - 5} y={len} width="10" height="7" rx="2" fill="#D9B44A" />
      <circle cx={x} cy={len + 7 + r} r={r} fill={`url(#g-${c1.slice(1)})`} />
      <ellipse cx={x - r * 0.35} cy={len + 7 + r * 0.6} rx={r * 0.25} ry={r * 0.16} fill="#fff" opacity=".55" />
      <defs>
        <radialGradient id={`g-${c1.slice(1)}`} cx="35%" cy="30%"><stop offset="0" stopColor={c2} /><stop offset="1" stopColor={c1} /></radialGradient>
      </defs>
    </g>
  );
}

export function Ornaments() {
  if (!isXmas()) return null;
  // Treo sát mép trên để không đè lên chữ của slide (slide có chừa 64px phía trên khi đang mùa lễ)
  return (
    <div className="car-ornaments" aria-hidden="true">
      <svg viewBox="0 0 1000 150" preserveAspectRatio="xMidYMin slice">
        <Ball x={40} len={6} r={11} c1="#C8102E" c2="#FF6B6B" />
        <Ball x={430} len={10} r={10} c1="#1E7A4C" c2="#6FD39A" />
        <Ball x={560} len={22} r={14} c1="#D9B44A" c2="#FFF0A8" />
        <Ball x={700} len={8} r={10} c1="#C8102E" c2="#FF6B6B" />
        <Ball x={900} len={34} r={17} c1="#1E7A4C" c2="#6FD39A" />
        <Ball x={960} len={12} r={12} c1="#C8102E" c2="#FF6B6B" />
      </svg>
    </div>
  );
}

export function Pine({ className = "" }) {
  if (!isXmas()) return null;
  return (
    <svg className={`pine ${className}`} viewBox="0 0 120 150" aria-hidden="true">
      <rect x="54" y="120" width="12" height="24" fill="#6B4226" />
      <path d="M60 8 24 58h16L16 96h24L8 128h104L80 96h24L80 58h16z" fill="#1E7A4C" />
      <path d="M60 8 40 40h40z" fill="#2E9B63" />
      <circle cx="44" cy="84" r="5" fill="#C8102E" /><circle cx="74" cy="64" r="5" fill="#D9B44A" /><circle cx="64" cy="104" r="5" fill="#C8102E" />
      <path d="M60 0l4 9h10l-8 6 3 10-9-6-9 6 3-10-8-6h10z" fill="#FFD84A" />
    </svg>
  );
}

function Gift({ body, ribbon, className = "" }) {
  return (
    <svg className={`gift ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="38" width="76" height="52" rx="6" fill={body} />
      <rect x="8" y="28" width="84" height="20" rx="6" fill={body} filter="brightness(1.12)" />
      <rect x="44" y="28" width="12" height="62" fill={ribbon} />
      <path d="M50 28C34 6 14 16 24 28zM50 28C66 6 86 16 76 28z" fill={ribbon} />
      <circle cx="50" cy="27" r="6" fill={ribbon} />
    </svg>
  );
}

// Dải quà tặng Giáng sinh giữa trang chủ
export function XmasBand() {
  if (!isXmas()) return null;
  return (
    <section className="xmas-band" id="khuyen-mai" aria-label="Quà tặng Giáng sinh">
      <Gift className="g1" body="#C8102E" ribbon="#FFD84A" />
      <Gift className="g2" body="#1E7A4C" ribbon="#FFFFFF" />
      <div className="band-text">
        <span className="band-eyebrow">Quà tặng Giáng Sinh</span>
        <h2>Gửi ấm áp đến người thân bằng hộp cơm H-Meal</h2>
        <p>Giảm 200K cho đơn từ 499K ngày 24–25/12 · Freeship toàn quốc · Hỗ trợ khắc logo cho quà doanh nghiệp</p>
        <a className="btn light" href="#products">Chọn quà ngay</a>
      </div>
      <Gift className="g3" body="#D9B44A" ribbon="#C8102E" />
      <Gift className="g4" body="#2D68BD" ribbon="#FFD84A" />
    </section>
  );
}

// Đường kẻ trang trí giữa các mục
export function XmasDivider() {
  if (!isXmas()) return null;
  return (
    <div className="xmas-divider" aria-hidden="true">
      <span /><i>❄</i><i className="g">✦</i><i className="r">🎄</i><i className="g">✦</i><i>❄</i><span />
    </div>
  );
}

// ===== Cảnh Giáng sinh: cây thông + người đội mũ Noel cầm hộp cơm (SVG minh họa) =====
function Tree({ x, y, s = 1, lights = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-9" y="-6" width="18" height="30" fill="#6B4226" />
      <path d="M0-150-54-84H-30L-70-34H-36L-84 20H84L36-34H70L30-84H54z" fill="#1E7A4C" />
      <path d="M0-150-30-110H30zM-30-84-54-64H54L30-84zM-36-34-62-12H62L36-34z" fill="#2E9B63" opacity=".55" />
      <path d="M-22-100q22 8 44 0M-44-46q44 14 88 0M-66 6q66 18 132 0" fill="none" stroke="#fff" strokeWidth="3" opacity=".9" />
      {lights && <g>
        <circle cx="-18" cy="-70" r="4" fill="#FF4D4D" /><circle cx="20" cy="-56" r="4" fill="#FFD84A" />
        <circle cx="-34" cy="-20" r="4.5" fill="#5AA9FF" /><circle cx="30" cy="-8" r="4.5" fill="#FF4D4D" />
        <circle cx="-8" cy="4" r="4.5" fill="#FFD84A" /><circle cx="52" cy="12" r="4" fill="#4CD27F" /><circle cx="-60" cy="10" r="4" fill="#FFD84A" />
      </g>}
      <path d="M0-170l5 12h13l-10 8 4 13-12-8-12 8 4-13-10-8h13z" fill="#FFD84A" />
    </g>
  );
}

function Figure({ x, y, s = 1, coat, pants = "#22324F", skin = "#F2C7A5", hair = "#2B2118", long = false, box = "#2F9DA6", flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="2" rx="30" ry="6" fill="#0B1D3A" opacity=".25" />
      <rect x="-14" y="-62" width="11" height="62" rx="4" fill={pants} />
      <rect x="3" y="-62" width="11" height="62" rx="4" fill={pants} />
      <rect x="-17" y="-8" width="15" height="9" rx="4" fill="#3A2A1A" /><rect x="2" y="-8" width="15" height="9" rx="4" fill="#3A2A1A" />
      <path d="M-24-62 -18-128H18L24-62z" fill={coat} />
      <rect x="-26" y="-76" width="52" height="8" fill="#fff" opacity=".85" />
      <path d="M-18-122-30-84" stroke={coat} strokeWidth="11" strokeLinecap="round" />
      <path d="M18-122 30-92 20-84" stroke={coat} strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="-30" cy="-82" r="6" fill={skin} /><circle cx="20" cy="-83" r="6" fill={skin} />
      <g transform="translate(6 -112)">
        <rect x="0" y="0" width="30" height="20" rx="4" fill={box} />
        <rect x="9" y="-6" width="12" height="7" rx="3" fill="none" stroke="#D9B44A" strokeWidth="2.5" />
        <rect x="0" y="8" width="30" height="3" fill="#fff" opacity=".5" />
      </g>
      <rect x="-5" y="-136" width="10" height="12" fill={skin} />
      <circle cx="0" cy="-150" r="19" fill={skin} />
      {long ? <path d="M-21-150C-24-176 24-176 21-150L24-120H15L17-148C9-156-9-156-17-148L-15-120H-24z" fill={hair} /> : <path d="M-19-152C-18-172 18-172 19-152 10-160-10-160-19-152z" fill={hair} />}
      <path d="M-20-160C-12-196 14-196 22-166 24-160 20-158 18-160z" fill="#C8102E" />
      <rect x="-22" y="-166" width="44" height="10" rx="5" fill="#fff" />
      <circle cx="24" cy="-182" r="7" fill="#fff" />
      <circle cx="-7" cy="-148" r="2" fill="#2B2118" /><circle cx="7" cy="-148" r="2" fill="#2B2118" />
      <path d="M-6-141q6 5 12 0" fill="none" stroke="#9A4A2E" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export function XmasScene() {
  if (!isXmas()) return null;
  return (
    <section className="xmas-scene" aria-label="Minh họa gia đình đón Giáng Sinh cùng H-Meal">
      <svg viewBox="0 0 1000 330" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Cây thông và mọi người đội mũ ông già Noel cầm hộp cơm H-Meal">
        <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1D3A" /><stop offset="1" stopColor="#2A5C9A" /></linearGradient></defs>
        <rect width="1000" height="330" fill="url(#sky)" />
        <circle cx="880" cy="62" r="30" fill="#FFF3C4" /><circle cx="892" cy="56" r="26" fill="#0B1D3A" opacity=".0" />
        {[[80,40],[170,90],[260,30],[340,70],[470,36],[560,84],[650,28],[730,70],[800,30],[950,110],[40,120],[610,130]].map(([a,b],i) => <circle key={i} cx={a} cy={b} r={i%3?1.6:2.4} fill="#fff" opacity=".85" />)}
        <path d="M0 250C140 214 260 236 400 222S700 206 1000 236V330H0z" fill="#DCE8F7" />
        <Tree x={70} y={235} s={0.8} /><Tree x={150} y={246} s={0.55} lights={false} />
        <Tree x={925} y={238} s={0.85} /><Tree x={850} y={246} s={0.55} lights={false} />
        <Tree x={500} y={252} s={1.1} />
        <path d="M0 280C200 262 380 292 560 276S860 262 1000 278V330H0z" fill="#fff" />
        <Figure x={330} y={300} s={0.95} coat="#C8102E" hair="#2B2118" box="#2F9DA6" />
        <Figure x={400} y={308} s={0.62} coat="#2F7D6B" hair="#3A2417" box="#FD5826" />
        <Figure x={620} y={300} s={0.95} coat="#1F4678" skin="#E9B48C" hair="#1C1C1C" long box="#D9B44A" flip />
        <Figure x={700} y={304} s={0.78} coat="#6B4EA0" skin="#F6D3B5" hair="#3A2417" long box="#2F9DA6" flip />
        <g>{[[250,296,"#C8102E","#FFD84A"],[262,300,"#1E7A4C","#fff"],[760,296,"#D9B44A","#C8102E"],[774,300,"#2D68BD","#FFD84A"]].map(([gx,gy,c,r],i) => (
          <g key={i}><rect x={gx} y={gy-22} width="26" height="22" fill={c} /><rect x={gx+10} y={gy-22} width="6" height="22" fill={r} /><rect x={gx} y={gy-13} width="26" height="5" fill={r} /></g>
        ))}</g>
      </svg>
      <div className="scene-text">
        <span>Giáng Sinh ấm áp</span>
        <h2>Bữa cơm nóng hổi cho cả gia đình</h2>
      </div>
    </section>
  );
}
