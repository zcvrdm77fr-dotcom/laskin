const repeat = (n, f)=>Array.from({
        length: n
    }, (_, i)=>f(i)).join('');
const wheel = (x, y)=>`<g transform="translate(${x} ${y}) skewY(-9)"><ellipse rx="9" ry="12" fill="#143a2f"/><ellipse cx="2" rx="7.5" ry="11" fill="#41695c"/><ellipse cx="3" rx="5.6" ry="8.5" fill="#f3f5ef"/><g transform="translate(3 0) scale(.63 1)">${repeat(8, (i)=>`<path d="M0-7V-2" transform="rotate(${i * 45})"/>`)}<circle r="1.5" fill="#1e473a"/></g></g>`;
const motor = `<path d="M17 81l77-21 49 9-74 22z" fill="#d2dfd5" stroke="none"/>
<path d="M17 77l46 14 74-23-44-11z" fill="url(#h0)" stroke="none"/>
<path d="M23 70h111l-3-15-99 1z" fill="#16382d"/>${wheel(35, 67)}${wheel(116, 62)}${wheel(75, 73)}
<path d="M11 70l2-4-1-8 6-7 32-10 23-15q5-3 15-3l29 2 14 3-3 3 6 10 1 11 2 3-2 8-8 3q0-20-10-19-10 1-12 23l-20 6q0-20-10-18-10 1-12 22l-11 3-36-7z" fill="#dbe9df"/>
<path d="M11 70l2-4-1-8 6-7q17-1 35 6l11 1 8-5 15-8 41-14 3 5-44 12-3 7 28-8 4-5 18-3 1 13 2 3-2 8-8 3q0-20-10-19-10 1-12 23l-20 6q0-20-10-18-10 1-12 22l-11 3-36-7z" fill="url(#h0)" stroke-width=".7"/>
<path fill="#f7faf6" d="M18 51l32-10 30 4-26 12zM50 41l23-15q5-3 15-3l29 2-17 4-12 7-8 9z"/>
<path fill="#b3cdc0" d="M51 41l22-14q15-1 25 3L81 44z"/>
<path fill="#466f61" d="M107 30l-5 11-16 3 13-11zM110 30l8-1 6 5-19 6z"/><path d="M118 29l-2 7M99 43l-1 22m22-27-1 7M85 54l2 15 16-4M83 47l43-10m-37 14 5-1m11-3 5-1M45 45l-20 6m39-4-12 7" fill="none" stroke-width=".8"/>
<path d="M79 45l6-3 4 1-2 4-9 1zM14 56l7 2 3 5-10-3zM43 61l16-3-4 6-11 2z" fill="#fff"/>
<path fill="#24483d" d="M21 58l22 4 1 4-20-3zM19 66l25 4-3 6-23-4zM48 71l9-4-2 9-8 1z"/>
<path d="M25 67l14 2v5l-14-2z" fill="white"/><path d="M15 74l37 7 10-3m25-6 17-5M130 42l4-1v6h-5z" fill="none"/>`;
const hardware = `<path d="M12 78l53-18 74 11-50 22z" fill="#d7e5dc" stroke="none"/>
<g fill="#eaf1ec"><path d="M49 66l-26 8 37 7 21-8z"/><path d="M44 50v20l-8 4 22 3 11-5-8-2V52z" fill="url(#h1)"/>
<path d="M13 21l5-3 68 10v43l-6 3-67-11z" fill="#8caf9e"/><path d="M13 21l67 10v43L13 63z" fill="#fff"/><path d="M16 24l61 9v35l-61-9z" fill="#dceae3"/>
<path d="M16 56l25-16 12 13 11-6 13 14v7l-61-9z" fill="url(#h1)" stroke-width=".7"/><path d="M16 59l21-13 12 10 8-4 20 15" fill="none"/>
<path d="M81 22l30-12 24 5v59l-31 13-23-5z" fill="#f8faf8"/><path d="M81 22l23 5 31-12m-31 12v60" fill="none"/><path fill="#b8d2c4" d="M104 27l31-12v59l-31 13z"/>
<path fill="url(#h1)" d="M106 29l27-11v54l-27 12z"/><path d="M84 31l17 4v44l-17-4z" fill="#dceae0"/>
${[
    45,
    63
].map((y)=>`<g transform="translate(92.6 ${y}) skewY(10) scale(.8 1)"><circle r="8" fill="#fff"/>${repeat(7, (i)=>`<path d="M0 0Q-5-5 0-7Q5-5 0 0Z" fill="#477565" stroke-width=".6" transform="rotate(${360 / 7 * i})"/>`)}<circle r="2"/></g>`).join('')}
<path d="M85 27l8 2m4 0 2 1m11 45 12-5m-12 1 12-5m-12 1 12-5" fill="none"/></g>`;
const house = `<path d="M8 78l73-18 61 14-50 18z" stroke="none" fill="#cedfd4"/>
<path d="M22 75V34L73 19l46 11v43L75 88z" fill="#e3ede6"/>
<path d="M72 85V16l50 11v49L84 89z" fill="#b7cfc2"/><path d="M77 87V13l49 11v50L84 89z" fill="url(#h2)"/>
<path d="M93 8v7l-9-2V6zM108 12v7l-9-2v-7z" fill="#adc4b7"/>
<path d="M19 30L65 9l21-2 42 13-42 16z" fill="#b2cabe"/><path d="M19 30L65 9l21-2 42 13-42 16z" fill="url(#h2)" stroke-width=".8"/>
<path d="M20 30l65-13 43 3-44 16z" fill="#edf3ee"/><path d="M21 29l64 7v53L21 76z" fill="#f5f8f2"/>
<path d="M85 36l43-16v4L85 40l-63-8" fill="#d0dfd4"/>
<g transform="matrix(1 .166 0 1 27 36)" stroke-width=".9">${repeat(4, (r)=>repeat(5, (c)=>`<path d="M${c * 12} ${r * 11}h7v7h-7z" fill="#98b9aa"/><path d="M${c * 12 + 4} ${r * 11}v7"/>`))}</g>
<g transform="matrix(1 -.36 0 1 90 40)" stroke-width=".9">${repeat(4, (r)=>repeat(3, (c)=>`<path d="M${c * 12} ${r * 11}h7v7h-7z" fill="#547d6b"/>`))}</g>
<path d="M49 81V70l10 2v11m-5-12v11m-9-12 16 3" fill="#a2c3b1"/>
${[
    16,
    126,
    136
].map((x, i)=>`<g transform="translate(${x} ${i === 2 ? 79 : 82})"><path d="M0-6q-8 0-5-10l5-15 5 15Q8-6 0-6" fill="#86ab97"/><path d="M0 0v-22m0 9-3-4m3 7 3-5" fill="none"/></g>`).join('')}`;
const licence = `<g transform="translate(24 27) rotate(-9)"><rect x="3" y="6" width="93" height="57" rx="5" fill="url(#h3)"/><rect width="93" height="57" rx="5" fill="#edf3ed"/><path d="M0 14h93M9 6h12v5H9zM32 8h44M41 23h39M41 29h32M41 35h23M10 50h26"/><circle cx="22" cy="27" r="6" fill="#9abbab"/><path d="M11 43a11 9 0 0 1 22 0z" fill="#9abbab"/><path d="M49 48q8-11 5-2t9-1q-3 6 9 0" fill="none"/></g>`;
const wage = `<path d="M19 67L45 9l62 10-17 62z" fill="url(#h4)"/><path d="M23 70L50 12l60 10-19 60z" fill="#f8faf5"/><g transform="matrix(1 .18 -.4 1 55 21)"><path d="M0 0h46v7H0z" fill="#97b9a6"/>${repeat(6, (i)=>`<path d="M0 ${14 + i * 6}h23m8 0h15"/>`)}</g>${repeat(6, (i)=>`<g transform="translate(106 ${80 - 5 * i})"><path d="M-19 0v-5h38v5a19 6 0 0 1-38 0" fill="#a6c3b3"/><ellipse cy="-5" rx="19" ry="6" fill="#e3ebe2"/></g>`)}`;
const light = `<g transform="rotate(22 75 50)"><path d="M63 68c-1-11-17-16-17-34a29 27 0 1 1 58 0c0 18-16 23-17 34z" fill="#e1ede5"/><path d="M86 10q30 21-6 57h7c1-11 17-16 17-34q0-16-18-23" fill="url(#h5)" stroke="none"/><path d="M70 68l-6-29 7 5 4-6 4 6 7-5-6 29M54 31q2-12 14-15" fill="none"/><path d="M63 68h24l-2 17-6 6h-8l-6-6z" fill="#a2c1b2"/><path d="M64 74l22-3m-22 8 22-3m-21 8 21-3m-20 6 18-2"/></g>`;
export function art(i) {
    return `<svg class="art" viewBox="0 0 150 100" aria-hidden="true" fill="none" stroke="#174736" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><defs><pattern id="h${i}" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0" stroke="#446e5c" stroke-width=".7"/></pattern></defs>${[
        motor,
        hardware,
        house,
        licence,
        wage,
        light
    ][i]}</svg>`;
}
