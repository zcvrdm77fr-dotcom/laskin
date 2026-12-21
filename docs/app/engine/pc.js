import { cards, cpus, hw, rigs } from '../data/hardware.js';
import { total } from './common.js';
export const socket = (cpu)=>cpu < 5 ? 0 : cpu < 9 ? 1 : cpu === 9 ? 2 : 3;
export function pcState(rig = 2) {
    const [, , gpu, cpu, memory, ddr, space, board, psu, box, age] = rigs[rig];
    return {
        rig,
        gpu,
        cpu,
        memory,
        ddr,
        space,
        board,
        psu,
        box,
        age,
        drive: 0,
        platform: socket(cpu),
        condition: 1,
        warranty: false,
        left: 12,
        boxes: false,
        assembly: false,
        windows: false,
        extras: false,
        extra: hw.extras,
        parts: false,
        discount: hw.discount,
        gpuPrice: cards[gpu][1],
        cpuPrice: cpus[cpu][1],
        gpuW: cards[gpu][2],
        cpuW: cpus[cpu][2]
    };
}
export function pc(s) {
    const base = [
        [
            cards[s.gpu][0],
            s.gpuPrice
        ],
        [
            cpus[s.cpu][0],
            s.cpuPrice
        ],
        [
            'Keskusmuisti',
            hw.ram[s.ddr][s.memory]
        ],
        [
            'Tallennustila',
            hw.disk[s.drive][s.space]
        ],
        [
            'Emolevy',
            hw.board[s.board] + hw.platform[s.platform]
        ],
        [
            'Virtalähde',
            hw.psu[s.psu]
        ],
        [
            'Kotelo ja jäähdytys',
            hw.box[s.box]
        ]
    ];
    if (s.windows) base.push([
        'Windows-lisenssi',
        hw.windows
    ]);
    if (s.extras) base.push([
        'Näyttö ja oheislaitteet',
        s.extra
    ]);
    const factor = hw.condition[s.condition] * (1 - hw.age * Math.max(0, s.age - 2)) * (1 + (s.warranty ? Math.min(24, s.left) * hw.warranty : 0) + (s.boxes ? hw.boxes : 0));
    const parts = total(base) * factor, whole = parts * (1 - s.discount / 100) + (s.assembly ? hw.build : 0);
    const rows = base.map(([k, v])=>[
            k,
            v * factor * (s.parts ? 1 : 1 - s.discount / 100)
        ]);
    if (s.assembly && !s.parts) rows.push([
        'Kasaus',
        hw.build
    ]);
    const value = total(rows);
    const compatible = (s.cpu === cpus.length - 1 || socket(s.cpu) === s.platform) && (s.platform === 1 ? s.ddr === 1 : s.platform === 3 || s.ddr === 0);
    return {
        rows,
        value,
        parts,
        whole,
        fast: value * hw.quick,
        ask: value * hw.asking,
        watts: Math.round((s.gpuW + s.cpuW + hw.rest) / hw.efficiency),
        compatible
    };
}
