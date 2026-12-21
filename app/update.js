import { init } from './catalog.js';
import { cities, jobs, fees, tax } from './data/finland.js';
import { auto } from './data/vehicles.js';
import { cards, cpus } from './data/hardware.js';
import { rates } from './data/power.js';
import { estimate, changeDown } from './engine/car.js';
import { socket } from './engine/pc.js';
import { rent, living, relocate } from './engine/living.js';
import { school } from './engine/licence.js';
import { salaryState } from './engine/salary.js';
import { deviceState } from './engine/power.js';
export function update(i, s, k, v) {
    const old = s[k];
    if (k.startsWith('device.')) {
        const d = s.items[s.active];
        const key = k.slice(7);
        d[key] = v;
        if (key === 'id') s.items[s.active] = deviceState(v);
        if (key === 'load') d.power = rates.loads[v];
        if (key === 'season') {
            d.power = rates.pump[v];
            d.days = rates.season[v];
        }
        if (key === 'cycle') {
            d.power = v ? 1 : 100;
            d.frequency = v ? 3 : 7;
        }
        return s;
    }
    s[k] = v;
    if (i === 0) {
        if (k === 'model') return init[0](v);
        if (k === 'type') {
            s.fuel = v === 1 ? auto.diesel : auto.fuel;
            s.driveTax = [
                0,
                420,
                0,
                90,
                160
            ][v];
        }
        if (k === 'asPercent') s.down = changeDown(s);
        if (k === 'loss') s.autoLoss = false;
        if (k === 'service') s.autoService = false;
        const suggested = estimate(s.year, s.type);
        if (s.autoLoss) s.loss = suggested.loss;
        if (s.autoService) s.service = suggested.service;
    }
    if (i === 1) {
        if (k === 'gpu') {
            s.gpuPrice = cards[v][1];
            s.gpuW = cards[v][2];
        }
        if (k === 'cpu') {
            s.cpuPrice = cpus[v][1];
            s.cpuW = cpus[v][2];
            s.platform = socket(v);
            if (s.platform !== 3) s.ddr = +(s.platform === 1);
        }
    }
    if (i === 2) {
        if (k === 'city') {
            if (s.compare === v) s.compare = old;
            s.bus = cities[v].bus;
            s.autoRent = true;
        }
        if (k === 'kind') s.size = [
            30,
            50,
            s.size
        ][v];
        if (k === 'rent') s.autoRent = false;
        if (k === 'percent') {
            const base = living({
                ...s,
                saving: 0
            }).value;
            s.saving = v ? base ? s.saving * 100 / base : 0 : base * s.saving / 100;
        }
        if (s.autoRent) s.rent = rent(s);
    }
    if (i === 3) {
        if (k === 'kind') {
            s.exam = fees.exam[v];
            s.retry = fees.retry[v];
            s.first = v !== 4;
            if (v === 4) s.private = false;
            s.pedal = [
                0,
                2
            ].includes(v) ? fees.pedal : 60;
        }
        if ([
            'city',
            'kind',
            'tier',
            'automatic'
        ].includes(k)) Object.assign(s, school(s.city, s.kind, s.tier, s.automatic));
    }
    if (i === 4) {
        const city = cities[s.city];
        if (k === 'job') {
            const [, low, mid, high] = jobs[v];
            Object.assign(s, {
                low,
                mid,
                high,
                gross: mid * (s.annual ? 12 : 1)
            });
        }
        if (k === 'annual') s.gross *= v ? 12 : 1 / 12;
        if (k === 'city') s.local = city.local;
        if (k === 'city' || k === 'church') s.churchRate = s.church === 2 ? city.ort : city.ev;
        if (k === 'age') {
            s.pension = tax.pension[v];
            s.unemployment = tax.unemployment[v];
        }
    }
    return s;
}
