КОТОМАГИЯ — HTML-версия + приложение + APK
==========================================

В архиве: index.html, manifest.webmanifest, sw.js, icon-192.png,
icon-512.png, icon-maskable-512.png, README.txt

1) HTML: открой index.html двойным кликом — играется офлайн.
   «БЫСТРЫЙ ВХОД» создаёт локального кота и пускает в игру сразу.

2) ПРИЛОЖЕНИЕ НА ТЕЛЕФОН:
   github.com → New repository → kotomagia → Public → Create
   «uploading an existing file» → все файлы архива → Commit
   Settings → Pages → Deploy from a branch → main → / (root) → Save
   Ссылка https://НИК.github.io/kotomagia/ → Chrome на телефоне → «Установить».
   iPhone: Safari → Поделиться → На экран «Домой».

3) APK: https://www.pwabuilder.com → вставь ссылку → Package For Stores →
   Android → Generate → скачай подписанный .apk и установи на телефон.

СЕТЬ
   Аккаунты и бои — Supabase. Если таблица не создана, SQL Editor → Run:
     create table if not exists accounts (
       name text primary key, pw text not null,
       xp int default 0, level int default 1,
       fighters jsonb default '{}', updated_at timestamptz default now()
     );
     alter table accounts disable row level security;
     grant usage on schema public to anon, authenticated;
     grant all on public.accounts to anon, authenticated;

УПРАВЛЕНИЕ
   ПК: WASD/стрелки, мышь — прицел, P — пауза, M — звук, F — весь экран
   Телефон: левая половина — стик движения, правая — стик прицела
   Шапка лобби с опытом и кнопкой выхода закреплена сверху и не уезжает.
