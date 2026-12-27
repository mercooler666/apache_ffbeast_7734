# ✈️ FFBeast Force Feedback Ecosystem

> **Личный pet-проект и веб-конфигуратор профилей для джойстиков и педалей FFBeast**  
> *Автор: Aldo_Apache_7734*

[![Live Website](https://img.shields.io/badge/Сайт-Открыть%20онлайн-emerald?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mercooler666.github.io/apache_ffbeast_7734/)
[![Telegram Channel](https://img.shields.io/badge/Telegram-@aldo__apache__7734-blue?style=for-the-badge&logo=telegram)](https://t.me/aldo_apache_7734)
[![FAQ FFB Channel](https://img.shields.io/badge/Telegram-FAQ%20FFB-2CA5E0?style=for-the-badge&logo=telegram)](https://t.me/FAQFFB)

---

## 🎯 О проекте

Это мой личный **pet-проект**, который я создал потому, что **хотел комфорта и правильного управления в DCS World и War Thunder**. 

Мне надоело каждый раз вручную настраивать кривые, демпферы и шейкеры в FFBeast Commander для каждого модуля. Здесь готовый профиль получается за три шага.

Сайт доступен онлайн: **[https://mercooler666.github.io/apache_ffbeast_7734/](https://mercooler666.github.io/apache_ffbeast_7734/)**

---

## 🕹️ Как использовать

1. Откройте [генератор профилей](https://mercooler666.github.io/apache_ffbeast_7734/#/generator).
2. Выберите самолёт.
3. Выберите ощущения: **Реализм**, **Мягкий** или **Пилотаж**.
4. Нажмите **Скачать профиль** и положите файл в папку `effect_profiles` рядом с FFBeast Commander.
5. Перезапустите Commander и выберите профиль. С галочкой «Enable automatic profile activation» он включается сам.

Игра, отдельные эффекты и имя `Flight module` меняются в разделе «Тонкая настройка».

## ⚙️ Как работает генератор

Профиль не собирается с нуля. Основа — файл, сохранённый самим FFBeast Commander (`web/public/templates`).
В нём меняются только проценты силы, демпфер, вибрации, толчки и метаданные.
`Flight module` совпадает с именем, которое отправляет экспорт FFBeast для DCS, поэтому работает автовыбор.

Если для самолёта нет своего профиля, берётся профиль похожего, и сайт пишет об этом.

```text
python tools/build_templates.py <папка effect_profiles>   # пересобрать основы
python tools/build_images.py <скриншот Aptimizer>        # картинки лендинга
node tools/check_profiles.ts                              # проверить все самолёты и режимы
cd web && npm run build
```

## 🚀 Aptimizer

[Менеджер модов и оптимизации DCS World](https://github.com/mercooler666/Aptimizer/releases/latest) того же автора.

---

### Контакты и сообщество
* Авторский Telegram-канал: [@aldo_apache_7734](https://t.me/aldo_apache_7734)
* База знаний и сообщество FFB: [FAQ FFB](https://t.me/FAQFFB)
* Оригинальный проект базы FFBeast: [ffbeast.github.io](https://ffbeast.github.io/) | [ffbeast.gvl224.com](https://ffbeast.gvl224.com/)
