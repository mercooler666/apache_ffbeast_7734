import { useEffect, useState } from 'react';
import { Landing } from './pages/Landing';
import { Generator } from './pages/Generator';
import { Profiles, Downloads, Shop } from './pages/Lists';
import { Calculator } from './pages/Calculator';

const PAGES = {
  '': { title: 'FFBeast', view: Landing },
  generator: { title: 'Новый профиль', view: Generator },
  profiles: { title: 'Готовые профили', view: Profiles },
  downloads: { title: 'Прошивки и программы', view: Downloads },
  shop: { title: 'Магазин и лицензии', view: Shop },
  calculator: { title: 'Калькулятор базы', view: Calculator },
};

const current = () => {
  const key = window.location.hash.replace(/^#\/?/, '');
  return (key in PAGES ? key : '') as keyof typeof PAGES;
};

export function App() {
  const [page, setPage] = useState(current);
  useEffect(() => {
    const onChange = () => {
      setPage(current());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const { title, view: View } = PAGES[page];
  const footer = (
    <footer>
      Проект <a href="https://t.me/aldo_apache_7734" target="_blank" rel="noreferrer">Aldo_Apache_7734</a>
    </footer>
  );
  if (!page) return <><View />{footer}</>;
  return (
    <>
      <header className="bar">
        <div><a href="#/" className="back">‹ Главная</a></div>
      </header>
      <main>
        <h1>{title}</h1>
        <View />
      </main>
      {footer}
    </>
  );
}
