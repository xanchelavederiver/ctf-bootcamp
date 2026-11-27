# Введение в CTF — материалы мини-курса

Исходные материалы вводного мини-курса по соревнованиям CTF:

| Каталог | Содержимое |
|---|---|
| [`project/lectures`](project/lectures/README.md) | лекционные слайды (Slidev Markdown → HTML, PDF, PPTX) и материалы к ним |
| [`project/tasks`](project/tasks/README.md) | демонстрационные задания по категориям; коллекция `lecture-1` — короткий CTF вводной лекции |
| `public/` | результаты сборки: слайды, архивы заданий, комплект студентов (в Git не входит) |

Первая лекция `01-intro` и её короткий CTF (6 заданий: web, crypto, forensics, stego,
reverse, pwn) лежат в `project/lectures/01-intro/` и `project/tasks/lecture-1/`.

## Быстрый старт

```sh
make setup                               # зависимости сборки слайдов и Chromium
make lectures                            # public/lectures/<id>/, *.pdf, *.pptx
make lecture-dev LECTURE=01-intro        # предпросмотр Slidev с автообновлением
make lecture-dev LECTURE=01-intro HOST=0.0.0.0 PORT=3031
make task-new TASK=crypto/xor-intro      # новое задание из шаблона
make tasks-check                         # проверка заданий
make tasks-verify                        # поднять сервисы и сверить решения со всеми флагами
make help                                # все команды
```

Короткий CTF лекции (нужен Docker):

```sh
make lecture-up LECTURE=01-intro         # боевой стенд (флаги из flags.real.env)
make lecture-export LECTURE=01-intro     # комплект для студентов: public/export/01-intro/ (PDF, -tasks.zip, -writeups.zip)
```

Требования: GNU Make, Node.js 20.19+, Python 3 с PyYAML (инструменты заданий),
Docker (задания с сервисами, verify, короткий CTF). Chromium для экспорта слайдов
устанавливается вместе с Node.js-зависимостями. Задания рассчитаны на x86-64 Linux
(или Windows + WSL2).
