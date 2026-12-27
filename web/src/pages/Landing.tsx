import { useRef, useState, type PointerEvent } from 'react';
import { AIRCRAFT } from '../aircraft';
import { Group, Row } from '../ui';

const RELEASES = 'https://github.com/mercooler666/Aptimizer/releases/latest';

// Ручку можно отклонить: чем дальше, тем «тяжелее», а после отпускания пружина возвращает её в центр.
function Stick() {
  const start = useRef<number | null>(null);
  const [angle, setAngle] = useState(0);
  const [held, setHeld] = useState(false);

  const release = () => {
    start.current = null;
    setHeld(false);
    setAngle(0);
  };

  return (
    <div
      className="stick"
      onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
        start.current = e.clientX;
        setHeld(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (start.current !== null) setAngle(11 * Math.tanh((e.clientX - start.current) / 180));
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <img src="./assets/landing/base.webp" alt="Джойстик FFBeast: алюминиевая база с двумя моторами и ручкой" width="446" height="948" draggable={false} />
      <img
        src="./assets/landing/stick.webp"
        alt=""
        width="446"
        height="948"
        draggable={false}
        className={held ? 'grip held' : 'grip'}
        style={{ transform: `rotate(${angle}deg)` }}
      />
    </div>
  );
}

export function Landing() {
  return (
    <div className="landing">
      <nav className="top">
        <div>
          <strong>FFBeast</strong>
          <a href="#/profiles">Профили</a>
          <a href="#/downloads">Прошивки</a>
          <a href="#/shop">Магазин</a>
          <a href="#/generator" className="cta">Создать профиль</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-text">
          <h1>Самолёт в вашей руке.</h1>
          <p>FFBeast передаёт усилия на ручке и педалях. Профиль под ваш самолёт готов за три шага.</p>
          <div className="actions">
            <a className="btn" href="#/generator">Создать профиль</a>
            <a className="more" href="#/downloads">Скачать прошивку</a>
          </div>
          <button type="button" className="promo" onClick={() => document.getElementById('aptimizer')?.scrollIntoView({ behavior: 'smooth' })}>
            <img src="./assets/images/aptimizer.png" alt="" width="44" height="44" />
            <span><b>Aptimizer для DCS World</b>Менеджер модов и оптимизации ›</span>
          </button>
        </div>
        <figure>
          <Stick />
          <figcaption>Потяните за ручку</figcaption>
        </figure>
      </header>

      <section className="band light">
        <h2>Три шага до вылета.</h2>
        <p className="sub">В списке {AIRCRAFT.length} самолётов и вертолётов. За основу берутся профили, сохранённые в FFBeast Commander.</p>
        <ol className="steps3">
          <li><b>Самолёт</b><span>От Hornet и Фланкера до Мустанга и Ми-8.</span></li>
          <li><b>Ощущения</b><span>Реализм, мягкий режим для долгих вылетов или лёгкий пилотажный.</span></li>
          <li><b>Файл</b><span>Положите его в папку effect_profiles и выберите в Commander.</span></li>
        </ol>
        <a className="btn" href="#/generator">Выбрать самолёт</a>
      </section>

      <section className="band dark">
        <h2>Металл и два мотора.</h2>
        <p className="sub">Открытый проект: соберите базу сами или закажите готовую.</p>
        <div className="tiles">
          <a className="tile" href="#/shop">
            <img src="./assets/landing/metal.webp" alt="База FFBeast из алюминия крупным планом" width="1400" height="1400" loading="lazy" />
            <span><b>Готовая база</b>Магазины и лицензии</span>
          </a>
          <a className="tile" href="#/calculator">
            <img src="./assets/landing/parts.webp" alt="Набор деталей для самостоятельной сборки" width="960" height="720" loading="lazy" />
            <span><b>Своими руками</b>Посчитать смету</span>
          </a>
        </div>
      </section>

      <section className="band light" id="aptimizer">
        <h2>Aptimizer. Моды и оптимизация.</h2>
        <p className="sub">Менеджер модов и оптимизации DCS World. Бесплатно скачивается с GitHub, работает на Windows и удобен в VR.</p>
        <img className="shot" src="./assets/landing/aptimizer.webp" alt="Главный экран Aptimizer с приложениями и виджетами" width="1146" height="870" loading="lazy" />
        <ul className="features">
          <li><b>Чистка</b>Кэши шейдеров и то, что съедает FPS.</li>
          <li><b>Моды</b>Установка, включение и удаление.</li>
          <li><b>Ремонт</b>Проверка целостности DCS с резервной копией.</li>
          <li><b>Графика</b>Пресеты и замена DLSS, FSR, XeSS.</li>
          <li><b>Управление</b>Бэкап привязок и настройки камеры.</li>
          <li><b>Мониторинг</b>Процессор, видеокарта и память.</li>
        </ul>
        <div className="actions">
          <a className="btn" href={RELEASES} target="_blank" rel="noreferrer">Скачать Aptimizer</a>
          <a className="more" href="https://github.com/mercooler666/Aptimizer" target="_blank" rel="noreferrer">Подробнее на GitHub</a>
        </div>
      </section>

      <section className="links">
        <Group title="Сообщество">
          <Row title="Telegram: FAQ FFB" href="https://t.me/FAQFFB" />
          <Row title="Telegram автора" value="@aldo_apache_7734" href="https://t.me/aldo_apache_7734" />
          <Row title="Discord FFBeast" href="https://discord.gg/5ZKD46zQSU" />
          <Row title="Документация FFBeast" href="https://ffbeast.github.io/docs/en/joystick.html" />
          <Row title="GitHub FFBeast" href="https://github.com/ffbeast" />
          <Row title="Почта FFBeast Devices" href="mailto:ffbeast.devices@gmail.com" />
        </Group>
      </section>
    </div>
  );
}
