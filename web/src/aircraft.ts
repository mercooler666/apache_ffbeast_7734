// module — ровно то имя, которое экспорт FFBeast для DCS отправляет в Commander
// (Scripts/FFBeast/Modules/*.lua, иначе имя типа самолёта). По нему включается автовыбор профиля.
// check: true — имя не подтверждено файлами FFBeast, его стоит сверить в поле Flight module.
export type Kind = 'jet' | 'prop' | 'heli';

export interface Aircraft {
  name: string;
  module: string;
  template: string;
  kind: Kind;
  generic?: boolean; // своего проверенного профиля нет, взят профиль похожего самолёта
  check?: boolean;
  alias?: string;
}

const a = (kind: Kind) => (name: string, module: string, template: string, extra: Partial<Aircraft> = {}): Aircraft =>
  ({ name, module, template, kind, ...extra });
const jet = a('jet');
const prop = a('prop');
const heli = a('heli');
const like = { generic: true };
const unsure = { generic: true, check: true };

export const AIRCRAFT: Aircraft[] = [
  jet('F/A-18C Hornet', 'FA-18C', 'fa18', { alias: 'fa18 хорнет' }),
  jet('F-16C Viper', 'F-16C', 'f16', { alias: 'f16 вайпер' }),
  jet('F-15C Eagle', 'F-15C', 'f15c', { alias: 'f15 игл' }),
  jet('F-15E Strike Eagle', 'F-15ESE', 'f15c', unsure),
  jet('F-14A Tomcat', 'F-14', 'f14a', { alias: 'f14 томкэт' }),
  jet('F-14B Tomcat', 'F-14', 'f14b', { alias: 'f14 томкэт' }),
  jet('F-22A Raptor', 'F-22A', 'f22', { check: true, alias: 'f22 раптор' }),
  jet('F-5E Tiger II', 'F-5E', 'f5e', { alias: 'f5 тигр' }),
  jet('F-4E Phantom II', 'F-4E-45MC', 'f5e', unsure),
  jet('A-10A / A-10C', 'A-10', 'a10', { alias: 'a10 warthog бородавочник' }),
  jet('A-4E Skyhawk', 'A-4E-C', 'mig15', { generic: true, check: true }),
  jet('AV-8B Harrier II', 'AV8BNG', 'fa18', unsure),
  jet('AJS 37 Viggen', 'AJS37', 'su27', unsure),
  jet('M-2000C', 'M-2000C', 'f16', { ...unsure, alias: 'mirage мираж' }),
  jet('Mirage F1', 'Mirage-F1CE', 'f5e', unsure),
  jet('JF-17 Thunder', 'JF-17', 'fa18', unsure),
  jet('MiG-29 (Flaming Cliffs)', 'MiG-29', 'mig29', { alias: 'миг29 миг-29' }),
  jet('MiG-29 Fulcrum (Full Fidelity)', 'MiG-29 Fulcrum', 'mig29', { alias: 'миг29 миг-29' }),
  jet('Su-27 Flanker', 'Su-27', 'su27', { alias: 'су27 су-27' }),
  jet('Su-33', 'Su-33', 'su27', { ...like, alias: 'су33 су-33' }),
  jet('Su-25', 'Su-25', 'su25', { alias: 'су25 су-25 грач' }),
  jet('Su-25T', 'Su-25T', 'su25', { alias: 'су25т су-25т' }),
  jet('MiG-21bis', 'MiG-21Bis', 'su27', { ...unsure, alias: 'миг21 миг-21' }),
  jet('MiG-19P', 'MiG-19P', 'mig15', { ...unsure, alias: 'миг19 миг-19' }),
  jet('MiG-15bis', 'MiG-15', 'mig15', { alias: 'миг15 миг-15' }),
  jet('F-86F Sabre', 'F-86F Sabre', 'sabre', { check: true }),
  jet('L-39 Albatros', 'L-39', 'l39'),
  jet('MB-339', 'MB-339A', 'mb339', { check: true }),

  prop('P-51D / TF-51D Mustang', 'P-51D', 'p51', { alias: 'мустанг' }),
  prop('P-47D Thunderbolt', 'P-47D', 'p47'),
  prop('Spitfire LF Mk IX', 'Spitfire', 'spitfire', { alias: 'спитфайр' }),
  prop('Bf 109 K-4', 'Bf-109K', 'bf109', { alias: 'bf109 мессершмитт' }),
  prop('Fw 190 A-8', 'FW-190A8', 'fw190', { alias: 'fw190 фокке' }),
  prop('Fw 190 D-9', 'FW-190D9', 'fw190', { ...like, alias: 'fw190 фокке' }),
  prop('Mosquito FB VI', 'MosquitoFBMkVI', 'mosquito', { check: true, alias: 'москито' }),
  prop('F4U-1D Corsair', 'F4U-1D', 'p47', unsure),
  prop('I-16', 'I-16', 'yak52', { ...unsure, alias: 'и16 и-16' }),
  prop('Як-52', 'Yak-52', 'yak52', { check: true, alias: 'yak52 як52' }),

  heli('Ми-8МТВ2', 'Mi-8', 'mi8', { alias: 'mi8 ми8 hip' }),
  heli('Ми-24П', 'Mi-24', 'mi24', { alias: 'mi24 ми24 hind крокодил' }),
  heli('Ка-50', 'Ka-50', 'ka50', { alias: 'ka50 ка50 акула' }),
  heli('AH-64D Apache', 'AH-64', 'ah64', { alias: 'ah64 апач' }),
  heli('UH-1H Huey', 'UH-1H', 'uh1h', { check: true, alias: 'uh1 хьюи ирокез' }),
  heli('SA342 Gazelle', 'SA342', 'uh1h', { ...like, alias: 'газель' }),
  heli('OH-6A', 'OH-6A', 'oh6a', { check: true }),
  heli('OH-58D Kiowa', 'OH58D', 'oh6a', unsure),
  heli('CH-47F Chinook', 'CH-47Fbl1', 'mi8', unsure),
];

export const CLASSES: { label: string; template: string; kind: Kind }[] = [
  { label: 'Тяжёлый реактивный', template: 'su27', kind: 'jet' },
  { label: 'Цифровой (FBW)', template: 'fa18', kind: 'jet' },
  { label: 'Поршневой', template: 'p51', kind: 'prop' },
  { label: 'Вертолёт', template: 'mi8', kind: 'heli' },
];
