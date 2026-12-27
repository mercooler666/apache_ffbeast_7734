// node tools/check_profiles.ts — прогоняет все самолёты и режимы и сверяет структуру с шаблонами.
import { readFileSync, readdirSync } from 'node:fs';
import { AIRCRAFT, CLASSES } from '../web/src/aircraft.ts';
import { buildProfile, effectIds, STYLES, EFFECT_NAMES, type Profile } from '../web/src/generator.ts';

const dir = new URL('../web/public/templates/', import.meta.url);
const load = (id: string): Profile => JSON.parse(readFileSync(new URL(`${id}.json`, dir), 'utf8'));
const errors: string[] = [];
const shape = (v: unknown): string =>
  Array.isArray(v) ? `[${v.map(shape).join()}]`
  : v && typeof v === 'object' ? `{${Object.keys(v).sort().map((k) => k + ':' + shape((v as any)[k])).join()}}`
  : typeof v;

function walk(v: unknown, path: string) {
  if (typeof v === 'number' && !Number.isFinite(v)) errors.push(path + ' не число');
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${path}.${k}`));
}

for (const file of readdirSync(dir)) {
  for (const id of effectIds(load(file.replace('.json', ''))))
    if (!EFFECT_NAMES[id]) errors.push(`${file}: нет названия для ${id}`);
}

// старый формат эффектов (до Commander 25) не должен попасть в основы
for (const file of readdirSync(dir))
  for (const axis of Object.values(load(file.replace('.json', '')).effects))
    for (const [id, fx] of Object.entries(axis))
      for (const key of ['speed', 'frequency', 'aoa', 'effect_time'])
        if (key in fx || id === 'airflow_spring') errors.push(`${file}: старый формат ${id}.${key}`);

let count = 0;
const tunings = [...STYLES, { spring: 1.5, damper: 1.5, vibration: 1.5, jolt: 1.5 }, { spring: 0, damper: 0, vibration: 0, jolt: 0 }];
for (const plane of [...AIRCRAFT, ...CLASSES.map((c) => ({ ...c, name: c.label, module: 'Test' }))]) {
  const template = load(plane.template);
  for (const t of tunings) {
    const out = buildProfile(template, plane.module, { ...t, pedals: true, off: [] }, { comment: 'test', source: 1 });
    count++;
    walk(out, plane.name);
    if (shape(out.effects) !== shape(template.effects)) errors.push(`${plane.name}: структура эффектов изменилась`);
    for (const axis of Object.values(out.effects))
      for (const [id, fx] of Object.entries(axis)) {
        const s = fx.total_effect_strength;
        if (s !== undefined && (s < 0 || s > 100)) errors.push(`${plane.name} ${id} сила ${s}`);
        fx.curve1?.forEach((p) => Math.abs(p.out) > 100 && errors.push(`${plane.name} ${id} кривая ${p.out}`));
      }
  }
  // при «Реализме» эффекты должны совпадать с исходным профилем
  const same = buildProfile(template, plane.module, { ...STYLES[0], pedals: true, off: [] }, { comment: '', source: 1 });
  if (JSON.stringify(same.effects) !== JSON.stringify(template.effects)) errors.push(`${plane.name}: реализм отличается от оригинала`);
}
console.log(`профилей проверено: ${count}, ошибок: ${errors.length}`);
if (errors.length) {
  console.log(errors.slice(0, 30).join('\n'));
  process.exit(1);
}
