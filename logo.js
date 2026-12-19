/* Palimpsest logo: a knotwork "P" with a glowing cyan-to-gold edge.
   Built as SVG so the menu can animate it and the icon can be drawn
   from the same artwork. */
(function (root) {
    // The letter: a flagged top, a pointed bowl, a spiked foot.
    const OUT = 'M50,30 L120,50 L178,46 C228,44 254,82 266,120 C248,164 220,186 176,190 L134,192 L134,272 L111,320 L86,276 L86,74 Z';
    const HOLE = 'M134,86 L174,86 C203,86 220,101 220,121 C220,141 203,154 174,154 L134,154 Z';
    const SHAPE = OUT + ' ' + HOLE;

    function lattice(id) {
        const sp = 30, a = [], b = [], over = [];
        const ribbon = (d, cap) => `<path d="${d}" stroke="#0a0402" stroke-width="15" stroke-linecap="${cap}"/><path d="${d}" stroke="url(#${id}-rib)" stroke-width="10.6" stroke-linecap="${cap}"/><path d="${d}" stroke="#1c0f07" stroke-width="1.3" stroke-linecap="${cap}" opacity="0.75"/>`;
        const As = [], Bs = [];
        for (let k = -320; k <= 300; k += sp) As.push(k);       // x - y = k
        for (let k = 0; k <= 640; k += sp) Bs.push(k);          // x + y = k
        As.forEach(k => a.push(`M${k},0 L${k + 340},340`));
        Bs.forEach(k => b.push(`M${k},0 L${k - 340},340`));
        As.forEach((ka, i) => Bs.forEach((kb, j) => {
            const x = (ka + kb) / 2, y = (kb - ka) / 2;
            if (x < 30 || x > 280 || y < 20 || y > 330) return;
            if ((i + j) % 2 === 0) over.push(`M${x - 9},${y - 9} L${x + 9},${y + 9}`);
        }));
        return ribbon(a.join(' '), 'butt') + ribbon(b.join(' '), 'butt') + ribbon(over.join(' '), 'butt');
    }

    function star(x, y, r, o) {
        return `<g transform="translate(${x} ${y})" opacity="${o}"><path d="M0,-${r} L${r * 0.18},-${r * 0.18} L${r},0 L${r * 0.18},${r * 0.18} L0,${r} L-${r * 0.18},${r * 0.18} L-${r},0 L-${r * 0.18},-${r * 0.18} Z" fill="#fff4cf"/><circle r="${r * 0.32}" fill="#ffffff"/></g>`;
    }

    function svg(opts) {
        opts = opts || {};
        const id = opts.id || 'pzl';
        const anim = !!opts.animate;
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 340" class="${opts.cls || ''}">
<defs>
  <clipPath id="${id}-clip"><path d="${SHAPE}" clip-rule="evenodd"/></clipPath>
  <linearGradient id="${id}-edge" gradientUnits="userSpaceOnUse" x1="60" y1="320" x2="270" y2="40">
    <stop offset="0" stop-color="#b8360c"/><stop offset="0.38" stop-color="#f07a24"/><stop offset="0.72" stop-color="#ffc766"/><stop offset="1" stop-color="#fff1cf"/>
  </linearGradient>
  <linearGradient id="${id}-rib" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="340">
    <stop offset="0" stop-color="#c49a6a"/><stop offset="0.45" stop-color="#7a5434"/><stop offset="0.7" stop-color="#d1ad80"/><stop offset="1" stop-color="#5c3c22"/>
  </linearGradient>
  <linearGradient id="${id}-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d0f08"/><stop offset="1" stop-color="#0a0504"/></linearGradient>
  <linearGradient id="${id}-sheen" gradientUnits="userSpaceOnUse" x1="-120" y1="0" x2="0" y2="0" gradientTransform="rotate(25)">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#ffe7bf" stop-opacity="0.45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    ${anim ? '<animateTransform attributeName="gradientTransform" type="translate" from="-200 0" to="560 0" dur="4.6s" repeatCount="indefinite" additive="sum"/>' : ''}
  </linearGradient>
  <filter id="${id}-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="${id}-haze" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="13"/></filter>
  <filter id="${id}-spark" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<path d="${SHAPE}" fill-rule="evenodd" fill="none" stroke="url(#${id}-edge)" stroke-width="18" opacity="0.55" filter="url(#${id}-haze)"/>
<path d="${SHAPE}" fill-rule="evenodd" fill="url(#${id}-fill)"/>
<g clip-path="url(#${id}-clip)" fill="none">
  ${lattice(id)}
  <path d="${SHAPE}" stroke="url(#${id}-edge)" stroke-width="27" opacity="0.95"/>
  <path d="${SHAPE}" stroke="#140904" stroke-width="23.5"/>
  <path d="${SHAPE}" stroke="url(#${id}-edge)" stroke-width="10" opacity="0.18"/>
  <rect x="-200" y="-40" width="700" height="420" fill="url(#${id}-sheen)" style="mix-blend-mode:screen"/>
</g>
<path d="${SHAPE}" fill="none" stroke="url(#${id}-edge)" stroke-width="3.4" stroke-linejoin="round" filter="url(#${id}-glow)"/>
<path d="${SHAPE}" fill="none" stroke="#fff3dc" stroke-width="1" stroke-linejoin="round" opacity="0.85"/>
<g filter="url(#${id}-spark)">
  ${star(254, 66, 13, 1)}${star(272, 104, 7, 0.9)}${star(230, 34, 6, 0.85)}${star(150, 194, 8, 0.85)}${star(56, 30, 8, 0.8)}
  <circle cx="281" cy="74" r="1.8" fill="#ffd36b"/><circle cx="242" cy="20" r="1.5" fill="#ffd36b"/><circle cx="268" cy="140" r="1.6" fill="#ffe7a0"/><circle cx="215" cy="56" r="1.2" fill="#fff"/><circle cx="290" cy="120" r="1.1" fill="#ffd36b"/>
</g>
</svg>`;
    }
    const api = { svg, SHAPE };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PalimpsestLogo = api;
})(typeof window !== 'undefined' ? window : this);
