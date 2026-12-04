КОТОМАГИЯ — HTML + приложение + APK (сборка 2026-12-05-direct)
=====================================================

1) HTML: открой index.html двойным кликом. «БЫСТРЫЙ ВХОД» пускает в игру сразу.

2) ПРИЛОЖЕНИЕ: github.com → репозиторий → Upload files → все файлы архива → Commit.
   Settings → Pages → Deploy from a branch → main → / (root) → Save.
   Ссылка https://НИК.github.io/РЕПО/ → Chrome на телефоне → «Установить».

3) APK: pwabuilder.com → вставь ссылку → Package For Stores → Android → Generate.

ВАЖНО ЕСЛИ ТЕЛЕФОН ПОКАЗЫВАЕТ СТАРОЕ
   В лобби игры нажми «СБРОСИТЬ КЭШ И ОБНОВИТЬ».
   Блок связи показывает: ИНТЕРНЕТ / СЕРВЕР / БОИ ОНЛАЙН / БИБЛИОТЕКА / СБОРКА.
   Номер сборки на телефоне и на ПК должен совпадать.

СЕТЬ
   Аккаунты ходят в Supabase напрямую через fetch — без CDN и библиотек.
   Библиотека нужна только для онлайн-боёв; не загрузилась — бой идёт с ботами.
   Если «СЕРВЕР: НЕТ ОТВЕТА» только на телефоне — оператор режет supabase.co,
   переключись на Wi-Fi. Если «БОИ ОНЛАЙН: НЕДОСТУПНЫ» — режется WebSocket.

   SQL для Supabase (один раз):
     create table if not exists accounts (
       name text primary key, pw text not null,
       xp int default 0, level int default 1,
       fighters jsonb default '{}', updated_at timestamptz default now()
     );
     alter table accounts disable row level security;
     grant usage on schema public to anon, authenticated;
     grant all on public.accounts to anon, authenticated;
