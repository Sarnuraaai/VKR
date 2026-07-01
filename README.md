# ЭкоВектор35

Веб-сайт для развития экологического просвещения в Вологодской области.  
Адрес: **[эковектор35.рф](https://xn--35-dlcmxczdss9i.xn--p1ai/)**

---

## Технологии

### Серверная часть
| Компонент | Версия | Назначение |
|-----------|--------|------------|
| Python | 3.12 | Язык разработки |
| Django | 5.x | Веб-фреймворк, ORM, Admin |
| Django REST Framework | 3.x | REST API |
| django-ckeditor-5 | — | Визуальный редактор статей |
| PostgreSQL | 15 | База данных |
| Gunicorn | — | WSGI-сервер |

### Клиентская часть
| Компонент | Версия | Назначение |
|-----------|--------|------------|
| React | 18 | Пользовательский интерфейс |
| TypeScript | 5.x | Типизация |
| Vite | 5.x | Сборка проекта |
| Tailwind CSS | 4.x | Адаптивные стили |
| React-Leaflet | 4.x | Интерактивная карта |
| React Router | 7.x | Маршрутизация |

### Инфраструктура
- **Nginx** — обратный прокси, раздача статики
- **Let's Encrypt** — SSL-сертификат (HTTPS)
- **Ubuntu 22.04 LTS** — операционная система сервера
- **Systemd** — управление сервисом Gunicorn

---

## Структура проекта

```
ecovector35/          # Django-проект (бэкенд)
├── config/           # Настройки и основные URL
│   ├── settings.py
│   └── urls.py
└── api/              # Приложение с бизнес-логикой
    ├── models.py     # Модели данных
    ├── serializers.py
    ├── views.py      # API-представления
    ├── urls.py
    └── admin.py      # Настройки Admin-панели

ecovector35-frontend/ # React-приложение (фронтенд)
└── src/
    ├── api/
    │   └── api.ts    # Клиент для REST API
    ├── hooks/
    │   └── useFetch.ts
    └── app/
        ├── App.tsx
        ├── components/
        │   └── Layout.tsx
        └── pages/
            ├── Home.tsx
            ├── Articles.tsx
            ├── ArticleDetail.tsx
            ├── EcoLaws.tsx
            ├── Map.tsx
            ├── Volunteering.tsx
            └── Feedback.tsx
```

---

## Модели данных

| Модель | Назначение |
|--------|------------|
| `Article` | Статьи с HTML-содержимым и обложкой |
| `EcoLaw` | Законы с типом `federal` / `regional` |
| `MapMarker` | Точки карты с координатами и типом |
| `VolunteerEvent` | Волонтёрские мероприятия |
| `FeedbackRequest` | Заявки обратной связи |
| `SiteSettings` | Контактные данные подвала |

---

## API

Все эндпоинты доступны по префиксу `/api/`:

| Метод | URL | Описание |
|-------|-----|----------|
| GET | `/articles/` | Список статей |
| GET | `/articles/<id>/` | Детальная статья |
| GET | `/laws/` | Список законов |
| GET | `/map-markers/` | Точки карты |
| GET | `/volunteer-events/` | Мероприятия |
| GET | `/recent-activity/` | Последние обновления |
| POST | `/feedback/` | Отправка заявки |
| GET | `/settings/` | Настройки подвала |
