import { Group, Row } from '../ui';

const RELEASES = 'https://github.com/mercooler666/Aptimizer/releases/latest';

const APTIMIZER = [
  'Чистит кэши шейдеров и находит, что съедает FPS',
  'Ставит, включает и удаляет моды',
  'Проверяет целостность и чинит DCS с резервной копией',
  'Пресеты графики, замена DLSS / FSR / XeSS',
  'Бэкап управления и настройки камеры, удобен для VR',
];

export function Home() {
  return (
    <>
      <p className="lead">Профиль для FFB-джойстика и педалей за три шага.</p>
      <a className="button" href="#/generator">Создать профиль</a>

      <section className="group">
        <h2>Мой лаунчер</h2>
        <div className="card app">
          <div className="app-head">
            <img src="./assets/images/aptimizer.png" alt="" width="64" height="64" />
            <div>
              <strong>Aptimizer</strong>
              <small>Лаунчер и оптимизатор DCS World для Windows</small>
            </div>
            <a className="pill" href={RELEASES} target="_blank" rel="noreferrer">Скачать</a>
          </div>
          <ul>{APTIMIZER.map((line) => <li key={line}>{line}</li>)}</ul>
          <Row title="Подробнее на GitHub" href="https://github.com/mercooler666/Aptimizer" />
        </div>
      </section>

      <Group>
        <Row icon="≡" color="#007aff" title="Готовые профили" href="#/profiles" />
        <Row icon="↓" color="#34c759" title="Прошивки и программы" href="#/downloads" />
        <Row icon="$" color="#ff9500" title="Магазин и лицензии" href="#/shop" />
        <Row icon="∑" color="#8e8e93" title="Калькулятор базы" href="#/calculator" />
      </Group>

      <Group title="Сообщество">
        <Row title="Telegram: FAQ FFB" href="https://t.me/FAQFFB" />
        <Row title="Telegram автора" value="@aldo_apache_7734" href="https://t.me/aldo_apache_7734" />
        <Row title="Discord FFBeast" href="https://discord.gg/5ZKD46zQSU" />
        <Row title="Документация FFBeast" href="https://ffbeast.github.io/docs/en/joystick.html" />
        <Row title="GitHub FFBeast" href="https://github.com/ffbeast" />
        <Row title="Почта FFBeast Devices" href="mailto:ffbeast.devices@gmail.com" />
      </Group>
    </>
  );
}
