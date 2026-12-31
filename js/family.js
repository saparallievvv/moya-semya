/* Рисунки семьи. Каждый человек нарисован от точки (0,0) у ног, вверх. */
const FAMILY = (() => {
  const SKIN = "#f3c9a5", SKIN2 = "#e6b08a", INK = "#2b1d1a";

  const face = (y, r, o = {}) => `
    <ellipse cx="${-r * 0.98}" cy="${y + 4}" rx="6" ry="8" fill="${SKIN2}"/>
    <ellipse cx="${r * 0.98}" cy="${y + 4}" rx="6" ry="8" fill="${SKIN2}"/>
    <ellipse cx="0" cy="${y}" rx="${r}" ry="${r * 1.06}" fill="${SKIN}"/>
    <circle cx="${-r * 0.56}" cy="${y + r * 0.38}" r="${r * 0.2}" fill="#ef8f77" opacity=".55"/>
    <circle cx="${r * 0.56}" cy="${y + r * 0.38}" r="${r * 0.2}" fill="#ef8f77" opacity=".55"/>
    ${o.happy
      ? `<path d="M${-r * 0.5} ${y + 5} q${r * 0.15} -8 ${r * 0.3} 0 M${r * 0.2} ${y + 5} q${r * 0.15} -8 ${r * 0.3} 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="${-r * 0.35}" cy="${y + 3}" r="3.6" fill="${INK}"/><circle cx="${r * 0.35}" cy="${y + 3}" r="3.6" fill="${INK}"/>`}
    <path d="M${-r * 0.5} ${y - r * 0.24} q${r * 0.15} -5 ${r * 0.3} -1 M${r * 0.2} ${y - r * 0.25} q${r * 0.15} -4 ${r * 0.3} 1" fill="none" stroke="${o.brow || INK}" stroke-width="${o.browW || 2.6}" stroke-linecap="round"/>
    <path d="M-2 ${y + r * 0.24} q3 3 5 0" fill="none" stroke="#cf8f6b" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M${-r * 0.3} ${y + r * 0.48} q${r * 0.3} ${r * 0.36} ${r * 0.6} 0" fill="${o.open ? "#a33a35" : "none"}" stroke="#a33a35" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;

  const arm = (d, color, hx, hy, w = 26) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${hx}" cy="${hy}" r="${w * 0.42}" fill="${SKIN}"/>`;

  const legs = (x, top, w, color, shoe) => `
    <path d="M${-x} ${top} V-10 M${x} ${top} V-10" stroke="${color}" stroke-width="${w}" fill="none"/>
    <path d="M${-x - w / 2 - 6} 0 q0 -15 15 -15 h${w - 6} v15z M${x + w / 2 + 6} 0 q0 -15 -15 -15 h${-(w - 6)} v15z" fill="${shoe}"/>`;

  const zig = (x, y, n, s, color) =>
    `<path d="M${x} ${y} ${Array.from({ length: n }, (_, i) => `l${s} ${i % 2 ? 9 : -9}`).join(" ")}" fill="none" stroke="${color}" stroke-width="4" stroke-linejoin="round"/>`;

  const people = {
    papa: () => `
      ${legs(23, -140, 38, "#2c3654", "#1d1a26")}
      <path d="M-58 -262 Q-60 -298 -24 -304 H24 Q60 -298 58 -262 L51 -122 Q0 -110 -51 -122Z" fill="#2c6a55"/>
      <path d="M58 -262 Q60 -298 24 -304 Q42 -230 30 -116 Q42 -118 51 -122Z" fill="#235644"/>
      ${zig(-50, -222, 10, 10, "#f5e6c4")}${zig(-50, -204, 10, 10, "#e2574c")}
      ${arm("M-50 -274 Q-78 -214 -66 -152", "#2c6a55", -65, -138, 28)}
      ${arm("M50 -274 Q80 -214 66 -152", "#235644", 65, -138, 28)}
      <rect x="-14" y="-322" width="28" height="26" rx="8" fill="${SKIN2}"/>
      <path d="M-24 -306 Q0 -288 24 -306 L22 -296 Q0 -278 -22 -296Z" fill="#f5e6c4"/>
      ${face(-350, 37, { browW: 4 })}
      <path d="M-39 -350 Q-46 -398 -4 -400 Q44 -400 39 -350 Q34 -372 22 -376 Q-6 -368 -26 -378 Q-36 -370 -39 -350Z" fill="#251b1f"/>`,

    mama: () => `
      <path d="M-42 -318 Q-50 -372 0 -374 Q50 -372 42 -318 Q48 -270 40 -236 H-40 Q-48 -270 -42 -318Z" fill="#3a2320"/>
      ${legs(16, -80, 22, "#5b2436", "#33141f")}
      <path d="M-40 -258 Q-38 -278 -14 -280 H14 Q38 -278 40 -258 L34 -196 Q58 -130 66 -66 Q0 -48 -66 -66 Q-58 -130 -34 -196Z" fill="#c23a4b"/>
      <path d="M40 -258 Q38 -278 14 -280 Q26 -230 20 -192 Q40 -120 40 -59 Q54 -62 66 -66 Q58 -130 34 -196Z" fill="#a42d3f"/>
      <path d="M-34 -198 Q0 -188 34 -198 L35 -188 Q0 -178 -36 -188Z" fill="#ffd27a"/>
      <g fill="#ffe9c9"><circle cx="-34" cy="-100" r="4"/><circle cx="-12" cy="-124" r="4"/><circle cx="8" cy="-92" r="4"/><circle cx="32" cy="-118" r="4"/><circle cx="-18" cy="-78" r="4"/><circle cx="34" cy="-80" r="4"/></g>
      ${arm("M-34 -256 Q-62 -206 -48 -158", "#c23a4b", -46, -146, 22)}
      ${arm("M34 -256 Q62 -206 48 -158", "#a42d3f", 46, -146, 22)}
      <rect x="-11" y="-298" width="22" height="26" rx="8" fill="${SKIN2}"/>
      ${face(-324, 35)}
      <path d="M-37 -318 Q-42 -366 0 -366 Q42 -366 37 -318 Q30 -346 6 -352 Q-24 -346 -37 -318Z" fill="#3a2320"/>
      <circle cx="-35" cy="-306" r="3.4" fill="#ffd27a"/><circle cx="35" cy="-306" r="3.4" fill="#ffd27a"/>`,

    grandma: () => `
      <circle cx="0" cy="-350" r="21" fill="#cfd0d8"/>
      ${legs(16, -40, 22, "#574a63", "#3a2b3f")}
      <path d="M-46 -226 Q-42 -248 -14 -250 H14 Q42 -248 46 -226 L60 -40 Q0 -24 -60 -40Z" fill="#5d5a8c"/>
      <path d="M46 -226 Q42 -248 14 -250 Q30 -140 30 -32 Q46 -35 60 -40Z" fill="#4c4976"/>
      <path d="M-60 -62 Q0 -46 60 -62" fill="none" stroke="#f0b44a" stroke-width="5"/>
      ${arm("M-42 -216 Q-64 -164 -22 -152", "#5d5a8c", -14, -152, 24)}
      ${arm("M42 -216 Q64 -164 24 -152", "#4c4976", 16, -152, 24)}
      <path d="M-56 -196 Q-54 -254 0 -256 Q54 -254 56 -196 Q30 -180 0 -168 Q-30 -180 -56 -196Z" fill="#e8a13a"/>
      <path d="M-56 -196 Q-30 -180 0 -168 Q30 -180 56 -196" fill="none" stroke="#fff1d0" stroke-width="5" stroke-dasharray="3 6"/>
      <path d="M-15 -174 h30 l-4 25 q-11 5 -22 0z" fill="#fff"/><path d="M-14 -166 h28" stroke="#c23a4b" stroke-width="4"/>
      <path d="M-5 -182 q-5 -7 0 -13 q5 -6 0 -12 M6 -182 q-5 -7 0 -13" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
      <rect x="-11" y="-268" width="22" height="22" rx="8" fill="${SKIN2}"/>
      ${face(-296, 35, { happy: true, brow: "#a9aab5" })}
      <path d="M-37 -290 Q-42 -338 0 -338 Q42 -338 37 -290 Q30 -318 0 -322 Q-30 -318 -37 -290Z" fill="#e2e3e9"/>
      <g fill="none" stroke="#7a3f34" stroke-width="2.6"><circle cx="-13" cy="-292" r="10.5"/><circle cx="13" cy="-292" r="10.5"/><path d="M-2.5 -293 h5"/></g>`,

    adiya: () => `
      ${legs(14, -90, 20, "#fbe3d2", "#8c3b52")}
      <path d="M-34 -194 Q-32 -210 -12 -212 H12 Q32 -210 34 -194 L30 -140 L50 -74 Q0 -60 -50 -74 L-30 -140Z" fill="#ee7f68"/>
      <path d="M34 -194 Q32 -210 12 -212 Q22 -170 18 -138 Q30 -100 30 -68 Q42 -71 50 -74 L30 -140Z" fill="#d9664f"/>
      <path d="M-47 -84 Q0 -70 47 -84" fill="none" stroke="#fff1e2" stroke-width="6"/>
      <path d="M0 -164 c-9 -12 -23 0 0 15 c23 -15 9 -27 0 -15z" fill="#fff1e2"/>
      ${arm("M-29 -194 Q-52 -160 -46 -122", "#ee7f68", -45, -110, 19)}
      ${arm("M29 -194 Q56 -178 62 -214", "#d9664f", 63, -225, 19)}
      <path d="M64 -232 L70 -262" stroke="#8d8f9c" stroke-width="3" stroke-linecap="round"/>
      <g stroke="#ffd27a" stroke-width="3" stroke-linecap="round"><path d="M71 -272 v-14 M71 -272 l11 -9 M71 -272 l-11 -9 M71 -272 l14 3 M71 -272 l-14 3 M71 -272 l7 11"/></g>
      <rect x="-9" y="-226" width="18" height="20" rx="7" fill="${SKIN2}"/>
      <path d="M-35 -248 Q-54 -224 -45 -178 M35 -248 Q50 -230 42 -186" stroke="#2e1d1f" stroke-width="13" fill="none" stroke-linecap="round" stroke-dasharray="12 9"/>
      <path d="M-45 -176 l-10 -8 v17z l10 -8 v17z M42 -184 l-10 -8 v17z l10 -8 v17z" fill="#ffd27a"/>
      ${face(-252, 34, { open: true })}
      <path d="M-36 -246 Q-42 -294 0 -294 Q42 -294 36 -246 Q32 -272 2 -280 Q-32 -272 -36 -246Z" fill="#2e1d1f"/>`,

    zangar: () => `
      ${legs(16, -96, 27, "#3b3f58", "#c9503f")}
      <path d="M-39 -174 Q-38 -196 -14 -198 H14 Q38 -196 39 -174 L36 -84 Q0 -74 -36 -84Z" fill="#3f86b5"/>
      <path d="M39 -174 Q38 -196 14 -198 Q28 -140 20 -79 Q30 -81 36 -84Z" fill="#3270a0"/>
      <path d="M0 -160 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2z" fill="#ffd27a"/>
      ${arm("M-34 -178 Q-58 -142 -46 -106", "#3f86b5", -44, -96, 21)}
      ${arm("M34 -178 Q58 -142 46 -106", "#3270a0", 46, -98, 21)}
      <circle cx="50" cy="-92" r="13" fill="#f28c28"/><path d="M50 -105 q8 -10 15 -4 q-6 8 -15 4z" fill="#3e8a5a"/>
      <rect x="-9" y="-212" width="18" height="20" rx="7" fill="${SKIN2}"/>
      ${face(-238, 34, { browW: 3.4 })}
      <path d="M-36 -236 Q-46 -280 -10 -282 Q-4 -294 10 -286 Q44 -282 36 -236 Q32 -258 24 -262 L10 -254 L4 -264 L-10 -254 L-16 -264 Q-32 -256 -36 -236Z" fill="#241a1c"/>`,

    sagi: () => `
      ${legs(13, -62, 23, "#4d6c4a", "#7a4a2c")}
      <path d="M-34 -124 Q-33 -142 -12 -144 H12 Q33 -142 34 -124 L33 -52 Q0 -42 -33 -52Z" fill="#f09a35"/>
      <path d="M34 -124 Q33 -142 12 -144 Q24 -100 18 -47 Q26 -49 33 -52Z" fill="#dc8322"/>
      <path d="M-33 -84 Q0 -74 33 -84 M-33 -70 Q0 -60 33 -70" stroke="#fff1d9" stroke-width="5" fill="none"/>
      ${arm("M-29 -126 Q-56 -134 -58 -168", "#f09a35", -58, -179, 18)}
      ${arm("M29 -126 Q50 -100 42 -74", "#dc8322", 41, -64, 18)}
      ${face(-180, 33, { happy: true, open: true })}
      <path d="M-36 -188 Q-38 -232 0 -232 Q38 -232 36 -188Z" fill="#c23a4b"/>
      <path d="M-38 -198 Q0 -212 38 -198 V-184 Q0 -198 -38 -184Z" fill="#fff1e2"/>
      <circle cx="0" cy="-236" r="12" fill="#fff1e2"/>`,
  };

  const NAMES = { papa: "папа", mama: "мама", grandma: "бабушка", adiya: "сестра", zangar: "братишка постарше", sagi: "братишка помладше" };

  /* Группа людей: [[кто, x], ...] */
  const group = (list, w, h = 424) => `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Рисунок: ${list.map(([k]) => NAMES[k]).join(", ")}">
      ${list.map(([k, x]) => `<g transform="translate(${x} ${h - 10})"><ellipse cx="6" cy="0" rx="62" ry="8" fill="#0c1430" opacity=".22"/>${people[k]()}</g>`).join("")}
    </svg>`;

  const one = (k, h) => people[k] ? `
    <svg viewBox="-90 ${-h} 180 ${h + 10}" role="img" aria-label="Рисунок: ${NAMES[k]}">
      <ellipse cx="4" cy="0" rx="58" ry="8" fill="#0c1430" opacity=".2"/>${people[k]()}
    </svg>` : "";

  /* Голова и плечи для окон дома */
  const bust = (k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${people[k]()}</g>`;

  return { group, one, bust };
})();
