// Генератор не придумывает профиль с нуля: берётся профиль, сохранённый FFBeast Commander,
// и в нём меняются только проценты силы, имя модуля и комментарий. Структура остаётся той же.

export interface Point { in: number; out: number }
export interface Effect {
  total_effect_strength?: number;
  static_dampening?: number;
  dynamic_dampening?: number;
  curve1?: Point[];
  gunfire?: { total_effect_strength: number }[];
  [key: string]: unknown;
}
export interface Profile {
  effects: Record<string, Record<string, Effect>>;
  metadata: Record<string, unknown>;
}

export interface Tuning {
  spring: number; // 1 = как в исходном профиле
  damper: number;
  vibration: number;
  jolt: number;
  pedals: boolean;
  off: string[]; // выключенные эффекты
}

export const STYLES = [
  { id: 'real', label: 'Реализм', hint: 'Силы и вибрации как в исходном профиле.', spring: 1, damper: 1, vibration: 1, jolt: 1 },
  { id: 'soft', label: 'Мягкий', hint: 'Усилия вдвое легче — для долгих вылетов.', spring: 0.5, damper: 0.8, vibration: 0.6, jolt: 0.6 },
  { id: 'aero', label: 'Пилотаж', hint: 'Лёгкая ручка и едва заметные вибрации.', spring: 0.4, damper: 1, vibration: 0.1, jolt: 0.1 },
] as const;

export const isSpring = (id: string) => id.endsWith('_spring');
export const isShaker = (id: string) => id.endsWith('_shaker');
export const isJolt = (id: string) => id.endsWith('_jolt');

// Ненулевой эффект не должен пропасть из-за округления.
const scale = (value: number, k: number, max: number) =>
  value === 0 || k === 0 ? 0 : Math.min(max, Math.max(1, Math.round(value * k)));

// Пружина: сначала растёт общая сила, всё что выше 100 % — уходит в кривую.
function scaleSpring(fx: Effect, k: number) {
  const total = fx.total_effect_strength ?? 100;
  const wanted = total * k;
  fx.total_effect_strength = scale(total, k, 100);
  if (wanted > 100 && fx.curve1) {
    const rest = wanted / 100;
    fx.curve1 = fx.curve1.map((p) => ({ in: p.in, out: Math.max(-100, Math.min(100, Math.round(p.out * rest * 1000) / 1000)) }));
  }
}

export function buildProfile(
  template: Profile,
  module: string,
  tuning: Tuning,
  options: { comment: string; source: number },
): Profile {
  const profile: Profile = structuredClone(template);
  for (const [axis, effects] of Object.entries(profile.effects)) {
    if (axis === 'rudder' && !tuning.pedals) {
      profile.effects[axis] = {};
      continue;
    }
    for (const [id, fx] of Object.entries(effects)) {
      if (tuning.off.includes(id)) {
        delete effects[id];
        continue;
      }
      if (isSpring(id)) scaleSpring(fx, tuning.spring);
      else if (id === 'direct_x') {
        // силы самой игры: ослабляются вместе с пружинами, но не выше заданных в профиле
        fx.total_effect_strength = scale(fx.total_effect_strength ?? 100, Math.min(1, tuning.spring), 100);
      } else if (id === 'smart_damper') {
        if (fx.static_dampening !== undefined) fx.static_dampening = scale(fx.static_dampening, tuning.damper, 500);
        if (fx.dynamic_dampening !== undefined) fx.dynamic_dampening = scale(fx.dynamic_dampening, tuning.damper, 500);
      } else if (isShaker(id) || isJolt(id)) {
        const k = isShaker(id) ? tuning.vibration : tuning.jolt;
        if (fx.total_effect_strength !== undefined) fx.total_effect_strength = scale(fx.total_effect_strength, k, 100);
        fx.gunfire?.forEach((g) => (g.total_effect_strength = scale(g.total_effect_strength, k, 100)));
      }
    }
  }
  profile.metadata = {
    ...profile.metadata,
    comment: [template.metadata.comment, options.comment].filter(Boolean).join(' · '),
    flight_module: module,
    flight_data_source: options.source,
  };
  return profile;
}

export const effectIds = (profile: Profile) =>
  [...new Set(Object.values(profile.effects).flatMap((axis) => Object.keys(axis)))];

export const EFFECT_NAMES: Record<string, string> = {
  direct_x: 'Силы из игры (DirectX)',
  trim: 'Аппаратный триммер',
  smart_damper: 'Демпфер',
  simple_spring: 'Пружина центрирования',
  airspeed_spring: 'Пружина от скорости',
  prop_thrust_spring: 'Обдув от винта',
  aoa_spring: 'Пружина по углу атаки',
  g_force_spring: 'Пружина по перегрузке',
  airflow_spring: 'Набегающий поток',
  elevator_weight: 'Вес руля высоты',
  local_aoa: 'Локальный угол атаки',
  aoa_shaker: 'Бафтинг на больших углах',
  overspeed_shaker: 'Превышение скорости',
  over_g_shaker: 'Превышение перегрузки',
  afterburner_shaker: 'Форсаж',
  airbrake_shaker: 'Воздушный тормоз',
  flaps_shaker: 'Закрылки',
  gear_shaker: 'Выпущенные шасси',
  on_ground_shaker: 'Пробег по полосе',
  gunfire_shaker: 'Стрельба из пушки',
  engine_shaker: 'Двигатель',
  rotor_shaker: 'Несущий винт',
  vorterx_state_shaker: 'Вихревое кольцо',
  lift_shimmy_shaker: 'Косая обдувка (ETL)',
  generic_shaker: 'Общая тряска',
  landing_jolt: 'Удар при посадке',
  gear_jolt: 'Уборка и выпуск шасси',
  weapon_release_jolt: 'Сход вооружения',
  countermeasuers_jolt: 'Отстрел ловушек',
  damage_jolt: 'Повреждения',
};
