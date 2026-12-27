import { Group, Row } from '../ui';

const JF = 'JustFlyIt (Максим Савельев)';
const PROFILES = [
  ['Su-27', 'Su_27_From_JustFlyIt', JF],
  ['MiG-29', 'MiG_29_From_JustFlyIt', JF],
  ['F/A-18C', 'FA_18C_From_JustFlyIt', JF],
  ['F-5E', 'F_5E_From_JustFlyIt', JF],
  ['Ми-8', 'Mi_8_From_JustFlyIt', JF],
  ['Ми-24П', 'Mi_24_From_JustFlyIt', JF],
  ['UH-1H', 'UH_1_From_JustFlyIt', JF],
  ['Spitfire', 'Spitfire_From_JustFlyIt', JF],
  ['P-47D', 'P_47D_From_JustFlyIt', JF],
  ['F-14', 'F_14_From_FFBeast', 'FFBeast'],
  ['F-16C', 'F_16C_From_FFBeast', 'FFBeast'],
];

export function Profiles() {
  return (
    <>
      <Group note="Положите файл в папку effect_profiles рядом с FFBeast Commander.">
        {PROFILES.map(([name, file, author]) => (
          <Row key={file} title={name} detail={author} href={`./profiles/DCS_${file}.json`} download />
        ))}
      </Group>
      <Group>
        <Row title="Весь пак одним архивом" value="ZIP" href="./profiles/JustFly_FFBeast_Profiles_Pack.zip" download />
      </Group>
    </>
  );
}

export function Downloads() {
  return (
    <Group note="Официальные релизы проекта FFBeast.">
      <Row title="Flight Controls: полный пакет" detail="Прошивка, Commander, Setup · RC.25.1.4" href="https://ffbeast.github.io/assets/firmware/ffbeast-flight-controls-RC.25.1.4.Full.zip" />
      <Row title="Direct Drive Wheel: полный пакет" detail="Прошивка и Wheel Setup · RC.26.1.1" href="https://ffbeast.github.io/assets/firmware/ffbeast-wheel-RC.26.1.1.Full.zip" />
      <Row title="Документация руля" href="https://ffbeast.github.io/docs/en/wheel.html" />
    </Group>
  );
}

export function Shop() {
  return (
    <>
      <Group title="Готовые устройства">
        <Row title="FFBeast Devices" href="https://ffbeast-devices.com/" />
        <Row title="GVL224" href="https://ffbeast.gvl224.com/" />
      </Group>
      <Group title="Лицензии и чертежи" note="Оплата проходит на сайте Stripe.">
        <Row title="Flight Controls Pro" detail="Лицензия прошивки на одно устройство" href="https://buy.stripe.com/1PiaRFAUMJA5adUcnrWNXyPX" />
        <Row title="FFB Wheel Premium" detail="Лицензия прошивки руля" href="https://buy.stripe.com/1P4ox3AUMJA5adUcFstvg88p" />
        <Row title="Flight Controls DIY Bundle" detail="Чертежи DXF и модели STL" href="https://buy.stripe.com/1PianWAUMJA5adUcTSKcbpXH" />
        <Row title="Полная 3D-сборка" detail="STEP" href="https://buy.stripe.com/1PiaqJAUMJA5adUcmymHENK4" />
      </Group>
    </>
  );
}
