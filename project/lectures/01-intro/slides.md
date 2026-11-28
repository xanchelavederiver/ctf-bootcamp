---
theme: default
addons: [./theme]
title: Введение в CTF
author: Мини-курс «Введение в CTF»
htmlAttrs:
  lang: ru
layout: cover
colorSchema: light
canvasWidth: 1280
aspectRatio: 16/9
transition: slide-left
duration: 30min
mdc: true
selectable: true
fonts:
  sans: Inter
  mono: JetBrains Mono
  provider: none
defaults:
  class: lecture-intro
---

# Лекция 1

## Введение в CTF: формат, навыки и первые шаги

Мини-курс «Введение в CTF»
Лектор · организация · 2026

<!--
30 минут. Основная мысль: CTF даёт разрешённую задачу и быструю проверку результата,
а для старта достаточно небольшой среды и нескольких понятных ресурсов. Слайды 20–22 —
краткий справочник ссылок, их не нужно пересказывать полностью.
-->

---

# До массовых CTF практика начиналась с текстов и собственного стенда

<div class="grid grid-cols-2 gap-4 mt-3">
<div>

<InfoCard icon="info" head="Статьи и первоисточники">

**Phrack**, описания уязвимостей, документация и исходный код объясняли механизм,
но не предлагали готового учебного маршрута.

</InfoCard>

</div>
<div>

<InfoCard icon="users" head="Рассылки и сообщества">

В **Bugtraq** и на форумах исследователи публиковали находки, обсуждали эксперименты
и учились на работе друг друга.

</InfoCard>

</div>
<div>

<InfoCard icon="terminal" head="Домашняя лаборатория">

Учащийся сам устанавливал уязвимую версию программы, настраивал сеть и придумывал,
как проверить результат и повторить эксперимент.

</InfoCard>

</div>
<div>

<InfoCard icon="warning" head="Что было труднее" fill="amber">

Не было единой цели и быстрой проверки: прочитать статью или запустить чужой эксплойт
ещё не означало сформировать самостоятельный навык.

</InfoCard>

</div>
</div>

<BlockFlow
  :blocks="[
    { head: 'Публикация', sub: 'идея и механизм' },
    { head: 'Свой стенд', fill: 'dark', sub: 'воспроизведение' },
    { head: 'Наблюдение', fill: 'accent', sub: 'собственный вывод' },
  ]"
  :arrows="['настраиваем', 'проверяем']"
  size="0.9em"
/>

<Refs ids="phrack bugtraq webgoat" />

<!--
Практика существовала и до широкого распространения CTF, но требовала больше организационной
работы. CTF сохранил исследовательский подход и добавил понятную цель, правила и проверку флага.
-->

---

# Уязвимые среды объединили цель, инструменты и упражнения

<div class="grid grid-cols-2 gap-4 mt-2">
<div class="image-card">
<img src="./assets/images/damn-vulnerable-linux.jpg" class="history-shot" />
<div class="caption"><b>Damn Vulnerable Linux</b><br/>Live CD или ВМ с упражнениями по web,
reverse и переполнениям буфера.</div>
</div>
<div class="image-card">
<img src="./assets/images/backtrack-5-r1.png" class="history-shot" />
<div class="caption"><b>BackTrack</b><br/>Инструменты для анализа сетей и приложений, reverse
и forensics в одном дистрибутиве.</div>
</div>
</div>

<div class="grid grid-cols-2 gap-4 mt-4">
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10">
<b>Уязвимая цель.</b> DVL и OWASP WebGoat позволяли безопасно повторять атаку
на заранее подготовленном учебном объекте.
</div>
<div class="p-3 border-l-4 border-sky-500 bg-sky-500/10">
<b>Готовый инструментарий.</b> BackTrack освобождал время для самого исследования,
а не для поиска и установки каждой утилиты.
</div>
</div>

<Refs ids="dvl dvl-image kali-history backtrack-image webgoat" />

<!--
DVL показывает линию учебных целей, BackTrack — линию готовых инструментов. Современные
виртуальные машины, контейнеры и онлайн-лаборатории объединяют обе идеи.
-->

---

# Флаг подтверждает, что задача решена

**Capture the Flag (CTF)** — соревнование по практической информационной безопасности.
Результат решения — **флаг (flag)**, строка согласованного формата.

<BlockFlow
  :blocks="[
    { head: 'Файл или сервис', sub: 'разрешённая учебная цель' },
    { head: 'Гипотеза', fill: 'dark', sub: 'анализ и эксперимент' },
    { head: 'Флаг', fill: 'accent', q: 'BootCTF{...}' },
    { head: 'Жюри', fill: 'green', sub: 'принят или отклонён' },
  ]"
  :arrows="['исследуем', 'извлекаем', 'отправляем']"
  size="0.95em"
/>

<div class="grid grid-cols-3 gap-4 mt-5">
<div class="p-3 border-l-4 border-sky-500 bg-sky-500/10"><b>Цель ограничена.</b><br/>
Атакуем только файлы и сервисы, указанные в правилах.</div>
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10"><b>Ответ проверяется.</b><br/>
Не нужно угадывать, достаточно ли найдено: жюри подтверждает флаг.</div>
<div class="p-3 border-l-4 border-amber-500 bg-amber-500/10"><b>Разбор закрепляет навык.</b><br/>
Короткая запись гипотез и команд помогает повторить решение позже.</div>
</div>

<Refs ids="ctf101 course-tasks" />

<!--
Флаг — учебное доказательство, а не пароль от реальной системы. После сдачи полезно записать,
какое наблюдение привело к решению и как повторить ключевой шаг.
-->

---

# CTF вырос из DEF CON и университетских команд

<div class="grid grid-cols-[1fr_1.2fr] gap-5 mt-3 items-start">
<div>
<h3>Мировая история</h3>
<div class="history-list">
<div><span>1996</span><b>DEF CON 4</b><small>CTF оформлен как соревнование с судейством и очками.</small></div>
<div><span>2002</span><b>Собственные сервисы</b><small>В DEF CON CTF закрепляется модель атаки чужих и защиты своих сервисов.</small></div>
<div><span>2010-е</span><b>Онлайн Jeopardy</b><small>Регулярные открытые отборы, архивы задач, разборы и рейтинги команд.</small></div>
</div>
</div>
<div>
<h3>Россия</h3>
<div class="history-list russian">
<div><span>2005</span><b>HackerDom</b><small>Команда появилась на матмехе Уральского государственного университета.</small></div>
<div><span>2008</span><b>RuCTF</b><small>Первые открытые российские межвузовские CTF в Екатеринбурге.</small></div>
<div><span>2011</span><b>Positive Hack Days</b><small>Практический форум объединил доклады, соревнования и сообщество.</small></div>
<div><span>2013</span><b>VolgaCTF Quals</b><small>Соревнование представлено в международном архиве CTFtime.</small></div>
<div><span>2017</span><b>Кубок CTF России</b><small>Всероссийский турнир школьных и студенческих команд.</small></div>
</div>
</div>
</div>

<div class="mt-4 p-3 border-l-4 border-teal-500 bg-teal-500/10">
Архивы прошлых игр, открытые задания и разборы позволяют учиться вне соревнования.
</div>

<Refs ids="defcon-history ctftime-about ctftime-upcoming ructf-2008 hackerdom phdays volgactf-2013 ctfcup ctfcup-history" />

<!--
Мировая ветвь показывает развитие правил и инфраструктуры, российская — роль университетских
команд и открытых площадок. Сегодня материалы многих прошлых соревнований доступны для самостоятельной работы.
-->

---

# Jeopardy: выбираем задачи и получаем очки за флаги

<BlockFlow
  :blocks="[
    { head: 'Доска заданий', sub: 'категория · сложность · стоимость' },
    { head: 'Задача', fill: 'dark', sub: 'файл или отдельный сервис' },
    { head: 'Флаг', fill: 'accent', q: 'flag{...}' },
    { head: 'Очки', fill: 'green', sub: 'личный или командный зачёт' },
  ]"
  :arrows="['выбираем', 'решаем', 'сдаём']"
  size="0.88em"
/>

<div class="grid grid-cols-2 gap-5 mt-4 items-start">
<div>
<div class="score-chart">
<div class="score-line"><span>0 решений</span><div style="width:100%"></div><b>500</b></div>
<div class="score-line"><span>15 решений</span><div style="width:58%"></div><b>350</b></div>
<div class="score-line"><span>40 решений</span><div style="width:30%"></div><b>250</b></div>
</div>
<div class="caption mt-2">Пример динамической стоимости: чем больше команд решило задачу,
тем ниже её текущая цена. Организатор задаёт конкретную формулу.</div>
</div>
<div class="text-base">
<b>Почему удобно начинать здесь</b>
<ul>
<li>порядок задач обычно свободен;</li>
<li>можно попробовать несколько категорий;</li>
<li>не нужен собственный игровой сервер;</li>
<li>прошлые задачи часто доступны с разборами.</li>
</ul>
</div>
</div>

<Refs ids="ctf101 ctfd-dynamic course-tasks" />

<!--
Наш практикум использует Jeopardy. Для новичка полезно чередовать доступную задачу,
которая даёт первый успех, и более содержательную задачу, которая добавляет новый приём.
-->

---

# Attack–Defense: атакуем чужие сервисы и поддерживаем свой

<div class="ad-diagram mt-2">
  <div class="ad-team">
    <div class="ad-title">Команда A</div>
    <div class="ad-box">Vulnbox A<br/><small>уязвимые сервисы</small></div>
    <div class="ad-actions">анализ · патчи · эксплойты</div>
  </div>
  <div class="ad-center">
    <div class="ad-box ad-jury">Проверяющая система<br/><small>кладёт флаги · эмулирует пользователей · считает очки</small></div>
    <div class="ad-round">раунд → статусы и очки → следующий раунд</div>
  </div>
  <div class="ad-team">
    <div class="ad-title">Команда B</div>
    <div class="ad-box">Vulnbox B<br/><small>тот же набор сервисов</small></div>
    <div class="ad-actions">анализ · патчи · эксплойты</div>
  </div>
</div>

<div class="grid grid-cols-3 gap-4 mt-4">
<div class="p-3 border-l-4 border-red-500 bg-red-500/10"><b>Атака.</b> Найти уязвимость,
автоматизировать получение чужих флагов и сдать их жюри.</div>
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10"><b>Защита.</b> Исправить сервис,
сохранив его функции и данные пользователей.</div>
<div class="p-3 border-l-4 border-sky-500 bg-sky-500/10"><b>SLA.</b> Поддерживать доступность:
сломанный сервис теряет очки даже без атаки.</div>
</div>

<div class="mt-4 p-3 border-l-4 border-amber-500 bg-amber-500/10">
В команде одновременно нужны инфраструктура, анализ кода, разработка эксплойтов,
проверка патчей и координация версий.
</div>

<Refs ids="ructf-rules ctfnews-ad" />

<!--
Один и тот же недостаток есть у всех команд. Найденную уязвимость нужно закрыть у себя
и автоматизировать против соперников, а после каждого патча проверить обычный пользовательский сценарий.
-->

---

# Категория показывает, с каким объектом мы работаем

<div class="t-table category-table mt-2">

| Категория | Что дано | Основная задача | Первые инструменты |
|---|---|---|---|
| `web` | сайт, API, исходный код | найти ошибку логики, доступа или внедрения | DevTools, `curl`, Burp Suite |
| `crypto` | шифротекст, схема, оракул | найти слабость схемы или её применения | Python, SageMath, CyberChef |
| `forensics` | трафик, диск, память, журналы | восстановить события и извлечь артефакты | Wireshark, Volatility, Autopsy |
| `stego` | изображение, звук, контейнер | обнаружить скрытый канал | ExifTool, zsteg, binwalk |
| `reverse` | программа без исходного кода | восстановить алгоритм или проверку | strings, Ghidra, GDB |
| `pwn` | исполняемый файл или сервис | изменить путь исполнения программы | GDB, pwntools, checksec |

</div>

<div class="grid grid-cols-2 gap-4 mt-4">
<div class="p-3 border-l-4 border-sky-500 bg-sky-500/10"><b>Ещё встречаются:</b>
<code>osint</code>, <code>misc</code>, <code>hardware</code>, <code>mobile</code> и <code>AI</code>.</div>
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10"><b>Категории пересекаются:</b>
reverse может перейти в pwn, stego — в forensics, а web — в crypto.</div>
</div>

<Refs ids="ctf101 cylab-primer course-tasks" />

<!--
Категория помогает выбрать учебные материалы и первый инструмент, но не описывает всё решение.
В практикуме представлены шесть основных строк таблицы.
-->

---

# CTFtime помогает найти соревнование и изучить прошлые игры

<div class="grid grid-cols-[1.45fr_1fr] gap-4 items-start">
<div>
<img src="./assets/images/ctftime.png" class="web-shot ctftime-shot" />
<div class="caption mt-1">CTFtime · Upcoming: расписание, формат и ограничения участия.</div>
</div>
<div class="text-base space-y-3">
<div><span class="co-ball">1</span> <b>Upcoming / Calendar</b><br/><small>даты в UTC, длительность и регистрация.</small></div>
<div><span class="co-ball">2</span> <b>Format / Restrictions</b><br/><small>Jeopardy или другой формат; открытая или закрытая игра.</small></div>
<div><span class="co-ball">3</span> <b>Weight</b><br/><small>вес в рейтинге, а не показатель сложности для новичка.</small></div>
<div><span class="co-ball">4</span> <b>Archive / Teams</b><br/><small>прошлые события, результаты и ссылки на материалы.</small></div>
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10 mt-4">
<b>Для первой игры:</b> открытый онлайн Jeopardy на 12–24 часа и команда из 2–4 человек.
</div>
</div>
</div>

<Refs ids="ctftime-about ctftime-upcoming ctfnews" />

<!--
CTFtime агрегирует события, а регистрация и правила находятся на сайте организатора.
Русскоязычные анонсы и материалы дополнительно собирает CTF News.
-->

---

# Практиковаться можно в разных форматах

<div class="t-table format-table mt-3">

| Формат | Что делает участник | Когда выбирать |
|---|---|---|
| **Wargame** | проходит последовательные уровни | освоить shell, SSH и базовые приёмы |
| **Jeopardy CTF** | решает отдельные задачи и сдаёт флаги | тренировать категории и исследование |
| **Учебная машина / box** | строит цепочку от разведки до привилегий | связать приёмы в сценарий пентеста |
| **Киберполигон** | работает с моделью инфраструктуры | тренировать SOC и расследование инцидентов |
| **Bug Bounty** | ищет уязвимости в рамках программы | применить методику к разрешённым реальным целям |

</div>

<div class="grid grid-cols-3 gap-4 mt-5">
<div class="p-3 border-l-4 border-sky-500 bg-sky-500/10"><b>Один приём</b><br/>Wargame или отдельная CTF-задача.</div>
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10"><b>Цепочка действий</b><br/>Учебная машина HTB или TryHackMe.</div>
<div class="p-3 border-l-4 border-amber-500 bg-amber-500/10"><b>Работа команды защиты</b><br/>Киберполигон и сценарий инцидента.</div>
</div>

<Refs ids="bandit ctf101 htb-labs tryhackme kypo standoff365" />

<!--
Формат выбирают по учебной цели. Bug Bounty требует уже сформированной методики и строгого
соблюдения scope: публичная программа разрешает только перечисленные цели и действия.
-->

---

# HTB и TryHackMe соединяют обучение с лабораториями

<div class="grid grid-cols-2 gap-4 mt-2 items-start">
<div>
<img src="./assets/images/hackthebox.png" class="web-shot platform-shot" />
<div class="platform-card">
<h3>Hack The Box</h3>
<ul>
<li><b>Labs:</b> относительно самостоятельные машины и цепочки доступа.</li>
<li><b>Academy:</b> модули, упражнения и браузерная Pwnbox.</li>
<li>Начать можно с Academy или Starting Point.</li>
</ul>
</div>
</div>
<div>
<div class="thm-panel thm-compact">
<img src="./assets/images/tryhackme-logo.svg" class="thm-logo" />
<h3>TryHackMe</h3>
<p><b>Комната</b> объединяет объяснение, вопросы и лабораторию.</p>
<div class="thm-path"><span>Pre Security</span><span>Cyber Security 101</span><span>SOC / Pentest</span></div>
<p>AttackBox в браузере или собственная ВМ по VPN.</p>
</div>
<div class="platform-card">
<ul>
<li>Маршруты помогают последовательно закрывать основы.</li>
<li>Подсказки снижают порог входа.</li>
<li>После комнаты полезна задача без пошаговой инструкции.</li>
</ul>
</div>
</div>
</div>

<div class="mt-3 p-3 border-l-4 border-sky-500 bg-sky-500/10">
Выбирайте по нужной степени самостоятельности, а не по репутации площадки.
</div>

<Refs ids="htb-academy htb-labs tryhackme thm-101" />

<!--
HTB Labs обычно требует более самостоятельной разведки, а TryHackMe чаще ведёт по шагам.
У HTB Academy тоже есть управляемые модули, поэтому полезно смотреть на конкретный продукт и маршрут.
-->

---

# Киберполигон моделирует инфраструктуру и работу команды

<div class="grid grid-cols-[1.15fr_1fr] gap-4 items-start">
<div>
<img src="./assets/images/standoff-365.png" class="web-shot range-shot" />
<div class="caption mt-1">Standoff 365 объединяет несколько форматов практики и проверки защищённости.</div>
</div>
<div class="text-base">
<p><b>Киберполигон</b> — изолированная модель сети, сервисов и средств защиты.
Результатом становится не только флаг, но и качество обнаружения, реагирования и взаимодействия.</p>
<div class="range-examples">
<div><b>В мире</b><span>KYPO / CyberRangeCZ — открытая платформа учебных сценариев.</span></div>
<div><b>В России</b><span>Standoff 365 и BI.ZONE Education — изолированные стенды и тренировки.</span></div>
</div>
<h3>В экосистеме Standoff 365</h3>
<ul>
<li><b>Hackbase</b> — практика исследователей на реалистичной инфраструктуре;</li>
<li><b>Defend</b> — подготовка специалистов защиты;</li>
<li><b>Кибербитва</b> — соревнование на общей инфраструктуре;</li>
<li><b>Bug Bounty и кибериспытания</b> — проверка целей по правилам программы.</li>
</ul>
</div>
</div>

<Refs ids="kypo cyberrangecz bizone-range standoff365" />

<!--
Учебная машина обычно концентрируется на цепочке доступа, а киберполигон — на системе связанных
узлов и процессов. Standoff 365 — название экосистемы; Hackbase, Defend и кибербитва решают разные задачи.
-->

---

# Standoff Defend тренирует обнаружение и расследование атак

<div class="grid grid-cols-[1.2fr_1fr] gap-4 items-start">
<div>
<img src="./assets/images/standoff-defend.png" class="web-shot defend-shot" />
<div class="caption mt-1">Standoff Defend: онлайн-полигон для подготовки к отражению APT-атак.</div>
</div>
<div class="text-base">
<ol class="defend-steps">
<li><b>Развёртывание.</b> Цифровой двойник ИТ-среды со средствами защиты.</li>
<li><b>Сценарий.</b> Многоэтапная атака оставляет сетевую и системную телеметрию.</li>
<li><b>Расследование.</b> Команда SOC обнаруживает события и восстанавливает хронологию.</li>
<li><b>Разбор.</b> Метрики и работа наставников показывают пропуски и задержки.</li>
</ol>
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10 mt-4">
Пригодятся сети, ОС, чтение журналов и понимание атак — те же основы, что развивают CTF.
</div>
</div>
</div>

<Refs ids="standoff-defend standoff365" />

<!--
Здесь оценивают не только сам факт обнаружения, но и время реакции, полноту хронологии
и действия команды. Это естественное направление для слушателей, которым интересна защита.
-->

---

# Стажировка связывает учебную практику с работой в команде

<div class="grid grid-cols-[1.15fr_1fr] gap-4 items-start">
<div>
<img src="./assets/images/pt-start.png" class="web-shot internship-shot" />
<div class="caption mt-1">PT Start, Positive Technologies: стажировки в ИБ, разработке и смежных направлениях.</div>
</div>
<div class="text-base">
<h3>Что заявлено для PT Start</h3>
<ul>
<li>студент или выпускник последних двух лет профильной специальности;</li>
<li>возможность работать от 20 часов в неделю;</li>
<li>наставник и сообщество стажёров;</li>
<li>CTF и хакатоны считаются преимуществом;</li>
<li>Fast Track предназначен для кандидатов с базой и практикой.</li>
</ul>
<div class="p-3 border-l-4 border-amber-500 bg-amber-500/10 mt-3">
Набор и условия меняются: актуальные требования публикуются на странице программы.
</div>
</div>
</div>

<div class="mt-4 p-3 border-l-4 border-sky-500 bg-sky-500/10">
<b>Полезное портфолио:</b> несколько собственных разборов, аккуратный воспроизводимый стенд
и умение объяснить как удачные, так и неудачные гипотезы.
</div>

<Refs ids="pt-start pt-fast-track" />

<!--
При отборе значимы основы, обучаемость и ясная коммуникация, а не только количество флагов.
Публиковать разборы следует в соответствии с правилами площадки.
-->

---

# Язык программирования выбирают под задачу

<div class="t-table language-table mt-2">

| Язык | Где нужен | Что освоить в первую очередь |
|---|---|---|
| **Python** | автоматизация, crypto, web, forensics, эксплойты | байты и файлы, HTTP, регулярные выражения, venv |
| **C / C++** | reverse, pwn, системные сервисы | указатели, буферы, стек и куча, компиляция |
| **Ассемблер x86-64 / ARM** | reverse и pwn | регистры, стек, вызовы функций, дизассемблер |
| **JavaScript** | web и браузерная логика | DevTools, DOM, async, чтение обработчиков |
| **Bash** | shell и администрирование | конвейеры, код возврата, циклы, цитирование |
| **SQL** | web и анализ данных | SELECT, соединения, параметризованные запросы |
| **Go / Rust / Java / C#** | современные сервисы и malware | чтение типовых конструкций и запуск проекта |

</div>

<div class="mt-4 p-3 border-l-4 border-teal-500 bg-teal-500/10">
<b>Рабочий минимум:</b> Python + Bash. C и ассемблер добавляются для reverse/pwn,
JavaScript — для web. Чтение чужого кода здесь не менее важно, чем написание своего.
</div>

<Refs ids="python-tutorial cppreference mdn-js ost2" />

<!--
Короткий скрипт часто нужен, чтобы проверить гипотезу: изменить байты, повторить запрос
или разобрать файл. Первые CTF-задачи можно решать параллельно с изучением Python.
-->

---

# Linux, ВМ, SSH и VPN образуют рабочую среду

<div class="grid grid-cols-[1.12fr_1fr] gap-4 items-start">
<div>
<TerminalCapture content="$ file task.bin&#10;$ ps aux | grep '[s]ocat'&#10;$ ss -lntp&#10;$ ssh-keygen -t ed25519&#10;$ ssh user@203.0.113.10&#10;$ scp solve.py user@203.0.113.10:~/&#10;$ sudo wg-quick up ./lab.conf" title="Shell, SSH и VPN · адрес RFC 5737" fontSize="12px">
  <TCallout :line="1" :col="1" :span="5" :n="1" />
  <TCallout :line="4" :col="1" :span="10" :n="2" />
  <TCallout :line="5" :col="1" :span="3" :n="3" />
  <TCallout :line="7" :col="1" :span="15" :n="4" />
</TerminalCapture>
<div class="caption mt-2">Также нужны навигация, права доступа, архивы, пакеты,
журналы, конвейеры и чтение <code>man</code>.</div>
</div>
<div class="text-base">
<div class="env-list">
<div><b>Локальная ВМ</b><span>снимки состояния и изолированная сеть</span></div>
<div><b>VPS</b><span>постоянный сервис и доступ команды; нужны обновления и firewall</span></div>
<div><b>WSL2</b><span>Linux-инструменты и Docker Desktop на Windows</span></div>
</div>
<div class="mt-3 space-y-2">
<div><span class="co-ball">1</span> Определить тип файла до его запуска.</div>
<div><span class="co-ball">2</span> Создать собственный ключ SSH.</div>
<div><span class="co-ball">3</span> Войти на удалённую машину и копировать файлы через <code>scp</code>.</div>
<div><span class="co-ball">4</span> Подключиться к изолированной игровой сети по VPN.</div>
</div>
</div>
</div>

<div class="mt-4 p-3 border-l-4 border-amber-500 bg-amber-500/10">
Уязвимый учебный сервис держите на localhost, в host-only сети или за ограничивающим firewall.
</div>

<Refs ids="virtualbox openssh wireguard bandit cylab-primer ctfnews-ad course-install" />

<!--
VPN создаёт маршрут в игровую сеть, а SSH даёт доступ к конкретному узлу. Для локальной работы
полезно заранее сделать снимок чистой ВМ и проверить подключение по ключу.
-->

---

# Docker воспроизводит сервис задания одной конфигурацией

<div class="grid grid-cols-[1.1fr_1fr] gap-4 items-start">
<div>
<TerminalCapture src="captures/docker.txt" section="1" title="Практикум · docker compose config" fontSize="12px">
  <TCallout :line="1" :col="1" :span="24" :n="1" />
  <TCallout :line="2" :col="1" :span="16" :n="2" />
</TerminalCapture>
<div class="text-base space-y-2 mt-3">
<div><span class="co-ball">1</span> Проверить состав стенда без запуска.</div>
<div><span class="co-ball">2</span> Web, crypto и pwn работают как отдельные сервисы.</div>
</div>
</div>
<div>
<TerminalCapture content="$ cd 1-web-portal/deploy&#10;$ docker compose up --build&#10;$ docker compose ps&#10;$ docker compose logs -f web&#10;$ docker compose down&#10;$ docker compose down -v" title="Запуск, наблюдение и остановка" fontSize="12px">
  <TCallout :line="2" :col="1" :span="22" :n="3" />
  <TCallout :line="6" :col="1" :span="20" :n="4" />
</TerminalCapture>
<div class="text-base space-y-2 mt-3">
<div><span class="co-ball">3</span> Собрать образы и запустить зависимости.</div>
<div><span class="co-ball">4</span> Остановить; <code>-v</code> также удаляет локальные тома.</div>
</div>
</div>
</div>

<div class="grid grid-cols-4 gap-3 mt-4 docker-concepts">
<div><b>Образ</b><br/>шаблон среды и процесса</div>
<div><b>Контейнер</b><br/>запущенный экземпляр</div>
<div><b>Том</b><br/>данные вне контейнера</div>
<div><b>Порт</b><br/>доступ к сервису с хоста</div>
</div>

<Refs ids="docker-docs course-tasks course-install" />

<!--
Для практики достаточно освоить config, up, ps, logs и down. Compose-файл неизвестного проекта
стоит сначала прочитать: контейнеры получают доступ к ресурсам и привилегиям хоста согласно конфигурации.
-->

---

# Первые 30 дней: от shell к первой игре

<div class="roadmap mt-3">
  <div class="road-step">
    <div class="road-num">1–7</div>
    <div><b>Shell и Python</b><br/>Bandit 0–10; типы, файлы и байты в Python Tutorial.<small>Результат: SSH-сеанс и небольшой скрипт чтения файла.</small></div>
  </div>
  <div class="road-step">
    <div class="road-num">8–14</div>
    <div><b>Первые задачи</b><br/>CyLab Primer и простые задания в 2–3 категориях.<small>Результат: пять флагов и короткие записи решений.</small></div>
  </div>
  <div class="road-step">
    <div class="road-num">15–23</div>
    <div><b>Одна категория и свой стенд</b><br/>Один тематический курс, локальные задачи и Docker.<small>Результат: повторение одного приёма на новой задаче.</small></div>
  </div>
  <div class="road-step">
    <div class="road-num">24–30</div>
    <div><b>Первое соревнование</b><br/>Открытый онлайн Jeopardy из CTFtime, команда 2–4 человека.<small>Результат: командный журнал и один разбор.</small></div>
  </div>
</div>

<div class="mt-4 p-3 border-l-4 border-amber-500 bg-amber-500/10">
Это ориентир, а не норматив скорости: этап можно повторить, сохранив последовательность.
</div>

<Refs ids="bandit python-tutorial cylab cylab-primer ctftime-upcoming docker-docs" />

<!--
Каждый этап заканчивается наблюдаемым результатом: подключение, скрипт, флаг, локальный сервис
или разбор. Так проще увидеть прогресс и выбрать следующую тему.
-->

---

# Пять ресурсов и один рабочий цикл

<div class="grid grid-cols-[1.25fr_1fr] gap-4 items-start">
<div class="starter-list">
  <a href="https://overthewire.org/wargames/bandit/"><span>01</span><div><b>OverTheWire Bandit</b><small>shell, SSH и файлы</small></div><em>основы</em></a>
  <a href="https://primer.cylabacademy.org/"><span>02</span><div><b>CyLab CTF Primer</b><small>короткий учебник по CTF</small></div><em>объяснение</em></a>
  <a href="https://cylabacademy.org/"><span>03</span><div><b>CyLab Security Academy</b><small>бывший picoCTF, учебные флаги</small></div><em>практика</em></a>
  <a href="https://forkbomb.ru/"><span>04</span><div><b>SPbCTF / Forkbomb</b><small>учебные сезоны на русском</small></div><em>разборы</em></a>
  <a href="https://ctftime.org/event/list/upcoming"><span>05</span><div><b>CTFtime</b><small>календарь открытых соревнований</small></div><em>первая игра</em></a>
</div>
<div class="practice-cycle">
<div><span>1</span><b>Самостоятельная проверка</b><small>30–45 минут, одна гипотеза за раз, журнал команд.</small></div>
<div><span>2</span><b>Минимальная подсказка</b><small>Сформулировать наблюдение, ожидание и уже проверенные варианты.</small></div>
<div><span>3</span><b>Повторение после разбора</b><small>Закрыть готовое решение и воспроизвести ключевой шаг.</small></div>
</div>
</div>

<div class="mt-4 p-3 border-l-4 border-sky-500 bg-sky-500/10">
Остальные ресурсы подключайте по конкретной задаче, а не открывайте все одновременно.
</div>

<Refs ids="bandit cylab-primer cylab spbctf ctftime-upcoming pwn-college ctf101" />

<!--
Тайм-бокс помогает остановить бессистемный перебор и сформулировать следующий информативный
эксперимент. Повторение после разбора отличает знакомство с ответом от сформированного навыка.
-->

---

# Ресурсы: общие материалы и web

<div class="grid grid-cols-2 gap-5 mt-2">
<div>
<h3>Общие</h3>
<div class="resource-stack mt-2">
<a href="https://ctf101.org/"><b>CTF 101</b><span>категории и базовые методы</span></a>
<a href="https://pwn.college/"><b>pwn.college</b><span>Linux, ассемблер, память и системная безопасность</span></a>
<a href="https://hackerdom.ru/"><b>HackerDom</b><span>курс для начинающих и материалы RuCTF</span></a>
<a href="https://ctfnews.ru/"><b>CTF News</b><span>анонсы, каталог инструментов и руководство по AD</span></a>
</div>
</div>
<div>
<h3>Web</h3>
<div class="resource-stack mt-2">
<a href="https://portswigger.net/web-security"><b>PortSwigger Academy</b><span>основной маршрут: тема и лаборатория</span></a>
<a href="https://owasp.org/www-project-web-security-testing-guide/"><b>OWASP WSTG</b><span>системная методика тестирования</span></a>
<a href="https://owasp.org/www-project-juice-shop/"><b>Juice Shop и WebGoat</b><span>самостоятельная и управляемая практика</span></a>
<a href="https://web-kids20.forkbomb.ru/"><b>SPbCTF Web Kids</b><span>задачи и разборы на русском</span></a>
</div>
</div>
</div>

<div class="mt-4 p-3 border-l-4 border-amber-500 bg-amber-500/10">
Juice Shop и WebGoat запускайте в изолированной среде; их уязвимые порты не должны быть открыты в интернет.
</div>

<Refs ids="ctf101 cylab-primer pwn-college hackerdom ctfnews spbctf portswigger owasp-wstg juice-shop webgoat" />

<!--
Для web достаточно начать с PortSwigger и затем повторить приём в Juice Shop или задаче SPbCTF.
WSTG удобен как справочник методики, а не как текст для одного последовательного прочтения.
-->

---

# Ресурсы: crypto, forensics и stego

<div class="grid grid-cols-3 gap-4 mt-2">
<div>
<h3>Crypto</h3>
<div class="resource-stack mt-2">
<a href="https://cryptohack.org/"><b>CryptoHack</b><span>от XOR к современным протоколам</span></a>
<a href="https://cryptopals.com/"><b>Cryptopals</b><span>программируемые задачи по криптоанализу</span></a>
<a href="https://gchq.github.io/CyberChef/"><b>CyberChef</b><span>кодирования и преобразования данных</span></a>
</div>
<div class="caption mt-3">База: байты, модульная арифметика, ключ, IV и nonce.</div>
</div>
<div>
<h3>Forensics</h3>
<div class="resource-stack mt-2">
<a href="https://www.wireshark.org/docs/"><b>Wireshark</b><span>пакеты, потоки и экспорт объектов</span></a>
<a href="https://volatility3.readthedocs.io/en/latest/"><b>Volatility 3</b><span>процессы и образы памяти</span></a>
<a href="https://www.autopsy.com/"><b>Autopsy</b><span>диск, файловая система и временная шкала</span></a>
</div>
<div class="caption mt-3">Анализируйте копию и сохраняйте хеш исходного образа.</div>
</div>
<div>
<h3>Stego</h3>
<div class="resource-stack mt-2">
<a href="https://exiftool.org/"><b>ExifTool</b><span>метаданные и свойства файла</span></a>
<a href="https://github.com/zed-0xff/zsteg"><b>zsteg</b><span>битовые плоскости и LSB</span></a>
<a href="https://github.com/ReFirmLabs/binwalk"><b>Binwalk</b><span>вложенные данные и сигнатуры</span></a>
</div>
<div class="caption mt-3">Отчёт утилиты — гипотеза; извлечённые данные нужно проверить.</div>
</div>
</div>

<div class="mt-5 p-3 border-l-4 border-sky-500 bg-sky-500/10">
Дополнительная практика на русском — учебные сезоны SPbCTF Crypto и Forensics.
</div>

<Refs ids="cryptohack cryptopals cyberchef spbctf python-tutorial wireshark volatility autopsy exiftool binwalk zsteg" />

<!--
В crypto важно сначала записать известные и контролируемые данные. В forensics и stego —
сохранить исходный артефакт и проверять структуру результата, а не выбирать первое совпадение из отчёта.
-->

---

# Ресурсы: reverse, pwn и OSINT

<div class="grid grid-cols-2 gap-5 mt-2">
<div>
<h3>Reverse</h3>
<div class="resource-stack mt-2">
<a href="https://p.ost2.fyi/"><b>OpenSecurityTraining2</b><span>x86-64, ассемблер и системные основы</span></a>
<a href="https://github.com/NationalSecurityAgency/ghidra"><b>Ghidra</b><span>дизассемблирование и декомпиляция</span></a>
<a href="https://sourceware.org/gdb/documentation/"><b>GDB</b><span>состояние процесса во время выполнения</span></a>
<a href="https://rev-kids20.forkbomb.ru/"><b>SPbCTF Reverse Kids</b><span>учебные задачи на русском</span></a>
</div>
</div>
<div>
<h3>Pwn</h3>
<div class="resource-stack mt-2">
<a href="https://pwn.college/"><b>pwn.college</b><span>последовательные системные основы</span></a>
<a href="https://ropemporium.com/"><b>ROP Emporium</b><span>постепенное освоение ROP</span></a>
<a href="https://docs.pwntools.com/en/stable/"><b>pwntools</b><span>ELF, адреса, процессы и сеть</span></a>
<a href="https://exploit.education/"><b>Exploit Education</b><span>учебные ВМ и нарастающая сложность</span></a>
</div>
</div>
</div>

<div class="mt-4 p-3 border-l-4 border-sky-500 bg-sky-500/10">
<b>OSINT:</b> <a href="https://github.com/bellingcat/toolkit">Bellingcat Toolkit</a> — поиск
и проверка открытых данных. Для reverse и pwn сначала нужны архитектура, C и модель памяти.
</div>

<Refs ids="ost2 ghidra gdb spbctf pwn-college rop-emporium pwntools exploit-education bellingcat" />

<!--
Ghidra и pwntools становятся понятнее после изучения вызовов функций, стека и работы отладчика.
В OSINT отдельно важны проверка источников и аккуратная работа с персональными данными.
-->

---

# Практикум: шесть задач, общий цикл и понятные правила

<div class="t-table task-table mt-2">

| Задание | Категория | Доступ | Первый инструмент |
|---|---|---|---|
| «Портал» | web | `http://<хост>:8001` | браузер, DevTools, `curl` |
| «Шифратор» | crypto | `http://<хост>:8002` + `backup.tar` | Python, `curl` |
| «Резервная копия» | forensics | `capture.pcapng` + FTP `<хост>:21` | Wireshark |
| «Открытка» | stego | `postcard.png` | ExifTool, zsteg |
| «Пропуск» | reverse | `access-check` | `file`, `strings`, GDB |
| «Турникет» | pwn | `nc <хост> 9001` + бинарь и код | GDB, pwntools |

</div>

<div class="grid grid-cols-3 gap-4 mt-4">
<div class="p-3 border-l-4 border-teal-500 bg-teal-500/10"><b>Жюри</b><br/>
<code>http://&lt;хост&gt;:8000</code> проверяет флаги и показывает их количество.</div>
<div class="p-3 border-l-4 border-sky-500 bg-sky-500/10"><b>Локальная копия</b><br/>
Флаги по умолчанию нужны для тренировки; зачёт — на стенде преподавателя.</div>
<div class="p-3 border-l-4 border-amber-500 bg-amber-500/10"><b>Область работы</b><br/>
Только выданные цели; жюри, сеть и чужие машины не атакуем.</div>
</div>

<div class="mt-4 p-3 border-l-4 border-red-500 bg-red-500/10">
Рабочая среда: x86-64 Linux или Windows + WSL2. В общий чат отправляем вопросы и наблюдения, не флаги.
</div>

<Refs ids="course-tasks course-install" />

<!--
Можно начать с web или stego, затем перейти к crypto и forensics, а reverse и pwn оставить на конец.
Скрытые флаги остаются для самостоятельной работы после введения.
-->

---

# Web «Портал»: изучаем весь HTTP-обмен

<div class="grid grid-cols-[1.25fr_1fr] gap-4 items-start">
<div>
<CodeSnippet src="snippets/web-routes.py" lang="python" title="1-web-portal/deploy/app/app.py" tag="строки 54–76" fontSize="11px">
  <TCallout :line="5" :col="1" :span="68" :n="1" />
  <TCallout :line="22" :col="1" :span="32" :n="2" />
</CodeSnippet>
</div>
<div class="text-base">
<div class="task-kicker"><b>Доступ:</b> <code>http://&lt;хост&gt;:8001</code> · 6 флагов</div>
<div class="mt-3 space-y-3">
<div><b>Наблюдение.</b> HTML, заголовки, <code>robots.txt</code> и JavaScript.</div>
<div><b>Запрос.</b> Изменяем метод, путь, параметры и заголовки независимо.</div>
<div><span class="co-ball">1</span> Сервер проверяет конкретный заголовок запроса.</div>
<div><span class="co-ball">2</span> Пользовательский ввод попадает в шаблон: проверяем SSTI.</div>
</div>
<div class="mt-4 p-3 border-l-4 border-teal-500 bg-teal-500/10">
<b>Результат:</b> для каждого флага можно повторить соответствующий запрос через <code>curl</code>.
</div>
</div>
</div>

<Refs ids="course-tasks course-web-src portswigger" />

<!--
Первые шаги: base64 в HTML, обработчик клавиш в JavaScript, API из robots.txt с POST
и X-Audit-Token, затем SSTI на /hello. Скрытые флаги связаны с заголовком ответа и чтением файла.
-->

---

# Crypto «Шифратор»: предсказуемый ключ обесценивает стойкий AES

<div class="grid grid-cols-[1.15fr_1fr] gap-4 items-start">
<div>
<CodeSnippet src="snippets/crypto-key.py" lang="python" title="2-crypto-oracle/src/encrypt.py" tag="строки 12–23" fontSize="12px">
  <TCallout :line="6" :col="1" :span="65" :n="1" />
  <TCallout :line="7" :col="1" :span="24" :n="2" />
  <TCallout :line="8" :col="1" :span="60" :n="3" />
</CodeSnippet>
<TerminalCapture src="captures/crypto-artifacts.txt" section="1" title="Выданные артефакты" fontSize="11px">
  <TCallout :line="3" :col="1" :span="20" :n="4" />
</TerminalCapture>
</div>
<div class="text-base">
<div class="task-kicker"><b>Доступ:</b> <code>:8002</code> + <code>backup.tar</code> · 4 флага</div>
<div class="mt-3 space-y-3">
<div><b>1. Шифр Цезаря.</b> Перебрать 25 сдвигов.</div>
<div><b>2. XOR-оракул.</b> Сравнить ответ на контролируемых данных с зашифрованным флагом.</div>
<div><span class="co-ball">1</span> Время становится параметром шифрования.</div>
<div><span class="co-ball">2</span> Ключ AES выводится из этого времени.</div>
<div><span class="co-ball">3</span> IV также предсказуем.</div>
<div><span class="co-ball">4</span> Метки tar ограничивают диапазон перебора.</div>
</div>
</div>
</div>

<Refs ids="course-tasks course-crypto-src cryptohack cyberchef" />

<!--
Для XOR используем контролируемый вход; при передаче base64 через curl пригодится --data-urlencode.
Для AES извлекаем время из tar и проверяем небольшой диапазон секунд по структуре расшифрованных данных.
-->

---

# Forensics «Резервная копия»: восстанавливаем сеанс и файлы

<div class="grid grid-cols-[1.1fr_1fr] gap-4 items-start">
<div>
<TerminalCapture src="captures/forensics-artifacts.txt" section="1" title="Идентификация артефакта" fontSize="12px">
  <TCallout :line="2" :col="1" :span="18" :n="1" />
</TerminalCapture>
<div class="pcap-flow mt-4">
<div><b>PCAPNG</b><span>кадры и потоки</span></div> →
<div><b>FTP</b><span>команды и данные</span></div> →
<div><b>Файлы</b><span>notes.txt и backup.zip</span></div> →
<div><b>Архив</b><span>комментарий и содержимое</span></div>
</div>
<div class="mt-4 p-3 border-l-4 border-sky-500 bg-sky-500/10">
Wireshark: <code>ftp</code> / <code>ftp-data</code> → <b>Follow TCP Stream</b> → экспорт объектов.
</div>
</div>
<div class="text-base">
<div class="task-kicker"><b>Файл:</b> <code>capture.pcapng</code> · FTP · 4 флага</div>
<ol class="mt-3 space-y-3">
<li><span class="co-ball">1</span> Определить протокол и начало сеанса.</li>
<li>Восстановить команды FTP, файлы и учётные данные.</li>
<li>Извлечь <code>notes.txt</code> и <code>backup.zip</code>.</li>
<li>Прочитать комментарий: <code>unzip -z backup.zip</code>.</li>
<li>Подобрать пароль архива по словарю, а не атаковать живой сервер.</li>
</ol>
<div class="mt-4 p-3 border-l-4 border-amber-500 bg-amber-500/10">
<b>Дома:</b> каталог FTP, которого не было в записанном сеансе.
</div>
</div>
</div>

<Refs ids="course-tasks wireshark" />

<!--
FTP передаёт команды, учётные данные и содержимое открытым текстом. После восстановления файлов
отдельно исследуем комментарий ZIP и зашифрованное содержимое.
-->

---

# Stego «Открытка»: метаданные, биты и структура файла

<div class="grid grid-cols-[1.05fr_1fr] gap-4 items-start">
<div>
<img src="./assets/images/postcard.png" class="postcard-shot" />
<div class="caption mt-1">Видимое изображение не показывает скрытую структуру.</div>
<TerminalCapture src="captures/artifact-structure.txt" section="1" title="Python · структура артефакта" fontSize="11px">
  <TCallout :line="6" :col="1" :span="50" :n="3" />
</TerminalCapture>
</div>
<div class="text-base">
<div class="task-kicker"><b>Файл:</b> <code>postcard.png</code> · 4 флага</div>
<div class="mt-3 space-y-3">
<div><span class="co-ball">1</span> <b>Метаданные:</b> <code>exiftool postcard.png</code>.</div>
<div><span class="co-ball">2</span> <b>Битовые плоскости:</b> нулевая плоскость красного канала и LSB синего через <code>zsteg</code>.</div>
<div><span class="co-ball">3</span> <b>Структура PNG:</b> данные после <code>IEND</code> остаются в файле, но не отображаются.</div>
<div><b>Проверка:</b> у извлечённых байтов должны быть ожидаемые формат, длина и порядок.</div>
</div>
<div class="mt-4 p-3 border-l-4 border-amber-500 bg-amber-500/10">
<b>Дома:</b> определить сигнатуру данных после IEND и извлечь вложенный архив.
</div>
</div>
</div>

<Refs ids="course-tasks exiftool zsteg binwalk" />

<!--
Двигаемся от простых наблюдений к более глубоким: метаданные, плоскости, LSB и хвост файла.
Автоматический отчёт zsteg содержит кандидатов, которые нужно проверять по сигнатуре и смыслу.
-->

---

# Reverse «Пропуск»: код файла и поведение процесса дополняют друг друга

<div class="grid grid-cols-[1.2fr_1fr] gap-4 items-start">
<div>
<TerminalCapture src="captures/reverse.txt" section="1" title="ELF x86-64 · file, readelf и objdump" fontSize="11px">
  <TCallout :line="1" :col="1" :span="5" :n="1" />
  <TCallout :line="9" :col="1" :span="31" :n="2" />
  <TCallout :line="13" :col="3" :span="34" :n="3" />
  <TCallout :line="14" :col="3" :span="34" :n="4" />
  <TCallout :line="15" :col="3" :span="34" :n="5" />
</TerminalCapture>
</div>
<div class="text-base">
<div class="task-kicker"><b>Файл:</b> <code>access-check</code> · 3 флага</div>
<div class="mt-3 space-y-3">
<div><span class="co-ball">1</span> Определить архитектуру и формат до запуска.</div>
<div><b>Строки:</b> <code>strings -n 8 access-check</code> — первая гипотеза.</div>
<div><span class="co-ball">2</span> Восстановить путь <code>main</code> и аргументы проверок.</div>
<div><span class="co-ball">3</span> Сравнение с открытой строкой.</div>
<div><span class="co-ball">4</span> Вторая проверка: память после расшифровки в GDB.</div>
<div><span class="co-ball">5</span> Третья проверка: цепочка сравнений в дизассемблере.</div>
</div>
</div>
</div>

<Refs ids="course-tasks gdb ghidra ost2" />

<!--
Первый флаг виден в строках, второй появляется в памяти после работы конструктора,
третий восстанавливается по цепочке условий. Неизвестные бинарные файлы запускаем только в изолированной среде.
-->

---

# Pwn «Турникет»: от небезопасного ввода к ret2win

<div class="grid grid-cols-[1.05fr_1fr] gap-4 items-start">
<div>
<CodeSnippet src="snippets/gatekeeper.c" title="gatekeeper.c" tag="строки 10–26" fontSize="10.5px">
  <TCallout :line="11" :col="5" :span="12" :n="1" />
  <TCallout :line="14" :col="5" :span="19" :n="2" />
  <TCallout :line="2" :col="5" :span="40" :n="3" />
</CodeSnippet>
<div class="stack-layout mt-3">
<div>64 байта · буфер</div><div>8 байт · сохранённый <code>rbp</code></div><div class="hot">8 байт · адрес <code>win</code></div>
</div>
</div>
<div>
<div class="task-kicker"><b>Доступ:</b> <code>nc &lt;хост&gt; 9001</code> · 1 флаг</div>
<CodeSnippet src="snippets/pwn-solve.py" lang="python" title="solution/solve.py" tag="строки 30–40" fontSize="10.5px">
  <TCallout :line="1" :col="1" :span="11" :n="4" />
  <TCallout :line="6" :col="5" :span="49" :n="5" />
</CodeSnippet>
<div class="text-sm mt-2 space-y-2">
<div><span class="co-ball">1</span> Буфер — 64 байта; <span class="co-ball">2</span> <code>read</code> принимает до 256.</div>
<div><span class="co-ball">3</span> <code>win</code> выводит флаг; <span class="co-ball">4</span> смещение — 72 байта.</div>
<div><span class="co-ball">5</span> Payload: заполнитель + <code>p64(win)</code>.</div>
</div>
</div>
</div>

<div class="mt-3 p-3 border-l-4 border-amber-500 bg-amber-500/10">
Canary и PIE отключены для учебного ret2win. Сначала подтверждаем смещение в GDB, затем автоматизируем через pwntools.
</div>

<Refs ids="course-tasks course-pwn-src gdb pwntools rop-emporium" />

<!--
Цепочка решения: исходный код, checksec, циклический образец, смещение, адрес win, p64 и remote.
Следующие темы категории — канарейка, ASLR/PIE, NX и ROP.
-->

---

# Первый флаг — начало учебного маршрута

<div class="grid grid-cols-[1.15fr_1fr] gap-5 mt-3">
<div class="text-base">
<h3>Что взять с собой</h3>
<ul>
<li>CTF соединяет разрешённую цель, исследование и проверку флага.</li>
<li>Jeopardy удобен для категорий; Attack–Defense добавляет защиту и командную работу.</li>
<li>Boxes расширяют задачу до цепочки доступа, киберполигоны — до работы SOC.</li>
<li>Python, shell, SSH и Docker уже закрывают базовые практические потребности.</li>
<li>Главный цикл: наблюдение → гипотеза → проверка → разбор → повторение.</li>
</ul>
</div>
<div>
<InfoCard icon="terminal" head="После занятия">

1. Завершить начатые задания и найти скрытые флаги.
2. Оформить один разбор: наблюдение, гипотеза, проверка, результат.
3. Выбрать один ресурс по интересной категории и первую игру на CTFtime.

</InfoCard>
</div>
</div>

<div class="mt-5 p-4 border-l-4 border-teal-500 bg-teal-500/10 text-lg">
<b>Следующий шаг:</b> воспроизвести один сегодняшний приём с чистого каталога и без готового решения.
</div>

<Refs ids="course-tasks ctftime-upcoming" />

<!--
Для выбора следующей темы полезно вспомнить самый трудный шаг: протокол, представление данных,
структуру файла, дизассемблер или стек. Именно он определяет следующий учебный ресурс.
-->

---
routeAlias: refs
refsFrom: 1
class: sources
---

# Источники · 1 / 3

<SourcesList :from="1" :to="23" :cols="2" />

---
routeAlias: refs2
refsFrom: 24
class: sources
---

# Источники · 2 / 3

<SourcesList :from="24" :to="46" :cols="2" />

---
routeAlias: refs3
refsFrom: 47
class: sources
---

# Источники · 3 / 3

<SourcesList :from="47" :to="68" :cols="2" />
