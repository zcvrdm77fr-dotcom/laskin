import { route, routes, url, titles, slug, start, engines, init, presets } from './catalog.js';
import { restore, parse, pins, link, budgetUrl, budgetQuery, numeric, normalize } from './state.js';
import { example, settings } from './engine/budget.js';
import { deviceState } from './engine/power.js';
import { clamp } from './engine/common.js';
import { update } from './update.js';
import { buttons, budgetView, dock } from './ui/page.js';
import { inputs } from './ui/fields.js';
import { receipt, comparison, listing } from './ui/results.js';
import { examples } from './ui/home.js';
import { partner } from './ui/layout.js';
import { directoryUrl, basePath, nav, esc, fmt, ico, iconBtn, btn, a, plain } from './ui/base.js';
import { feedbackAddress } from './data/partners.js';
const $ = (s)=>document.querySelector(s);
const $$ = (s)=>Array.from(document.querySelectorAll(s));
const routeInfo = route(document.documentElement.dataset.route || '/');
const i = routeInfo.i, calc = engines[i], qs = new URLSearchParams(location.search);
const dialog = $('#dialog'), storage = 'paljonko-fi:1:' + basePath;
let s = restore(routeInfo, qs), saved = {}, opts = {
    ...settings
}, sort = [
    -1,
    1
], demo = false, shared = false;
let toastTimer;
function toast(message) {
    const box = $('.toast');
    box.textContent = message;
    box.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>box.hidden = true, 3200);
}
function badge() {
    const count = Object.keys(saved).length;
    $$('.badge').forEach((e)=>{
        e.hidden = !count;
        e.textContent = count;
    });
}
function store() {
    try {
        localStorage.setItem(storage, JSON.stringify({
            saved,
            opts,
            empty: !Object.keys(saved).length
        }));
        badge();
        return true;
    } catch  {
        toast('Tallennus ei onnistunut. Voit kopioida laskelman linkin.');
        return false;
    }
}
let existing = {};
try {
    existing = parse(localStorage.getItem(storage));
} catch  {}
saved = pins(existing.saved);
opts = normalize(6, existing.opts, settings);
if (i === 6) {
    shared = qs.has('valinnat');
    demo = !shared && !Object.keys(saved).length && !existing.empty;
    if (shared) {
        saved = budgetQuery(qs);
        opts = normalize(6, parse(qs.get('valinnat')), settings);
    } else if (demo) saved = example();
}
badge();
function replace(selector, html) {
    const el = $(selector);
    const opened = Array.from(el.querySelectorAll('details')).map((d)=>d.open);
    el.innerHTML = html;
    el.querySelectorAll('details').forEach((d, j)=>{
        if (opened[j] !== undefined) d.open = opened[j];
    });
}
function show(full = true) {
    const active = document.activeElement;
    const attr = active?.dataset?.action ? 'action' : 'key', key = active?.dataset?.[attr], inside = dialog.open;
    if (i === 6) {
        const el = $('#budget');
        if (!full && active?.dataset?.key === 'months') {
            const tmp = document.createElement('div');
            tmp.innerHTML = budgetView(saved, opts, demo, shared);
            $('.side').innerHTML = tmp.querySelector('.side').innerHTML;
            $('.dock').innerHTML = tmp.querySelector('.dock').innerHTML;
        } else el.innerHTML = budgetView(saved, opts, demo, shared);
    } else if (calc) {
        const x = calc(s);
        if (routeInfo.path.split('/').length > 2) {
            const selected = [
                s.model,
                s.rig,
                s.city,
                s.city,
                s.job,
                s.items?.[s.active]?.id
            ][i];
            const preset = routes.find((r)=>r.path === url(i, selected));
            const changed = selected !== [
                start(routeInfo).model,
                start(routeInfo).rig,
                start(routeInfo).city,
                start(routeInfo).city,
                start(routeInfo).job,
                start(routeInfo).items?.[0]?.id
            ][i];
            const current = changed && preset ? preset : routeInfo;
            $('h1').textContent = current.title;
            $('.crumb').innerHTML = a('/', 'Etusivu') + ' / ' + a(url(i), titles[i]) + ' / ' + esc(current.label);
        }
        if (full) {
            replace('#inputs', inputs(i, s, saved));
            $('#presets').innerHTML = buttons(i, s);
        }
        replace('#side', receipt(i, s, x, saved));
        replace('#vertailu', comparison(i, s, x, sort) + partner(i, true));
        $('#dock').innerHTML = dock(i, x.value);
        if (inside && dialog.dataset.mode === 'drawer') $('#drawerReceipt').innerHTML = $('.receipt').innerHTML;
    }
    if (key && !active.isConnected) {
        const target = $$(' [data-' + attr + ']').find((e)=>e.dataset[attr] === key && !!e.closest('dialog') === inside);
        target?.focus({
            preventScroll: true
        });
    }
}
if (calc || i === 6) show();
function assign(key, value, full = true) {
    if (i === 6) {
        opts[key] = value;
        if (!demo && !shared) store();
    } else s = update(i, s, key, value);
    show(full);
}
function modal(title, html, mode = '') {
    dialog.dataset.mode = mode;
    dialog.innerHTML = `<div class="modalHeading"><h2 id="modalTitle">${title}</h2>${iconBtn('close', 'Sulje', 'close')}</div>${html}`;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('input,textarea')?.focus();
}
dialog.addEventListener('click', (e)=>{
    if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left || e.target === dialog && e.clientX > dialog.getBoundingClientRect().right) dialog.close();
});
dialog.addEventListener('close', ()=>{
    dialog.innerHTML = '';
    dialog.dataset.mode = '';
});
async function copy(value, msg = 'Kopioitu') {
    try {
        await navigator.clipboard.writeText(value);
        if (dialog.open) dialog.close();
        toast(msg);
    } catch  {
        modal('Kopioi teksti', `<textarea id="manual" readonly rows="6">${esc(value)}</textarea>`);
        $('#manual').select();
    }
}
const keywords = [
    'auto bensa kilometri',
    'pc arvo tietokone näytönohjain',
    'asunto yksiö vuokra kaksio',
    'kortti b kortti autokoulu',
    'ammatti palkka netto brutto',
    'sähkö hinta kulutus laite'
];
function search(q) {
    const terms = slug(q).split('-').filter(Boolean);
    const found = routes.filter((r)=>r.i >= 0 && terms.every((word)=>slug(r.title + ' ' + r.label + ' ' + titles[r.i] + ' ' + (keywords[r.i] || '')).includes(word)));
    return found.slice(0, 40).map((r)=>a(r.path, `<span>${r.label}</span><small>${r.label === titles[r.i] ? r.title : titles[r.i]}</small>`, 'hit')).join('') || '<p>Ei osumia. Kokeile lyhyempää hakusanaa.</p>';
}
function openSearch(field = '') {
    const source = field ? $('#' + CSS.escape(field)) : null;
    modal(field ? source.labels[0]?.textContent : 'Hae laskuria', `<input type="search" autocomplete="off" id="lookup" aria-label="Haku" placeholder="Kirjoita hakusana…"><div class="matches"></div>`, 'search');
    const refresh = ()=>{
        const text = $('#lookup').value;
        $('.matches').innerHTML = source ? Array.from(source.options).map((option)=>slug(option.text).includes(slug(text)) ? btn('pick:' + field + ':' + option.value, esc(option.text), 'hit') : '').join('') || '<p>Ei osumia.</p>' : search(text);
    };
    $('#lookup').oninput = refresh;
    refresh();
}
document.addEventListener('keydown', (e)=>{
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
        return;
    }
    const results = $('#results');
    if (e.key === 'Escape' && results) results.hidden = true;
    const el = e.target;
    if (el.id === 'quick' || el.id === 'lookup' || el.closest('.matches,.results')) {
        const hits = $$(dialog.open ? '.matches .hit' : '#results .hit');
        if (el.id === 'quick' && results.hidden && [
            'Enter',
            'ArrowDown'
        ].includes(e.key)) {
            results.innerHTML = search(el.value);
            results.hidden = false;
            return;
        }
        if (e.key === 'Enter' && el.matches('input')) {
            e.preventDefault();
            hits[0]?.click();
        }
        if ([
            'ArrowDown',
            'ArrowUp'
        ].includes(e.key)) {
            e.preventDefault();
            const index = hits.indexOf(el) + (e.key === 'ArrowDown' ? 1 : -1);
            if (index < 0) $(dialog.open ? '#lookup' : '#quick')?.focus();
            else hits[index]?.focus();
        }
    }
});
if ($('#quick')) {
    if (matchMedia('(max-width: 480px)').matches) $('#quick').placeholder = 'Hae laskuria tai kaupunkia…';
    $('#quick').onfocus = ()=>{
        if ($('#quick').value) $('#results').hidden = false;
    };
    document.addEventListener('focusin', (e)=>{
        if (!e.target.closest('.finder')) $('#results').hidden = true;
    });
}
const current = (key)=>key.startsWith('device.') ? s.items[s.active][key.slice(7)] : (i === 6 ? opts : s)[key];
function syncInput(el, finish = false) {
    const key = el.dataset.range || el.dataset.key;
    if (!key) return;
    if (typeof current(key) === 'string') {
        assign(key, el.value, false);
        return;
    }
    const field = document.getElementById(key);
    const slider = el.dataset.range ? el : $('[data-range="' + key + '"]');
    const n = numeric(el.value);
    const valid = Number.isFinite(n) && el.value.trim() !== '';
    if (!valid && !finish) return;
    const low = Number(field.dataset.min), high = Number(field.dataset.max);
    let value = valid ? clamp(n, low, high) : current(key);
    if ([
        'age',
        'months',
        'year',
        'years',
        'extra',
        'reExam',
        'reTheory',
        'reHandling'
    ].includes(key) && !(i === 4 && key === 'extra')) value = Math.round(value);
    if (el.dataset.range || finish) field.value = plain(value, key);
    if (slider) {
        const step = Number(slider.dataset.step);
        slider.step = (value - Number(slider.min)) % step === 0 ? String(step) : 'any';
        slider.value = value;
        slider.style.setProperty('--pct', (Number(slider.value) - Number(slider.min)) * 100 / (Number(slider.max) - Number(slider.min)) + '%');
    }
    if (finish && valid && value !== n) toast('Arvo rajattiin sallittuun väliin.');
    if (!finish || value !== current(key)) assign(key, value, false);
    if (i === 5 && key === 'device.name') {
        const tag = $('[data-action="device:' + s.active + '"]');
        if (tag) tag.textContent = el.value || 'Oma laite';
    }
    if (!finish && i === 2 && key === 'size' && s.autoRent && $('#rent')) $('#rent').value = plain(s.rent);
    if (!finish && i === 0 && key === 'year') {
        if (s.autoLoss) $('#loss').value = plain(s.loss);
        if (s.autoService) $('#service').value = plain(s.service);
    }
    if ([
        'loss',
        'service',
        'rent'
    ].includes(key)) {
        const id = {
            loss: 'autoLoss',
            service: 'autoService',
            rent: 'autoRent'
        }[key];
        const check = $('[data-key="' + id + '"]');
        if (check) check.checked = s[id];
    }
}
document.addEventListener('input', (e)=>{
    const el = e.target;
    if (el.id === 'quick') {
        $('#results').innerHTML = search(el.value);
        $('#results').hidden = false;
        return;
    }
    if (el.matches('input:not([type=checkbox])')) syncInput(el);
});
document.addEventListener('change', (e)=>{
    const el = e.target, key = el.dataset.key;
    if (!key) return;
    if (el.matches('select')) assign(key, Number(el.value));
    else if (el.type === 'checkbox') assign(key, el.checked);
    else syncInput(el, true);
});
function budgetSave() {
    if (store()) {
        demo = false;
        shared = false;
        history.replaceState(null, '', basePath + '/yhdistelma/');
        show();
        toast('Budjetti tallennettu tähän selaimeen.');
    }
}
document.addEventListener('click', async (e)=>{
    const el = e.target.closest('[data-action]');
    if ($('#results') && !e.target.closest('.finder')) $('#results').hidden = true;
    if (!el) return;
    const [action, k, j] = el.dataset.action.split(':'), v = Number(k);
    switch(action){
        case 'menu':
            modal('Valikko', `<nav class="drawerNav">${nav(i)}${a('/yhdistelma', 'Oma budjetti')}${a('/menetelmat', 'Menetelmät')}${a('/tietoa', 'Tietoa palvelusta')}</nav>`);
            break;
        case 'search':
            openSearch();
            break;
        case 'find':
            openSearch(k);
            break;
        case 'pick':
            dialog.close();
            assign(k, +j);
            $('#' + CSS.escape(k))?.focus();
            break;
        case 'hint':
            modal('Lisätietoja', '<p>' + esc(el.dataset.tip) + '</p>');
            break;
        case 'close':
            dialog.close();
            break;
        case 'sample':
            $$('.period button').forEach((b, index)=>{
                b.classList.toggle('on', index === v);
                b.setAttribute('aria-pressed', String(index === v));
            });
            $('#samples').innerHTML = examples(!!v);
            break;
        case 'drawer':
            modal('Erittely', '<div id="drawerReceipt">' + $('.receipt').innerHTML + '</div>', 'drawer');
            break;
        case 'share':
            {
                const path = i === 6 ? budgetUrl(saved, opts) : link(i, s, routeInfo.path);
                await copy(location.origin + basePath + directoryUrl(path), 'Laskelman linkki kopioitu.');
                break;
            }
        case 'print':
            window.print();
            break;
        case 'reset':
            s = start(routeInfo);
            sort = [
                -1,
                1
            ];
            show();
            toast('Oletusarvot palautettu.');
            break;
        case 'pin':
            {
                if (saved[i] && link(i, saved[i]) === link(i, s)) {
                    delete saved[i];
                    if (store()) toast('Poistettu budjetista.');
                } else {
                    saved[i] = structuredClone(s);
                    opts['inc' + i] = true;
                    if (i === 5) opts.replace = s.basket;
                    if (store()) toast('Tallennettu omaan budjettiin.');
                }
                show();
                break;
            }
        case 'clear':
            if (shared || demo) {
                demo = false;
                shared = true;
                saved = {};
                opts = {
                    ...settings
                };
                show();
                break;
            }
            modal('Tyhjennä budjetti', '<p>Poistetaanko kaikki tämän selaimen tallennetut laskelmat?</p>' + btn('confirm', 'Poista laskelmat', 'btn danger'));
            break;
        case 'confirm':
            dialog.close();
            saved = {};
            opts = {
                ...settings
            };
            budgetSave();
            break;
        case 'delete':
            delete saved[v];
            if (!shared && !demo) store();
            show();
            break;
        case 'saveBudget':
            budgetSave();
            break;
        case 'set':
            assign(k, typeof current(k) === 'boolean' ? Boolean(+j) : +j);
            break;
        case 'preset':
            if (i === 2 || i === 3) assign('city', v);
            else if (i === 4) assign('job', v);
            else if (i === 5) assign('device.id', v);
            else {
                s = init[i](v);
                show();
            }
            break;
        case 'pay':
            assign('gross', s[k] * (s.annual ? 12 : 1));
            break;
        case 'raise':
            assign('gross', v * (s.annual ? 12 : 1));
            break;
        case 'food':
            assign('food', v);
            break;
        case 'usecar':
            assign('car', +engines[0](saved[0]).value.toFixed(2));
            break;
        case 'price':
            s.spot = false;
            assign('fixed', v);
            break;
        case 'sauna':
            assign('device.power', v);
            break;
        case 'add':
            if (s.items.length >= 40) {
                toast('Laitekorissa voi olla 40 laitetta.');
                break;
            }
            s.items.push(deviceState(16));
            s.active = s.items.length - 1;
            show();
            $('#device\\.id')?.focus({
                preventScroll: true
            });
            break;
        case 'device':
            s.active = v;
            show();
            break;
        case 'remove':
            if (s.items.length > 1) s.items.splice(s.active, 1);
            s.active = 0;
            show();
            break;
        case 'sort':
            sort = [
                v,
                sort[0] === v ? -sort[1] : 1
            ];
            show();
            $('[data-action="sort:' + v + '"]')?.closest('th').setAttribute('aria-sort', sort[1] === 1 ? 'ascending' : 'descending');
            break;
        case 'listing':
            modal('Myynti-ilmoitus', '<p>Tarkista osat ja lisää tarkat mallit, mahdolliset viat ja toimitustapa ennen julkaisua.</p><textarea id="listing" rows="13">' + esc(listing(s, calc(s))) + '</textarea>' + btn('copy', ico('copy') + 'Kopioi ilmoitus', 'btn primary'));
            break;
        case 'copy':
            await copy($('#listing').value, 'Ilmoitus kopioitu.');
            break;
        case 'feedback':
            {
                const message = $('#message').value.trim(), topic = $('#topic').value;
                if (!message) {
                    toast('Kirjoita ensin viesti.');
                    $('#message').focus();
                    break;
                }
                if (feedbackAddress) window.open(feedbackAddress + '?title=' + encodeURIComponent(topic) + '&body=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
                else await copy(topic + '\n\n' + message, 'Palaute kopioitu.');
                break;
            }
    }
});
