# Dziennik energii

Godzinowy dziennik energii do pacingu (CFS/ME). Działa jako aplikacja na iPhonie (PWA), offline.
Wszystkie dane są tylko w pamięci przeglądarki na urządzeniu (IndexedDB); repozytorium zawiera wyłącznie kod.

Instalacja: otwórz stronę w Safari → Udostępnij → „Do ekranu początkowego”.

Format eksportu JSON: `schema: pacing-cfs/1`, tablice `hours` i `days`, pole `ext` na dane zewnętrzne (Ultrahuman, Apple Health).

## Przypomnienia (push)

`.github/workflows/remind.yml` co godzinę wysyła powiadomienie „Jak energia?” (godziny w zmiennych repo `REMIND_FROM`/`REMIND_TO`, domyślnie 9–22 czasu warszawskiego).
Sekrety: `VAPID_PUBLIC`, `VAPID_PRIVATE`, `PUSH_SUB` (kod z przycisku „Włącz powiadomienia” w zakładce Dane; można wkleić tablicę kilku).

## Hasło

`index.html` w repozytorium jest zaszyfrowany (AES-256-GCM, klucz z hasła przez PBKDF2-SHA256, 600 000 iteracji).
Bez hasła strona jest pusta. Po pierwszym odblokowaniu urządzenie pamięta klucz, więc hasło wpisuje się raz na urządzenie
(na iPhonie osobno w Safari i w aplikacji z ekranu początkowego). Dane nadal są tylko lokalnie na urządzeniu.
