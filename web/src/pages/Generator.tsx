import { useEffect, useMemo, useState } from 'react';
import { AIRCRAFT, CLASSES, type Aircraft, type Kind } from '../aircraft';
import { buildProfile, effectIds, EFFECT_NAMES, STYLES, type Profile, type Tuning } from '../generator';
import { Group, Row, Segmented, Switch } from '../ui';

const KINDS = [
  { id: 'jet', label: 'Реактивные' },
  { id: 'prop', label: 'Поршневые' },
  { id: 'heli', label: 'Вертолёты' },
] as const;
const SIMS = [
  { id: 'dcs', label: 'DCS World' },
  { id: 'wt', label: 'War Thunder' },
] as const;
const SOURCE = { dcs: 1, wt: 4 };

const SLIDERS = [
  ['spring', 'Усилия на ручке'],
  ['damper', 'Демпфер'],
  ['vibration', 'Вибрации'],
  ['jolt', 'Толчки'],
] as const;

const normalize = (s: string) => s.toLowerCase().replace(/[^a-zа-я0-9]/g, '');
const fromStyle = (id: string) => {
  const { spring, damper, vibration, jolt } = STYLES.find((s) => s.id === id)!;
  return { spring, damper, vibration, jolt };
};

function save(name: string, data: Profile) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 4)], { type: 'application/json' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Generator() {
  const [kind, setKind] = useState<Kind>('jet');
  const [query, setQuery] = useState('');
  const [plane, setPlane] = useState<Aircraft | null>(null);
  const [sim, setSim] = useState<'dcs' | 'wt'>('dcs');
  const [module, setModule] = useState('');
  const [style, setStyle] = useState<string>('real');
  const [tuning, setTuning] = useState<Tuning>({ ...fromStyle('real'), pedals: true, off: [] });
  const [template, setTemplate] = useState<{ id: string; data: Profile } | null>(null);
  const [failed, setFailed] = useState(false);
  const [saved, setSaved] = useState('');

  useEffect(() => {
    if (!plane) return;
    let actual = true;
    setFailed(false);
    fetch(`./templates/${plane.template}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: Profile) => actual && setTemplate({ id: plane.template, data }))
      .catch(() => actual && setFailed(true));
    return () => { actual = false; };
  }, [plane]);

  const found = useMemo(() => {
    const q = normalize(query);
    if (!q) return AIRCRAFT.filter((a) => a.kind === kind);
    return AIRCRAFT.filter((a) => normalize(`${a.name} ${a.module} ${a.alias ?? ''}`).includes(q));
  }, [query, kind]);

  const choose = (next: Aircraft) => {
    setPlane(next);
    setModule(next.module);
    setTuning((t) => ({ ...t, off: [] }));
    setSaved('');
  };

  const data = plane && template?.id === plane.template ? template.data : null;

  const change = (patch: Partial<Tuning>) => {
    setTuning((t) => ({ ...t, ...patch }));
    setSaved('');
  };

  const download = () => {
    if (!data || !plane) return;
    const label = STYLES.find((s) => s.id === style)!.label;
    const profile = buildProfile(data, module.trim(), tuning, { comment: label, source: SOURCE[sim] });
    const file = `${sim.toUpperCase()}_${(module.trim() || plane.name).replace(/[^A-Za-zА-Яа-я0-9-]+/g, '_')}_${style}.json`;
    save(file, profile);
    setSaved(file);
  };

  return (
    <>
      <section className="group">
        <h2>1. Самолёт</h2>
        {plane ? (
          <div className="card">
            <Row title={plane.name} value="Изменить" onClick={() => setPlane(null)} />
          </div>
        ) : (
          <>
            <input className="search" type="search" placeholder="Поиск" aria-label="Поиск самолёта" value={query} onChange={(e) => setQuery(e.target.value)} />
            {!query && <Segmented label="Тип" value={kind} options={KINDS} onChange={setKind} />}
            <div className="card">
              {found.map((a) => <Row key={a.name} title={a.name} onClick={() => choose(a)} />)}
              {found.length === 0 && CLASSES.map((c) => (
                <Row
                  key={c.label}
                  title={c.label}
                  detail={`«${query}» нет в списке — взять профиль по классу`}
                  onClick={() => choose({ name: query, module: query.trim(), template: c.template, kind: c.kind, generic: true, check: true })}
                />
              ))}
            </div>
          </>
        )}
        {plane?.generic && <p className="note">Отдельного профиля для этого самолёта пока нет — взят профиль похожего.</p>}
      </section>

      {plane && (
        <>
          <section className="group">
            <h2>2. Ощущения</h2>
            <Segmented
              label="Режим"
              value={style}
              options={STYLES}
              onChange={(id) => { setStyle(id); change(fromStyle(id)); }}
            />
            <p className="note">{STYLES.find((s) => s.id === style)!.hint}</p>
          </section>

          <details className="group">
            <summary>Тонкая настройка</summary>
            <Segmented label="Игра" value={sim} options={SIMS} onChange={setSim} />
            <Group note="100 % — как в исходном профиле.">
              {SLIDERS.map(([key, label]) => (
                <label className="row slider" key={key}>
                  <span>{label}</span>
                  <output>{Math.round(tuning[key] * 100)} %</output>
                  <input type="range" min={0} max={150} step={5} value={Math.round(tuning[key] * 100)} onChange={(e) => change({ [key]: Number(e.target.value) / 100 })} />
                </label>
              ))}
            </Group>
            <Group title="Педали">
              <Switch label="Добавить настройки педалей" checked={tuning.pedals} onChange={(pedals) => change({ pedals })} />
            </Group>
            {data && (
              <Group title="Эффекты">
                {effectIds(data).map((id) => (
                  <Switch
                    key={id}
                    label={EFFECT_NAMES[id] ?? id}
                    checked={!tuning.off.includes(id)}
                    onChange={(on) => change({ off: on ? tuning.off.filter((x) => x !== id) : [...tuning.off, id] })}
                  />
                ))}
              </Group>
            )}
            <Group
              title="Flight module"
              note={plane.check || sim === 'wt'
                ? 'Это имя не проверено. Сравните его с тем, что Commander показывает в поле Flight module при запущенной игре.'
                : 'По этому имени Commander сам включает профиль.'}
            >
              <label className="row">
                <input className="field" aria-label="Flight module" value={module} onChange={(e) => { setModule(e.target.value); setSaved(''); }} />
              </label>
            </Group>
          </details>

          <section className="group">
            <h2>3. Готово</h2>
            <button type="button" className="button" onClick={download} disabled={!data}>
              {failed ? 'Не удалось загрузить профиль' : data ? 'Скачать профиль' : 'Загрузка…'}
            </button>
            {failed && <p className="note">Проверьте интернет и выберите самолёт ещё раз.</p>}
            {saved && (
              <div className="card steps" role="status">
                <p>Сохранён файл <b>{saved}</b></p>
                <ol>
                  <li>Переместите его в папку <code>effect_profiles</code> рядом с FFBeast Commander.</li>
                  <li>Перезапустите Commander и выберите профиль в списке.</li>
                  {plane.check || sim === 'wt' ? (
                    <li>Проверьте поле Flight module: имя «{module}» не подтверждено. Оно должно совпадать с тем, что Commander показывает при запущенной игре.</li>
                  ) : (
                    <li>Включите «Enable automatic profile activation», чтобы он включался сам.</li>
                  )}
                </ol>
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
}
