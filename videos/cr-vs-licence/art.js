// Illustrated scenes for the "CR is not your licence" short.
// All times are DESIGN times (the caption timeline in index.html); index.html maps real voice-over time onto them.
(function () {
  const C = { purple: "#642BA0", lp: "#6B34AB", deep: "#24103F", orange: "#F67A24", paper: "#F7F4EC",
              line: "#D8CFE6", red: "#E04B4B", white: "#FFFFFF", ink: "#1E0C34", grey: "#B9AFC9" };
  const FONT = `font-family="Brand, Inter, sans-serif"`;

  // ---------- reusable drawings (return SVG markup) ----------
  const cert = (id, x, y, w, h, rows) => {
    const rowH = (h - 70) / rows.length;
    let r = "";
    rows.forEach((label, i) => {
      const ry = y + 62 + i * rowH + rowH / 2;
      r += `<g id="${id}-row${i}">
        <text x="${x + 22}" y="${ry + 9}" ${FONT} font-size="${Math.min(26, rowH * .5)}" font-weight="600" fill="${C.ink}">${label}</text>
        <g id="${id}-mark${i}" style="transform-box:fill-box;transform-origin:center">
          <circle cx="${x + w - 40}" cy="${ry}" r="${Math.min(18, rowH * .36)}" fill="${C.orange}"/>
          <path d="M${x + w - 49} ${ry} l7 7 l12 -14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        </g></g>`;
    });
    return `<g id="${id}">
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${C.paper}"/>
      <rect x="${x}" y="${y}" width="${w}" height="50" rx="16" fill="${C.purple}"/>
      <rect x="${x}" y="${y + 34}" width="${w}" height="16" fill="${C.purple}"/>
      <text x="${x + w / 2}" y="${y + 34}" ${FONT} font-size="22" font-weight="800" fill="#fff" text-anchor="middle" letter-spacing="1">COMMERCIAL REGISTRATION</text>
      ${r}</g>`;
  };

  const shop = (id, cx, base) => `<g id="${id}">
      <rect x="${cx - 160}" y="${base - 210}" width="320" height="210" fill="${C.lp}"/>
      <rect x="${cx - 175}" y="${base - 250}" width="350" height="50" rx="8" fill="${C.purple}"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${cx - 175 + i * 50} ${base - 200} h50 v22 a25 25 0 0 1 -50 0z" fill="${i % 2 ? C.white : C.orange}"/>`).join("")}
      <rect x="${cx - 130}" y="${base - 150}" width="120" height="110" rx="6" fill="#CDB8F0"/>
      <rect x="${cx + 20}" y="${base - 160}" width="100" height="160" rx="6" fill="${C.deep}"/>
      <circle cx="${cx + 104}" cy="${base - 80}" r="6" fill="${C.orange}"/>
    </g>`;

  const doc = (id, x, y, w, h, title) => `<g id="${id}">
      <path d="M${x} ${y + 12} q0 -12 12 -12 h${w - 62} l50 50 v${h - 62} q0 12 -12 12 h-${w - 24} q-12 0 -12 -12z" fill="${C.paper}"/>
      <path d="M${x + w - 50} ${y} v38 q0 12 12 12 h38z" fill="#DDD3C0"/>
      <text x="${x + 24}" y="${y + 44}" ${FONT} font-size="24" font-weight="800" fill="${C.purple}">${title}</text>
      ${[0, 1, 2, 3].map(i => `<rect x="${x + 24}" y="${y + 74 + i * 30}" width="${w - 48 - (i % 2) * 60}" height="10" rx="5" fill="${C.line}"/>`).join("")}
      <line x1="${x + 24}" y1="${y + h - 40}" x2="${x + w - 110}" y2="${y + h - 40}" stroke="${C.grey}" stroke-width="3"/>
    </g>`;

  const permitCard = (id, x, y) => `<g id="${id}" style="transform-box:fill-box;transform-origin:center">
      <rect x="${x}" y="${y}" width="250" height="150" rx="16" fill="${C.white}" stroke="${C.orange}" stroke-width="6"/>
      <text x="${x + 125}" y="${y + 48}" ${FONT} font-size="24" font-weight="800" fill="${C.purple}" text-anchor="middle">COMMERCIAL</text>
      <text x="${x + 125}" y="${y + 80}" ${FONT} font-size="24" font-weight="800" fill="${C.purple}" text-anchor="middle">PERMIT</text>
      <path d="M${x + 125} ${y + 136} c-22 -24 -22 -30 -22 -36 a22 22 0 0 1 44 0 c0 6 0 12 -22 36z" fill="${C.orange}"/>
      <circle cx="${x + 125}" cy="${y + 100}" r="8" fill="#fff"/>
    </g>`;

  const pin = (id, cx, tipY, s = 1) => `<g id="${id}" style="transform-box:fill-box;transform-origin:bottom">
      <path d="M${cx} ${tipY} c${-36 * s} ${-44 * s} ${-36 * s} ${-56 * s} ${-36 * s} ${-66 * s} a${36 * s} ${36 * s} 0 0 1 ${72 * s} 0 c0 ${10 * s} 0 ${22 * s} ${-36 * s} ${66 * s}z" fill="${C.orange}"/>
      <circle cx="${cx}" cy="${tipY - 66 * s}" r="${14 * s}" fill="#fff"/>
    </g>`;

  const coin = (id, cx, cy) => `<g id="${id}" style="transform-box:fill-box;transform-origin:center">
      <ellipse cx="${cx}" cy="${cy + 6}" rx="44" ry="44" fill="#C85E14"/>
      <circle cx="${cx}" cy="${cy}" r="44" fill="${C.orange}"/>
      <circle cx="${cx}" cy="${cy}" r="33" fill="none" stroke="#FFD2B0" stroke-width="4"/>
      <text x="${cx}" y="${cy + 9}" ${FONT} font-size="24" font-weight="800" fill="#fff" text-anchor="middle">QAR</text>
    </g>`;

  const badge = (id, cx, cy, inner) => `<g id="${id}" style="transform-box:fill-box;transform-origin:center">
      <circle cx="${cx}" cy="${cy}" r="92" fill="${C.paper}" stroke="${C.lp}" stroke-width="8"/>${inner}</g>`;

  const idCard = (x, y) => `<rect x="${x}" y="${y}" width="230" height="140" rx="14" fill="${C.paper}"/>
      <rect x="${x}" y="${y}" width="230" height="36" rx="14" fill="${C.purple}"/><rect x="${x}" y="${y + 22}" width="230" height="14" fill="${C.purple}"/>
      <circle cx="${x + 50}" cy="${y + 82}" r="24" fill="${C.grey}"/><rect x="${x + 90}" y="${y + 66}" width="110" height="10" rx="5" fill="${C.line}"/>
      <rect x="${x + 90}" y="${y + 90}" width="80" height="10" rx="5" fill="${C.line}"/>
      <text x="${x + 115}" y="${y + 26}" ${FONT} font-size="18" font-weight="800" fill="#fff" text-anchor="middle">ESTABLISHMENT CARD</text>`;

  const tick = (cx, cy, r = 20) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.orange}"/>
      <path d="M${cx - r * .45} ${cy} l${r * .35} ${r * .35} l${r * .6} ${r * -.7}" stroke="#fff" stroke-width="${r * .26}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  // ---------- scenes ----------
  const SCENES = {
    hook: `${cert("s0cert", 150, 40, 300, 260, ["Company name", "Activities"])}
      ${shop("s0shop", 690, 300)}
      <g id="s0sign" style="transform-box:fill-box;transform-origin:top">
        <line x1="696" y1="120" x2="680" y2="150" stroke="${C.paper}" stroke-width="3"/><line x1="696" y1="120" x2="712" y2="150" stroke="${C.paper}" stroke-width="3"/>
        <rect x="640" y="148" width="112" height="46" rx="8" fill="${C.red}"/>
        <text x="696" y="180" ${FONT} font-size="24" font-weight="800" fill="#fff" text-anchor="middle">CLOSED</text></g>`,
    cert: `${cert("s1cert", 290, 6, 380, 300, ["Company name", "Owners", "Activities", "Location"])}
      <g id="s1q" style="transform-box:fill-box;transform-origin:center"><circle cx="630" cy="${6 + 62 + 3.5 * 57.5}" r="20" fill="${C.red}"/>
      <text x="630" y="${6 + 62 + 3.5 * 57.5 + 10}" ${FONT} font-size="30" font-weight="800" fill="#fff" text-anchor="middle">?</text></g>`,
    shop: `${shop("s2shop", 400, 305)}
      ${pin("s2pin", 400, 52, 1)}
      <path id="s2link" d="M440 120 C 520 110, 560 140, 610 150" stroke="${C.orange}" stroke-width="5" stroke-dasharray="12 10" fill="none"/>
      ${permitCard("s2card", 620, 80)}
      <g id="s2shutter"><rect id="s2shutRect" x="240" y="95" width="320" height="0" fill="#8A7AA3"/></g>
      <g id="s2lock" style="transform-box:fill-box;transform-origin:center">
        <rect x="372" y="196" width="56" height="46" rx="8" fill="${C.orange}"/>
        <path d="M384 198 v-14 a16 16 0 0 1 32 0 v14" stroke="${C.orange}" stroke-width="8" fill="none"/></g>`,
    money: `${coin("s3c0", 300, 200)}${coin("s3c1", 480, 170)}${coin("s3c2", 660, 200)}
      <text id="s3minus" x="480" y="70" ${FONT} font-size="64" font-weight="800" fill="${C.red}" text-anchor="middle">− QAR</text>`,
    lease: `${doc("s4doc", 330, 8, 300, 296, "LEASE AGREEMENT")}
      <path id="s4sig" d="M362 262 c18 -30 30 -30 30 -6 s14 18 26 -10 s18 -12 22 4 s16 6 34 -12" stroke="${C.purple}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g id="s4stamp" style="transform-box:fill-box;transform-origin:center">
        <rect x="300" y="110" width="360" height="96" rx="12" fill="rgba(224,75,75,.12)" stroke="${C.red}" stroke-width="8"/>
        <text x="480" y="152" ${FONT} font-size="30" font-weight="800" fill="${C.red}" text-anchor="middle">DOESN'T SUIT</text>
        <text x="480" y="190" ${FONT} font-size="30" font-weight="800" fill="${C.red}" text-anchor="middle">YOUR ACTIVITY</text></g>`,
    approvals: `${badge("s5b0", 230, 160, `<rect x="185" y="135" width="90" height="70" fill="${C.purple}"/><path d="M175 138 l55 -40 l55 40z" fill="${C.purple}"/>
        ${[0, 1, 2].map(i => `<rect x="${196 + i * 26}" y="150" width="14" height="40" fill="${C.paper}"/>`).join("")}`)}
      ${badge("s5b1", 730, 160, `<path d="M730 92 l58 22 v40 c0 42 -30 62 -58 74 c-28 -12 -58 -32 -58 -74 v-40z" fill="${C.red}"/>
        <path d="M730 196 c-18 0 -26 -14 -20 -30 c4 10 10 10 12 4 c-4 -14 4 -26 14 -32 c-2 12 18 20 18 38 c0 12 -10 20 -24 20z" fill="#FFD2B0"/>`)}
      <g id="s5glass" style="transform-box:fill-box;transform-origin:center">
        <path d="M440 70 h80 v14 c0 34 -30 44 -30 76 c0 32 30 42 30 76 v14 h-80 v-14 c0 -34 30 -44 30 -76 c0 -32 -30 -42 -30 -76z" fill="${C.paper}" stroke="${C.lp}" stroke-width="6"/>
        <path id="s5sandTop" d="M452 92 h56 c-4 24 -20 36 -28 52 c-8 -16 -24 -28 -28 -52z" fill="${C.orange}"/>
        <path id="s5sandBot" d="M452 236 h56 c0 -18 -14 -30 -28 -40 c-14 10 -28 22 -28 40z" fill="${C.orange}"/></g>`,
    checklist: `<rect x="280" y="22" width="300" height="286" rx="18" fill="${C.paper}"/>
      <rect x="380" y="6" width="100" height="36" rx="10" fill="${C.purple}"/>
      ${["Activity fits", "Location fits", "Approvals known"].map((l, i) => `<g id="s6r${i}">
        <rect x="306" y="${70 + i * 76}" width="44" height="44" rx="10" fill="#fff" stroke="${C.line}" stroke-width="4"/>
        <g id="s6t${i}" style="transform-box:fill-box;transform-origin:center">${tick(328, 92 + i * 76, 22)}</g>
        <text x="366" y="${102 + i * 76}" ${FONT} font-size="27" font-weight="800" fill="${C.ink}">${l}</text></g>`).join("")}
      <g id="s6lease">${doc("s6doc", 640, 60, 190, 230, "LEASE")}
        <text x="735" y="320" ${FONT} font-size="26" font-weight="800" fill="${C.orange}" text-anchor="middle">THEN sign</text></g>`,
    step0: `${cert("st0c", 330, 20, 300, 270, ["Company name", "Owners", "Activities"])}`,
    step1: `${shop("st1shop", 430, 300)}
      <g><circle cx="610" cy="140" r="70" fill="rgba(255,255,255,.25)" stroke="${C.orange}" stroke-width="14"/>
      <line x1="660" y1="192" x2="720" y2="256" stroke="${C.orange}" stroke-width="22" stroke-linecap="round"/></g>`,
    step2: `${doc("st2doc", 340, 10, 280, 290, "LEASE AGREEMENT")}
      <path d="M372 262 c18 -30 30 -30 30 -6 s14 18 26 -10 s18 -12 22 4 s16 6 34 -12" stroke="${C.purple}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g transform="rotate(35 600 220)"><rect x="585" y="120" width="30" height="150" rx="8" fill="${C.orange}"/><path d="M585 270 h30 l-15 30z" fill="${C.ink}"/></g>`,
    step3: `${permitCard("st3card", 355, 70)}`,
    step4: `<g transform="rotate(-8 380 170)">${idCard(260, 90)}</g>
      <rect x="560" y="60" width="160" height="220" rx="14" fill="${C.purple}"/>
      <circle cx="640" cy="150" r="42" fill="none" stroke="${C.orange}" stroke-width="6"/>
      <text x="640" y="250" ${FONT} font-size="22" font-weight="800" fill="#fff" text-anchor="middle">VISA</text>`,
  };

  // build DOM
  const host = document.createElement("div");
  host.id = "art";
  host.style.cssText = "position:absolute;left:60px;top:640px;width:960px;height:320px;transform:scale(1.3);transform-origin:top center;";
  Object.entries(SCENES).forEach(([k, svg]) => {
    const d = document.createElement("div");
    d.id = "scene-" + k;
    d.style.cssText = "position:absolute;inset:0;opacity:0;";
    d.innerHTML = `<svg viewBox="0 0 960 320" width="960" height="320" style="overflow:visible">${svg}</svg>`;
    host.appendChild(d);
  });
  document.body.insertBefore(host, document.getElementById("trackA"));

  // ---------- animation ----------
  const $ = id => document.getElementById(id);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const prog = (t, a, b) => clamp((t - a) / (b - a));
  const outBack = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
  const outCubic = p => 1 - Math.pow(1 - p, 3);
  const pop = (el, t, a, d = .35, from = 0) => { if (!el) return; const p = prog(t, a, a + d);
    el.style.opacity = t < a ? 0 : Math.min(1, p * 2); el.style.transform = `scale(${from + (1 - from) * outBack(p)})`; };

  const WINDOWS = { hook: [0.15, 5.1], cert: [5.2, 12.8], shop: [12.8, 23.5], money: [23.5, 26.0], lease: [26.0, 31.8],
    approvals: [31.8, 35.3], checklist: [35.3, 39.5],
    step0: [40.0, 42.4], step1: [42.4, 44.0], step2: [44.0, 45.4], step3: [45.4, 47.0], step4: [47.0, 49.5] };

  function sceneVis(k, t) {
    const [a, b] = WINDOWS[k], el = $("scene-" + k);
    const pin = outCubic(prog(t, a, a + .4)), pout = prog(t, b - .25, b);
    const v = t >= a && t < b;
    el.style.opacity = v ? Math.min(pin, 1 - pout) : 0;
    el.style.transform = `translateY(${(1 - pin) * 50}px) scale(${1 - pout * .06})`;
    return v;
  }

  window.renderArt = function (t) {
    for (const k of Object.keys(WINDOWS)) sceneVis(k, t);

    // hook: cert slides from left, shop from right, sign swings
    $("s0cert").style.transform = `translateX(${(1 - outCubic(prog(t, .2, .8))) * -300}px) rotate(-5deg)`;
    $("s0cert").style.transformBox = "fill-box"; $("s0cert").style.transformOrigin = "center";
    $("s0shop").style.transform = `translateX(${(1 - outCubic(prog(t, .5, 1.1))) * 400}px)`;
    $("s0sign").style.opacity = prog(t, 1.6, 1.8);
    $("s0sign").style.transform = `rotate(${Math.sin((t - 1.6) * 5) * 14 * Math.exp(-(Math.max(0, t - 1.6)) * .8)}deg)`;
    [0, 1].forEach(i => pop($(`s0cert-mark${i}`), t, .9 + i * .25));

    // CR certificate: rows tick, location gets a "?"
    [[0, 5.9], [1, 7.0], [2, 9.0]].forEach(([i, a]) => pop($(`s1cert-mark${i}`), t, a));
    $("s1cert-mark3").style.opacity = 0;
    $("s1cert-row3").style.opacity = prog(t, 11.0, 11.3);
    const q = $("s1q"); pop(q, t, 11.2);
    if (t > 11.6) q.style.transform = `scale(${1 + .12 * Math.sin((t - 11.6) * 8)})`;

    // shop: pin drop, permit card, link, shutter, lock
    const dp = prog(t, 13.1, 13.6);
    $("s2pin").style.transform = `translateY(${(1 - outBack(dp)) * -260}px)`;
    $("s2pin").style.opacity = t >= 13.1 ? 1 : 0;
    pop($("s2card"), t, 15.8, .4, .3);
    $("s2link").style.opacity = prog(t, 17.3, 17.6);
    $("s2link").style.strokeDashoffset = -((t - 17.3) * 40);
    if (t > 17.3 && t < 17.8) $("s2pin").style.transform = `translateY(${-Math.sin(prog(t, 17.3, 17.8) * Math.PI) * 24}px)`;
    const cardOut = prog(t, 19.6, 19.9);
    if (t >= 19.6) { $("s2card").style.opacity = 1 - cardOut; $("s2link").style.opacity = 1 - cardOut; $("s2pin").style.opacity = 1 - cardOut; }
    $("s2shutRect").setAttribute("height", 210 * outCubic(prog(t, 19.9, 20.7)));
    $("s2shutRect").setAttribute("fill", "url(#none)");
    $("s2shutRect").style.fill = "#8A7AA3";
    pop($("s2lock"), t, 21.0);

    // money: coins fly away one by one
    [0, 1, 2].forEach(i => {
      const a = 23.7 + i * .35, p = prog(t, a, a + .7), el = $(`s3c${i}`);
      el.style.opacity = t < 23.5 ? 0 : (1 - p);
      el.style.transform = `translate(${(i - 1) * 60 * p}px, ${-140 * p}px) rotate(${(i - 1) * 40 * p}deg)`;
    });
    pop($("s3minus"), t, 24.0, .3, .5);

    // lease: signature draws, stamp slams
    const sig = $("s4sig"); const L = 260;
    sig.style.strokeDasharray = L; sig.style.strokeDashoffset = L * (1 - prog(t, 26.4, 27.6));
    const sp = prog(t, 28.3, 28.55);
    const st = $("s4stamp");
    st.style.opacity = t >= 28.3 ? Math.min(1, sp * 3) : 0;
    st.style.transform = `scale(${2.2 - 1.2 * outCubic(sp)}) rotate(-8deg)`;

    // approvals: badges pop, hourglass flips
    pop($("s5b0"), t, 32.0); pop($("s5b1"), t, 32.4);
    pop($("s5glass"), t, 32.8);
    const fl = (t - 33.0) % 1.6;
    if (t > 33.0) $("s5glass").style.transform = `rotate(${fl > 1.3 ? 180 * prog(fl, 1.3, 1.6) : 0}deg)`;
    const sand = ((t - 33.0) % 1.6) / 1.3;
    $("s5sandTop").style.opacity = t > 33 ? 1 - clamp(sand) * .8 : 1;
    $("s5sandBot").style.opacity = t > 33 ? .2 + clamp(sand) * .8 : .2;

    // checklist: ticks, then lease
    [35.9, 36.6, 37.3].forEach((a, i) => pop($(`s6t${i}`), t, a));
    const lp = prog(t, 38.0, 38.5);
    $("s6lease").style.opacity = lp;
    $("s6lease").style.transform = `translateX(${(1 - outCubic(lp)) * 120}px)`;

    // step icons
    [0, 1, 2].forEach(i => pop($(`st0c-mark${i}`), t, 40.6 + i * .2));
  };
})();
