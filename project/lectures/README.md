# Лекции

Слайды пишутся в [Slidev Markdown](https://sli.dev/) и собираются в HTML, PDF и PPTX.

```
project/lectures/
├── _template/slides.md      образец колоды и Vue-компонентов
├── <NN-имя>/
│   ├── slides.md            слайды лекции
│   └── assets/              изображения, транскрипты и исходники лекции
├── theme/                   оформление и общие Vue-компоненты
└── scripts/build.mjs        сборка и экспорт
```

## Сборка

Требуется Node.js 20.19+. Команды выполняются из корня репозитория:

```sh
make setup                        # один раз: зависимости и Chromium
make lecture-new LECTURE=01-intro # новая лекция из образца
make lectures                     # все лекции: HTML, PDF и PPTX
make lectures LECTURE=01-intro    # одна лекция во всех форматах
make lectures-html LECTURE=01-intro
make lectures-pdf LECTURE=01-intro
make lectures-pptx LECTURE=01-intro
make lecture-dev LECTURE=01-intro # предпросмотр с автообновлением
make lectures LECTURE=_template   # собрать образец
```

Для предпросмотра на другом адресе или порту задайте `HOST` и `PORT`:

```sh
make lecture-dev LECTURE=01-intro HOST=0.0.0.0 PORT=3031
```

Результат:

- `public/lectures/<id>/index.html` — размещаемая версия со встроенными заметками
  докладчика и режимом презентера;
- `public/lectures/<id>.pdf` — PDF с оглавлением;
- `public/lectures/<id>.pptx` — каждый слайд как изображение.

Каталог `public/` в Git не входит. PDF и PPTX не содержат заметок докладчика;
студенческий PDF собирает и `make lecture-export`. Шрифты Inter и JetBrains Mono
подключаются локально, сеть во время сборки не нужна.

Chromium устанавливается через Playwright командой `make setup`. Системный браузер
выбирается автоматически, если найден; путь можно задать явно:
`CHROME_PATH=/path/to/chrome make lectures`.

## Оформление слайдов

Все приёмы показаны в `_template/slides.md`; полноценная структура лекционной колоды — в
`01-intro/slides.md`. Слайды содержат один проверяемый тезис; подробное объяснение
переносится в заметки докладчика. Лекция начинается с титульного слайда и плана, делится
на нумерованные разделы и части и завершается слайдами «Источники». Перед каждой частью
повторяется `SectionTOC` с выделением текущего пункта. Кратко:

| Приём | Запись |
|---|---|
| Разделитель слайдов | строка `---` |
| Титульный слайд | `layout: cover` в первом frontmatter |
| Источники / плотный слайд | `class: sources` / `class: dense` во frontmatter слайда |
| Ссылка на слайде | `[название](https://example.org)` — кликабельна в PDF |
| Ссылка в «Источниках» | `<https://example.org>` — URL показан полностью |
| Заметки докладчика | HTML-комментарий в конце слайда |
| Транскрипт терминала | `<TerminalCapture>` из `assets/captures/` или `content`; выноски — `<TCallout>` |
| Фрагмент исходного кода | `<CodeSnippet>` из `assets/snippets/` или `code`; дословная выдержка с исходными номерами строк |
| Сноски на содержательном слайде | `<Refs ids="…" />`; идентификаторы и порядок — в `sources.json` |
| Слайд «Источники» | `<SourcesList />`; диапазоны — `from`/`to`, страницы — `routeAlias: refs`, `refs2`, … |
| Две колонки | `<div class="cols">` с двумя вложенными `<div>` (варианты `c-2-3`, `c-3-2`) |
| Примечание / ограничение | `<div class="note">`, `<div class="warn">` |
| Определение, ключевой тезис | цитата `>` |

В `theme/components/` доступны `TerminalCapture`, `CodeSnippet`, `BlockFlow`,
`FieldRecord`, `Timeline`, `InfoCard`, `Refs` и другие компоненты, перенесённые из
проекта `ossec-course`. Их применение описано в [`theme/README.md`](theme/README.md),
а основные примеры включены в шаблон лекции.

Текст, не поместившийся на слайде, может быть обрезан без предупреждения — после
правок просматривайте собранный PDF.
