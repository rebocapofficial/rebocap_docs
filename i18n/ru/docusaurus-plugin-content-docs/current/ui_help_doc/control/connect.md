---
sidebar_position: 1
title: "Подключение"
---

На этой странице описаны четыре панели вкладки «Подключение»: **Состояние (Status)**, **Общая калибровка (General Calibration)**, **PC**, **VR**. Третий столбец отображается как `PC` или `SteamVR` в зависимости от режима захвата движения.

**Как пользоваться этой страницей:** нажмите на **список функций** любой панели, чтобы открыть соответствующее описание, или нажмите «Развернуть все» внизу панели, чтобы увидеть всё сразу. Кнопка `↻` в правом верхнем углу каждой панели сбрасывает её параметры к значениям по умолчанию, а `?` открывает справку по этой панели. Кнопки на схемах панелей меняются в зависимости от состояния устройства; ориентируйтесь на фактическое состояние ПО.

:::info Применимые версии
Страница соответствует **Rebocap V02 Beta03.4.1** (2026-12). Отличия от V01 и более ранних версий описаны отдельно у соответствующих переключателей.
:::

| Панель | Для чего нужна |
| :--- | :--- |
| Состояние | Подключение приёмника, просмотр состояния подключения, переключение режима захвата движения |
| Общая калибровка | Калибровка движения и ключевые параметры калибровки |
| PC | Параметры и управление обычным захватом движения на ПК |
| VR | Параметры и управление захватом движения SteamVR |

<a id="status"></a>

## Панель состояния (Status)

<p class="rb-grid-lead">8 элементов управления · нажмите на пункт списка функций, чтобы открыть описание</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Схема панели состояния (Status)">
<div class="rb-ui-head">
<span class="rb-ui-title">Состояние (Status)</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Открыть справку">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">Подключено</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">Подключиться (Connect)</div>
<div class="rb-ui-btn">Выключить</div>
<div class="rb-ui-sub">Режим захвата движения</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>Окно журнала</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="Окно журнала"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Расширенные настройки</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="Расширенные настройки"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">Загрузить настройки</div>
<div class="rb-ui-btn">Экспортировать настройки</div>
<div class="rb-ui-btn">Восстановить по умолчанию</div>
<div class="rb-ui-help">Справка</div>
</div>
<p class="rb-ui-hint">Схема: состояние интерфейса может отличаться, ориентируйтесь на ПО.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Отображение состояния (Status)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Зелёный = подключено</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Кнопка подключения (Connect)</span>
    <span class="rb-feature-state">Два состояния: серый / белый</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Кнопка выключения (Power Off)</span>
    <span class="rb-feature-state">Выключить всё</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Режим захвата движения</span>
    <span class="rb-feature-state">Если VR не подключается — автоматически возврат на PC</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Окно журнала</span>
    <span class="rb-feature-state">По умолчанию выключено</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Справка</span>
    <span class="rb-feature-state">Есть на каждой панели</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Расширенные настройки</span>
    <span class="rb-feature-state">Доступ к расширенным функциям</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Загрузить / экспортировать / восстановить по умолчанию</span>
    <span class="rb-feature-state">Расширенные действия</span>
  </span>
</a>
</div>
</div>

### 1. Отображение состояния (Status) {#st_state}

Показывает состояние подключения: если значок зелёный, подключение установлено.

### 2. Кнопка подключения (Connect) {#st_connect}

Серый шрифт означает, что подключиться нельзя — приёмник не вставлен; белый шрифт означает, что подключение возможно. Если возникли проблемы с подключением, [см. здесь](../../tutorial/connect_and_use#how_to_solve_cannot_connect).

### 3. Кнопка выключения (Power Off) {#st_power}

Нажмите, чтобы выключить всё. Чтобы выключить отдельный датчик, откройте его сведения и выключите ([см. здесь](../info#close_single_tracker)) либо положите его в зарядный кейс ([см. здесь](../../tutorial/hardware_check#hardware_button_instroction)).

### 4. Переключение режима захвата движения {#st_mode}

Режим VR нужен только тем, кто использует SteamVR; в обычных сценариях, например при записи анимации или трансляции без VR, достаточно режима PC.

Примечание: если после переключения в режим VR VR не подключён, система автоматически вернётся в режим PC.

Если VR не подключается, [см. здесь](../../third_party_software_access/steamvr/README.md#vr_cannot_connect).

### 5. Переключатель журнала {#st_log}

В режиме 3D-предпросмотра переключатель доступен; по умолчанию журнал не показывается, а значок справа очищает журнал. Если [3D-предпросмотр выключен](../view#how_to_close_3d_preview), журнал показывается по умолчанию и его нельзя скрыть.

### 6. Кнопка справки {#st_help}

Нажмите, чтобы открыть справку по текущей панели.

### 7. Переключатель расширенных настроек {#st_advanced}

После включения отображаются все расширенные функции, включая: экспорт и загрузку настроек, замену ступней на плечи, функцию двойного постукивания по датчику, вывод виртуальных трекеров SteamVR на стороне `PC`, изменение канала связи, мощность передаваемого сигнала, изменение силы антимагнита и т. д. **Перед использованием этих функций обязательно прочитайте соответствующую справку!**

### 8. Загрузить / экспортировать / восстановить по умолчанию {#st_config}

- **Загрузить настройки**: прочитать ранее экспортированный файл настроек.
- **Экспортировать настройки**: сохранить все текущие настройки в файл.
- **Восстановить по умолчанию**: сбросить все настройки к значениям по умолчанию.

Это расширенные действия; перед использованием рекомендуется сначала экспортировать резервную копию текущих настроек.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Развернуть все" data-collapse-label="Свернуть и смотреть по пунктам" aria-expanded="false">Развернуть все</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## Панель общей калибровки (General Calibration)

<p class="rb-grid-lead">9 элементов управления · нажмите на карточку, чтобы перейти к описанию</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Схема панели общей калибровки (General Calibration), элементы кликабельны">
<div class="rb-ui-head">
<span class="rb-ui-title">Общая калибровка (General Calibration)</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Восстановить значения по умолчанию для этой панели">↻</span><span class="rb-ui-act" title="Открыть справку">?</span></span>
</div>
<div class="rb-ui-btn">Калибровка (Calibration)</div>
<div class="rb-ui-btn">Расширенная калибровка (Advanced Calibration)</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">Настройка скорости калибровки (Calibration Speed)</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>Адаптивная калибровка (Adaptive Calibration)</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="Адаптивная калибровка (Adaptive Calibration)"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>Ожидание первого действия</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>Ожидание последующих действий</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>Время определения покоя</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>Порог угла покоя</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">Магнитный помощник (Mag Assist)</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="Магнитный помощник (Mag Assist)"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Антимагнитный режим (Anti-Magnetic Mode)</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="Антимагнитный режим (Anti-Magnetic Mode)"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Сглаживание движения (Motion Smoothing)</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="Сглаживание движения (Motion Smoothing)"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Симметричная калибровка (Symmetry Calibration)</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="Симметричная калибровка (Symmetry Calibration)"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">Расширенные настройки</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>Наземная IK (Ground IK)</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="Наземная IK (Ground IK)"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Голосовые подсказки параллельно с временем подготовки</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="Голосовые подсказки параллельно с временем подготовки"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>Время подготовки</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>Игнорировать срок действия кэша калибровки</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="Игнорировать срок действия кэша калибровки"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Очистить кэш последней калибровки</span><span class="rb-ui-value">Нажмите, чтобы выполнить</span></div>
<div class="rb-ui-row"><span>Ступни → плечи</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="Замена ступней на плечи"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Настроить узлы шести осей</span><span class="rb-ui-value">Нажмите, чтобы развернуть</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">Справка</div>
</div>
<p class="rb-ui-hint">Схема: переключатели показаны в состоянии по умолчанию, сворачиваемые блоки можно раскрыть; ориентируйтесь на ПО.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Калибровка (Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Выполнять после каждого надевания</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Расширенная калибровка (Advanced Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Используйте по необходимости</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Настройка скорости калибровки (Calibration Speed)<span class="rb-tag is-new">Новое</span></span>
    <span class="rb-feature-state">По умолчанию свёрнуто · можно развернуть</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Магнитный помощник (Mag Assist)<span class="rb-tag is-old">В V01 — шесть осей</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>По умолчанию включено</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Антимагнитный режим (Anti-Magnetic Mode)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>По умолчанию выключено</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Сглаживание движения (Motion Smoothing)<span class="rb-tag is-old">Раньше называлось «фильтр»</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>По умолчанию включено</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Симметричная калибровка (Symmetry Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>По умолчанию включено</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Сворачиваемый блок расширенных настроек<span class="rb-tag is-new">Новое: 4 пункта</span></span>
    <span class="rb-feature-state">По умолчанию свёрнуто</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Сброс и справка</span>
    <span class="rb-feature-state">Общее для панели</span>
  </span>
</a>
</div>
</div>

### 1. Калибровка (Calibration) {#cal_btn}

Общая калибровка требует последовательно принять три позы: A-Pose, S-Pose и T-Pose, чтобы задать базовую ориентацию для всего тела. Калибровку нужно повторять после каждого надевания и смены места; основные приёмы и подробности — [см. здесь](../../tutorial/connect_and_use#pose_calibration).

Во время калибровки ПО голосом и индикатором прогресса подсказывает, какую позу принять. После подсказки задержитесь в следующей позе, а когда начнётся сбор, дышите естественно — не дышите тяжело и не подстраивайтесь туда-сюда.

Если калибровка не удалась, возможные причины:

* Ношение не соответствует выбранному режиму ношения — [см. здесь](../../tutorial/instroction_for_straps#follow_mode)
* Случайно изменено сопоставление точек — [см. здесь](../remap#tracker_replace)
* Проблема с USB-драйвером — [см. здесь](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. Расширенная калибровка (Advanced Calibration) {#cal_adv}

По сравнению с кнопкой калибровки здесь добавлена B-Pose — в основном для калибровки рыскания узлов головы, груди и талии. Остальное работает так же, как `Калибровка`.

### 3. Настройка скорости калибровки (Calibration Speed) {#cal_speed}

Если развернуть «Настройку скорости калибровки» на схеме выше, можно увидеть эти пять параметров.

Нажмите «Настройка скорости калибровки», чтобы развернуть группу параметров, управляющих темпом калибровки: сколько ждать каждую позу и какое состояние считается «устойчивой стойкой».

**Адаптивная калибровка** (включена по умолчанию) определяет момент начала сбора данных. Когда она включена, калибровка больше не идёт по механическому обратному отсчёту: ПО в реальном времени оценивает ваше состояние. Как только поза принята и тело достаточно устойчиво, начинается сбор данных для этой позы; если вы ещё поправляетесь и тело продолжает двигаться, интерфейс остаётся в режиме ожидания и издаёт звуковой сигнал «пи», пока вы не встанете устойчиво. Так вас не поторопят до того, как вы приняли позу, и не заставят ждать после того, как вы уже встали.

Помимо адаптивной калибровки, темп калибровки можно задавать вручную:

| Параметр | По умолчанию | Назначение | Когда менять |
| :--- | :--- | :--- | :--- |
| Адаптивная калибровка | Включено | ПО само определяет, устойчиво ли вы стоите; при устойчивой позе начинается сбор, иначе ожидание продолжается | Обычно оставляют включённой |
| Ожидание первого действия | 2.0 s | Подготовка перед началом первой позы | Если вы одеваетесь медленно или ищете место, увеличьте |
| Ожидание последующих действий | 1.0 s | Подготовка перед переходом ко второй и третьей позам | Если вы уже уверенно выполняете позы, можно уменьшить |
| Время определения покоя | 0.50 s | Сколько нужно оставаться неподвижным непрерывно, чтобы система признала «стойку» | Если вас постоянно считают «ещё движущимся», уменьшите |
| Порог угла покоя | 8° | Допустимая амплитуда качания позы; при превышении считается, что вы ещё двигаетесь | Если калибровка срывается от лёгкого покачивания, увеличьте |

Если калибровка постоянно застревает на «ожидании устойчивой стойки», сначала увеличьте порог угла покоя, а затем рассмотрите сокращение времени определения покоя; это куда проще, чем заново надевать ремешки.

### 4. Магнитный помощник (Mag Assist) — в V01 и более ранних версиях «режим шести осей» {#cal_geo}

**Магнитный помощник (Mag Assist)** определяет, используется ли магнитометр для коррекции рыскания:

* **Включено** (по умолчанию): рыскание корректируется магнитометром, поэтому направление не уходит со временем, но на результат влияет магнитное окружение.
* **Выключено**: это прежний **режим шести осей** — магнитометр не используется, поэтому магнитные помехи полностью отсутствуют; плата — медленный дрейф гироскопа, который проявляется смещением рыскания при длительном использовании.

:::note Для пользователей, обновившихся со старых версий
В ПО V01 и более ранних версиях этот переключатель назывался «режим шести осей» и работал наоборот — тогда «включить режим шести осей» означало **не использовать** магнитометр. В V02 он переименован в «магнитный помощник» и включён по умолчанию: чтобы вернуться к прежнему режиму шести осей, **выключите** «магнитный помощник».
:::

#### Конкретные проявления отклонения рыскания (перекоса рыскания) {#head_angle_slant_behavior}

* В положении стоя перекос, например груди, проявляется как самовращение.
* При наклоне вперёд перекос проявляется так: вы наклоняетесь строго вперёд, а получается наклон в сторону-вперёд.
* В положении лёжа, если ноги вытянуты в линию с телом, перекос проявится как горизонтальный угол между ногами и телом — например, обе ноги завалятся вправо.

Оценка магнитного окружения — [см. здесь](../../QA/magnet)

### 5. Антимагнитный режим (Anti-Magnetic Mode) {#cal_antimag}

- Если в магнитном окружении отдельные точки чувствуют себя плохо, можно включить антимагнитный режим
- Если нужно, чтобы датчики быстрее следовали за телом при небольших колебаниях, можно включить антимагнитный режим
  > Например, при покачивании из стороны в сторону антимагнитный режим следует быстрее, чем обычный: обычный режим медленнее реагирует на небольшие колебания, но при больших колебаниях разница невелика.

:::info Когда отключать антимагнитный режим

* Пользователям с интенсивными танцами рекомендуется выключить антимагнитный режим и не использовать режим 6 осей; танцевать лучше в хорошем магнитном окружении.

&emsp;&emsp;&emsp;&emsp;Конечно, в будущем мы можем выпустить профессиональную версию датчика с лучшим гироскопом, возможно, с режимом интенсивных танцев без магнитометра. Следите за новостями!
* Если магнитное поле в целом нестабильно — например, рядом трансформатор, в комнате большие колонки с широким магнитным излучением или используется железная пружинная кровать — рекомендуется включить режим 6 осей (то есть выключить магнитный помощник).

:::

Переключатель антимагнита хранится в самом трекере: результат каждого включения и выключения сохраняется в трекере, а не в настройках ПО.

### 6. Сглаживание движения (Motion Smoothing) — в старых версиях «фильтр» {#cal_smooth}

Используется для сглаживания дрожания движений. Обычно рекомендуется включать; если отдельная часть тела всё равно заметно дрожит, проверьте следующее:

* Сначала проверьте, не вызывает ли дрожание ношение — например, трекер болтается.
* Проверьте уровень антимагнита: обычно рекомендуется 12. Если есть дрожание, верните значение к 12 и проверьте снова; о настройке [см. здесь](config#update_reject_mag_and_strenth)

### 7. Симметричная калибровка (Symmetry Calibration) {#cal_sym}

Этот переключатель действует только во время калибровки и в основном служит для устранения ошибки измерения магнитного рыскания (магнитное рыскание измеряется по калибровочным позам, которые имеют погрешность, а само магнитное поле колеблется, поэтому измерение тоже содержит ошибку). Обычно рекомендуется включать; [в режиме шести осей он автоматически отключается]. Функция состоит в том, что при калибровке на одной горизонтальной высоте берётся среднее рыскание левого и правого трекеров: например, если при стоянии левое бедро показывает 10°, а правое — 20°, используется среднее 15°.

Отключать переключатель нужно только тогда, когда обе ноги находятся на одной высоте, но направления магнитного рыскания сильно различаются. Обычно большая разница магнитного поля на одной высоте означает плохое магнитное окружение, и тогда рекомендуется режим 6 осей.

Об оценке магнитного окружения — [см. здесь](../../QA/magnet)

### 8. Сворачиваемый блок расширенных настроек {#cal_more}

Если развернуть «Расширенные настройки» на схеме выше, можно увидеть эту группу (по умолчанию свёрнута).

Нажмите `⌄` в центре нижней части панели, чтобы развернуть блок. Это расширенные пункты, добавленные или собранные в V02; по умолчанию блок свёрнут и обычным пользователям менять его не нужно.

* **Наземная IK (Ground IK)**: используется для устранения дисбаланса ступней, например когда после того, как вы сели, одна ступня стоит на полу, а другая — на 2 см выше; также смягчает вертикальные колебания при переносе опоры с ноги на ногу.
* **Голосовые подсказки параллельно с временем подготовки**: голосовые подсказки и время подготовки идут одновременно; по умолчанию выключено.
* **Время подготовки**: длительность подготовки перед началом калибровки, по умолчанию 4 с.
* **Игнорировать срок действия кэша калибровки**: больше не проверяется, устарел ли кэш прошлой калибровки.
* **Очистить кэш последней калибровки**: удаляет данные, оставшиеся от прошлой калибровки. Если калибровка постоянно проходит некорректно, а ношение и магнитные условия проверены, попробуйте сначала очистить кэш, а затем повторить калибровку.
* **Ступни --> плечи**: расширенная функция. После включения ступни автоматически заменяются плечами: левая ступня — левое плечо, правая — правое. После включения нужно активировать `AI Engine`.
* **Настроить узлы шести осей**: после раскрытия можно указать, для каких точек включён режим шести осей. По умолчанию он включён для всех; для точек без галочки используется режим без шести осей.

### 9. Сброс и справка {#cal_reset}

Два значка в правом верхнем углу панели: `↻` сбрасывает параметры панели к значениям по умолчанию, `?` открывает справку по панели. На остальных панелях эти значки работают так же, повторно описывать их не будем.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Развернуть все" data-collapse-label="Свернуть и смотреть по пунктам" aria-expanded="false">Развернуть все</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## Панель PC

<p class="rb-grid-lead">8 элементов управления · нажмите на пункт списка функций, чтобы открыть описание</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Схема панели PC">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Восстановить значения по умолчанию для этой панели">↻</span><span class="rb-ui-act" title="Открыть справку">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Буферизация кадров (Frame Buffer)</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="Буферизация кадров (Frame Buffer)"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Зеркалирование влево-вправо</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="Зеркалирование влево-вправо"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>AI Engine</span><span class="rb-ui-row-end"><span class="rb-ui-select">with_foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="AI Engine"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Сброс начала координат</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Интервал автосброса</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>Сброс рыскания (Reset Yaw)</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Пропустить ожидание</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="Пропустить ожидание"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Зафиксировать перемещение</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="Зафиксировать перемещение"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Зафиксировать высоту</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="Зафиксировать высоту"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Смещение (м)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>Рыскание (°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">Фиксация позы</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="Фиксация позы"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Вывод VMC</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Порт VMC</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="Вывод VMC"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Масштаб VMC</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>Вывод VR</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="Вывод VR"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">Начать запись</div>
<div class="rb-ui-action rb-ui-muted">Остановить запись</div>
</div>
<div class="rb-ui-help">Справка</div>
</div>
<p class="rb-ui-hint">Схема: состояние интерфейса может отличаться, ориентируйтесь на ПО.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Буферизация кадров (Frame Buffer)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>По умолчанию включено</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Зеркальный режим (Mirror Mode)</span>
    <span class="rb-feature-state">Включайте по необходимости</span>
  </span>
</a>
<a class="rb-feature" href="#pc_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI Engine</span>
    <span class="rb-feature-state">with foot / no foot</span>
  </span>
</a>
<a class="rb-feature" href="#pc_transform">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18"></path><path d="M12 3l-3 3M12 3l3 3M21 12l-3-3M21 12l-3 3"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Позиция · ориентация · поза</span>
    <span class="rb-feature-state">Часто для стримов / анимации</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Вывод по внешним протоколам</span>
    <span class="rb-feature-state">Подключение стороннего ПО</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Запись и офлайн-загрузка</span>
    <span class="rb-feature-state">fbx6 — устаревший формат</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Калибровка двойным касанием · грудь</span>
    <span class="rb-feature-state">Расширенная функция</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Калибровка двойным касанием · талия</span>
    <span class="rb-feature-state">Расширенная функция</span>
  </span>
</a>
</div>
</div>

Эти настройки не влияют на пользователей VR; пользователи VR могут пропустить этот раздел.

### 1. Буферизация кадров (Frame Buffer) {#pc_buffer}

По умолчанию в режиме PC используется буфер на два кадра, около 34 мс. Буферизация повышает стабильность, например может уменьшить дрейф; если вы снимаете только верхнюю часть тела, её можно отключить — следование станет более отзывчивым. При включённом `AI Engine` буферизация кадров по умолчанию не используется.

### 2. Зеркальный режим (Mirror Mode) {#pc_mirror}

Зеркалирование слева направо может понадобиться стримерам: работает как отражение в зеркале, левая и правая стороны меняются местами.

### 3. AI Engine {#pc_ai}

> После включения общее перемещение персонажа и контакт ступней с полом определяет модель `AI`, а не традиционные алгоритмы и эвристики.

> Версия AI Engine для `PC` поддерживает две модели: одну для датчиков на обеих ступнях (`with foot`), другую — для ступней без датчиков (`no foot`).

> Если на ступнях нет датчиков, а выбрана модель `with foot`, система автоматически переключится на `no foot`, поскольку этой модели нужны данные датчиков ступней; при этом режим `no foot` работает и при надетых датчиках ступней.

### 4. Положение, ориентация и поза {#pc_transform}

- Начало координат инерционного захвата движения со временем может смещаться. Его можно сбросить (вернуть в исходное положение). Интервал автоматического сброса настраивается: по умолчанию 0 минут — без автосброса; если задать `n` минут, смещение персонажа будет сбрасываться каждые `n` минут.

- Также можно зафиксировать перемещение персонажа в горизонтальной плоскости и по вертикали — эти две функции обычно нужны стримерам.

- Можно вручную задать базовое положение и ориентацию персонажа; по умолчанию это начало координат. Это пригодится аниматорам и стримерам: например, если комната маленькая и нельзя встать лицом к экрану в `T-Pose`, можно выполнить калибровку движения, а затем изменить ориентацию персонажа.

- Позиция задаётся в порядке `x y z` в правой системе координат и обозначает глобальное перемещение. Положительная ось `x` направлена вправо по экрану, положительная ось `y` — вверх, положительная ось `z` — из экрана наружу. Максимальное значение — 99,9 м; угол задаёт ориентацию персонажа.

- Фиксация позы создана для стримеров: она позволяет зафиксировать позу, пока вы занимаетесь посторонними делами, и не раскрывать реальную позу. При включении поза замирает в момент нажатия; после выключения возвращается текущее состояние захвата движения в реальном времени.

### 5. Вывод по внешним протоколам {#pc_output}

**Вывод VMC**

Это нужно пользователям протокола VMC. Если стороннее ПО подключается через VMC, включите вывод VMC.

- Выключите вывод, измените номер порта, затем включите снова.
- Масштаб VMC в основном служит для подгонки скелета персонажа. Если скелет, управляемый в rebocap, не совпадает с целевым, возникают скольжение, парение ступней или их уход под пол — изменение этого параметра помогает смягчить проблему. Но если вы используете модель VRM, настоятельно рекомендуем загрузить саму модель VRM и оставить здесь 1.0; если вы используете другие модели и хотите лучшего результата, также рекомендуется загрузить скелет. Скелет можно экспортировать через плагин Blender; подробнее см. в разделе [Использование плагина Blender](../../plugins/blender#skeleton_export).

**Вывод VR** (расширенная функция)

> После включения при подключённом SteamVR виртуальные трекеры автоматически выводятся в SteamVR. Если нужно изменить выходные узлы трекеров, временно переключитесь на панель `VR`, измените настройки вывода VR и вернитесь обратно. Здесь выводятся позиции точек отслеживания на текущем виртуальном скелете; шлем на них не влияет.

> Здесь приведён предоставленный сообществом способ использования SteamVR без шлема. Официальная команда не несёт за это ответственности; материал дан только для справки, только на китайском, для других языков используйте встроенный перевод браузера: https://forum.rebocap.site/t/vmt-rebocap/240

### 6. Запись и офлайн-загрузка {#pc_record}

**Запись**

> Основные шаги: начать запись → остановить запись → экспортировать движение. Здесь можно экспортировать 3 типа: fbx, bvh и dae. В дальнейшем планируется поддержка анимации `MMD`.

> Из них fbx6 — традиционный формат FBX; многие современные программы его не поддерживают.

> Экспортированный скелет FBX совместим с `Mixamo` и может напрямую импортироваться в `Blender` и другое 3D-ПО. Корневая анимация и добавление `T-Pose` — опциональны: по умолчанию захват движения перемещает узел таза, а при корневой анимации — корневой узел. Если нужно, чтобы анимация начиналась с позы `T-Pose`, включите этот параметр.

> Если вы создаёте анимацию с помощью FBX, обязательно используйте данные вращения, а не абсолютные направления костей из экспортированного FBX. Позже мы пригласим участников сообщества записать видео о создании анимации на данных захвата движения.

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**Офлайн-загрузка**

> Назначение: офлайн-загрузка и воспроизведение экспортированных исходных записей `.rebo_anim`.

> Использование: нажмите «Офлайн-загрузка» и выберите файл исходной записи — начнётся автоматическое воспроизведение, как в онлайн-режиме. До загрузки можно изменить пользовательский скелет, выбрать использование `IK`, `AI Engine` и т. д.; изменения параметров захвата движения применяются сразу.

> Скорость воспроизведения регулируется, но это меняет частоту кадров вывода SDK; стратегии дискретизации и интерполяции сейчас нет. Доступны пауза, воспроизведение, зацикливание и т. п. После окончания воспроизведения кнопка управления воспроизведением не меняет надпись; чтобы воспроизвести снова, нажмите её дважды.

> Запись анимации ведётся с частотой 60 кадров/с, поэтому целевой номер кадра можно вычислить по времени. Например, для перехода к 10,5 с укажите кадр 630; после изменения номера кадра переход выполняется сразу.

:::info Об использовании официальных данных по умолчанию

Чтобы проверить, поддерживается ли ваше ПО, или оценить результат, можно использовать офлайн-данные. Сейчас офлайн-данные — это танцевальное видео; рекомендуется заранее загрузить скелет, переключиться на `AI Engine`, выбрать режим `with foot` и включить `Ground IK`.

При записи исполнитель носил датчик талии на животе, а не на бёдрах, поэтому в параметрах захвата движения, в параметрах `IK`, рекомендуется установить гибкость талии 1.3, вес IK 1.4, а изгиб ног — около 3.5.

:::

### 7. Калибровка двойным касанием — грудь {#pc_tap_chest}

После включения двойное касание датчика запускает действие; двойное касание груди сбрасывает начало координат.

Примечание: «двойное касание» — это два постукивания по датчику, а не двойное нажатие его кнопки! Не нажимайте кнопку случайно! Интервал между постукиваниями — от 0,2 до 0,45 с, требуется заметное усилие.

### 8. Калибровка двойным касанием — талия {#pc_tap_waist}

После включения двойное касание датчика запускает действие: двойное касание груди сбрасывает начало координат, а двойное касание талии запускает калибровку движения.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Развернуть все" data-collapse-label="Свернуть и смотреть по пунктам" aria-expanded="false">Развернуть все</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## Панель VR

<p class="rb-grid-lead">20 элементов управления · нажмите на пункт списка функций, чтобы открыть описание</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Схема панели VR">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Восстановить значения по умолчанию для этой панели">↻</span><span class="rb-ui-act" title="Открыть справку">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">Сброс рыскания (Reset Yaw)</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Пропустить ожидание</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="Пропустить ожидание"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Режим высокой частоты кадров (High FPS Mode)</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="Режим высокой частоты кадров (High FPS Mode)"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Контроль частоты кадров</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>Положение и угол шлема</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Предотвращение скольжения ступней (Anti-Slip)</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="Предотвращение скольжения ступней (Anti-Slip)"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Наземная IK столкновений (Ground Collision IK)</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="Наземная IK столкновений (Ground Collision IK)"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Автоцентрирование (Auto Recenter)</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="Автоцентрирование (Auto Recenter)"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Порог центрирования</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Настройка узлов вывода SteamVR (Set SteamVR Nodes)</span><span class="rb-ui-row-end"><span class="rb-ui-select">Нажмите, чтобы развернуть и посмотреть</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Автоскрытие при выключении</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="Автоскрытие при выключении"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Объединение узлов ног</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="Объединение узлов ног"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Диагностика позиционирования</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="Диагностика позиционирования"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Расстояние</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>Высота виртуального пола</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>AI Engine</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="AI Engine"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">Назначение постукиваний</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 Грудь</b><em>VR · сброс рыскания</em></span>
<span class="rb-ui-tap-item"><b>0 Талия</b><em>VR · калибровка движения</em></span>
</div>
<div class="rb-ui-action">Управление правилами постукиваний</div>
<div class="rb-ui-help">Справка</div>
</div>
<p class="rb-ui-hint">Схема: состояние интерфейса может отличаться, ориентируйтесь на ПО.</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Состояние подключения SteamVR</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Подключено = зелёный</span>
  </span>
</a>
<a class="rb-feature" href="#vr_yaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Сброс рыскания (Reset Yaw)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>При дрейфе — сброс</span>
  </span>
</a>
<a class="rb-feature" href="#vr_hmd">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Информация о положении шлема</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Единица: см</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Предотвращение скольжения ступней (Anti-Slip)</span>
    <span class="rb-feature-state">Рекомендуется для неинтенсивных танцев</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Наземная IK столкновений (Ground Collision IK)</span>
    <span class="rb-feature-state">Коррекция дисбаланса ступней</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Автоцентрирование (Auto Recenter)</span>
    <span class="rb-feature-state">Срабатывает после ~1 с покоя</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Грудь / талия следуют за шлемом</span>
    <span class="rb-feature-state">Включайте по необходимости</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Виртуальные трекеры</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Настраивайте по необходимости</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Автоскрытие при выключении</span>
    <span class="rb-feature-state">Включайте по необходимости</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Объединение узлов ног</span>
    <span class="rb-feature-state">Рекомендуемое размещение VRC</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Диагностика позиционирования</span>
    <span class="rb-feature-state">Помощь в диагностике</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Высота виртуального пола</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>По умолчанию 0 см</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI Engine</span>
    <span class="rb-feature-state">Поддержка 5 точек захвата движения</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Ходьба на месте & замена положения</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Главный переключатель</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Настройка ходьбы на месте</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Сначала включите главный переключатель</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Калибровка рыскания рук</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Включайте по необходимости</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Замена положения контроллера (Replace Controller Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Сначала включите главный переключатель</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Двойное касание груди</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Расширенная функция</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Двойное касание талии</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Расширенная функция</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Автоматический рост VR</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>По умолчанию включено</span>
  </span>
</a>
</div>
</div>

### 1. Индикатор состояния подключения SteamVR {#vr_conn}
При успешном подключении индикатор зелёный, иначе подключения нет; если подключиться не удаётся — [см. здесь](../../third_party_software_access/steamvr/README.md#vr_cannot_connect).

### 2. Сброс рыскания (Reset Yaw) {#vr_yaw}
При сбросе рыскания всё тело не должно иметь бокового наклона: вращайтесь только вокруг боковой оси тела. Например, стоя сохраняйте A-позу, сидя направляйте колени строго вперёд, лёжа держите тело на прямой линии. **Калибровка рыскания рук управляется отдельным переключателем «Калибровка рыскания рук»**: если он включён и выходные узлы рук активны, сброс рыскания одновременно скорректирует рыскание рук.

Эта функция в основном используется для коррекции перекоса рыскания. Проявления перекоса см. [здесь](#head_angle_slant_behavior). Если после калибровки перекос остаётся, учтите три фактора:
   * Сам ремешок надет криво
   * **Вы находитесь на границе безопасной зоны автономного шлема или за её пределами** — безопасную зону можно расширить или отключить; лучше сначала расширить её.
   * Угол рыскания изменён утилитами вроде VRC Toolkit — сбросьте его на 0

Переключатель быстрого пропуска здесь сокращает время калибровки рыскания. Когда он выключен, показывается подсказка с обратным отсчётом; когда включён, время на подсказку не резервируется.

### 3. Информация о положении шлема {#vr_hmd}
Здесь отображается положение шлема в сантиметрах: второе значение — высота, крайнее правое — угол тангажа самого шлема.

### 4. Предотвращение скольжения ступней (Anti-Slip) {#vr_antislip}
При выключенном предотвращении скольжения ступней положение всех точек тела определяется положением шлема, ступни не закрепляются на полу. Поэтому в режиме по умолчанию скольжение ступней неизбежно; совпадение скелета с реальным телом может его смягчить.

Кроме того, если высота ступней персонажа превышает примерно 20 см, внутренний расчёт автоматически переключается обратно в режим по умолчанию. При включённом предотвращении скольжения подошвы принудительно прикрепляются к полу — это естественнее при небыстрых движениях и обычно рекомендуется везде, кроме интенсивных танцев.

### 5. Наземная IK столкновений (Ground Collision IK) {#vr_ground}
> Используется для коррекции дисбаланса ступней, например когда после того, как вы сели, одна ступня на полу, а другая — на 2 см выше; также смягчает вертикальные колебания при переносе опоры между ногами.

### 6. Автоматическое центрирование {#vr_recenter}
Автоцентрирование срабатывает, когда пользователь остаётся полностью неподвижным около 1 секунды. Порог центрирования — это расстояние от текущей позы до позы режима следования (то есть полностью определяемой шлемом) для виртуальных трекеров. Если расстояние хотя бы одного трекера превышает порог, происходит центрирование; поэтому при очень низком пороге оно происходит часто, и трекеры периодически слегка телепортируются.

После центрирования трекеры сразу возвращаются в позиции режима следования. Если результат всё ещё неверен, переключитесь в режим следования для проверки: возможен неправильный угол рыскания или криво надетый ремешок.

### 7. Грудь | талия следуют за шлемом {#vr_follow}
 По умолчанию при включённом предотвращении скольжения ступней положение всех узлов определяется совместно по шлему и ступням. После включения переключателя здесь положение узлов груди и талии определяется только положением шлема.

### 8. Виртуальные трекеры {#vr_vtracker}
 Здесь выбирается, какие виртуальные трекеры отображать; состав можно настроить. Например, руки по умолчанию включены — нажмите здесь, чтобы убрать точки рук. Если включён режим VRC, датчики бёдер и голеней объединяются и переносятся в область колена. Игрок может решить, включать ли это; режим VRC не обязательно даёт лучший результат в VRC. Эти параметры лишь переносят виртуальные трекеры в позиции, лучше соответствующие расчётным точкам VRC IK, и не гарантируют лучшего результата: на VRC IK влияет множество факторов, например совпадение виртуального скелета с реальным телом.

### 9. Автоскрытие при выключении {#vr_autohide}
 Автоматически скрывает неиспользуемые датчики. Есть одно исключение: если включена функция объединения узлов ног, датчики ступней не скрываются.

### 10. Объединение узлов ног {#vr_legmerge}
 Объединяет виртуальные датчики бедра и голени в коленном суставе. Это также рекомендуемое по умолчанию размещение для VRC, но оно не гарантирует лучшего результата внутри VRC!

### 11. Диагностика позиционирования {#vr_diag}
 Функция помогает оценить качество позиционирования трекеров. После включения перед вами создаётся дублирующая группа виртуальных трекеров; расстояние задаётся в сантиметрах и регулируется ползунком. Чтобы увидеть виртуальные трекеры, рекомендуется переключиться в стандартную среду SteamVR! В стороннем ПО вроде Reborn или VRC виртуальные трекеры обычно не видны, если не включён специальный режим.

### 12. Высота виртуального пола {#vr_floor}
 Используется для настройки высоты виртуального пола при игре на кровати и других поверхностях выше пола или ниже исходного уровня. В остальных случаях также можно настроить под себя: например, некоторые игроки поднимают виртуальный пол на 3–5 см выше реального — у IK больше пространства для расчёта, и общий результат может быть лучше.

### 13. AI Engine {#vr_ai}
 При включении AI Engine поддерживается захват по 5 точкам: два датчика на лодыжках (рекомендуется примерно на 5 см выше щиколотки), два на бёдрах и один на талии — это минимальное количество. Остальные точки можно носить по своему усмотрению; если их не носить, AI-модель предскажет направление узлов ступней и груди.

### 14. Переключатель функции «Ходьба на месте & замена положения» {#vr_loco}
 Обе функции реализованы в плагине rebocap перехватом контроллеров внутри SteamVR. На официальные средства трансляции вроде `steam link` и `pico connect` они не влияют, но при трансляции через VD (VirtualDesktop) VD не сможет переключиться из режима контроллеров в режим отслеживания пальцев. После каждого включения или выключения этой функции необходимо перезапускать SteamVR.
 > Если эта функция выключена, ходьба на месте и замена положения контроллера недоступны.

### 15. Область настроек ходьбы на месте {#vr_walk}
 Для этой функции нужно включить переключатель «Ходьба на месте & замена положения», расположенный выше. При шагах на месте функция перехватывает данные джойстика контроллера (можно выбрать левый или правый джойстик) и имитирует ввод джойстика шагами на месте, заставляя персонажа в игре идти. Это заметно уменьшает укачивание при перемещении джойстиком (отчасти обманывает кору головного мозга). При ходьбе на месте персонаж по умолчанию движется прямо вперёд, а соответствующий джойстик по-прежнему управляет направлением — например, можно идти назад. Скорость шагов на месте регулируется множителем движения, и ваша собственная угловая скорость шага напрямую влияет на скорость движения вперёд.
 > По умолчанию после включения ходьбы на месте джойстик на соответствующем контроллере перестаёт работать. Однако мы добавили переключатель, который возвращает функцию джойстика, когда шаги на месте не обнаружены; правда, это может чаще вызывать укачивание.

### 16. Калибровка рыскания рук {#vr_armyaw}
 После включения, если узлы рук активны, при запуске калибровки рыскания одновременно корректируется рыскание рук. Во время калибровки рекомендуется расположить руки симметрично и естественно вдоль тела (под углом примерно 10–25° к груди); положение рук можно подобрать по ощущениям от результата калибровки.

### 17. Замена положения контроллера (Replace Controller Position) {#vr_replace}
 Для этой функции нужно включить переключатель «Ходьба на месте & замена положения», расположенный выше. После включения, если одновременно открыты выходные узлы обеих рук, позиции трекеров rebocap будут подменять выходные позиции контроллеров; при этом контроллеры должны оставаться подключёнными. Главное назначение функции — устранить потерю отслеживания, когда контроллеры попадают в слепую зону шлема HMD.
 > Примечание: у некоторых контроллеров направление луча не совпадает с направлением самого контроллера. В этом случае нужно отредактировать файл `data/replace_controller_angle.txt`, чтобы задать угол компенсации. Например, для контроллеров `pico` нужно указать 25 (это поворачивает луч вперёд на 25°); значение подбирается по направлению контроллера в T-позе. После каждого изменения выключите и снова включите эту функцию, чтобы оно вступило в силу.

### 18. Двойное касание груди (расширенная функция) {#vr_tap_chest}
 После включения двойное касание датчика груди запускает функцию калибровки рыскания.

 Примечание: «двойное касание» означает два постукивания по корпусу датчика, а не двойное нажатие его кнопки! Не нажимайте кнопку случайно! Интервал между постукиваниями — от 0,2 до 0,45 с, постукивание должно быть достаточно сильным. Кроме того, во время сна возможны ложные срабатывания, поэтому функцию рекомендуется отключать.

### 19. Двойное касание талии (расширенная функция) {#vr_tap_waist}
 Используется так же, как двойное касание груди; двойное касание запускает калибровку движения.

### Автоматический рост VR {#vr_auto_height}
Настройка перенесена в раздел скелета и по умолчанию включена. Автоматический рост вычисляется по высоте шлема, но на измерение высоты легко влияет окружение и точность самого шлема. Текущая формула: `height = headset * 1.05`.

Иными словами, наклон головы вниз или вверх во время калибровки влияет на измерение роста. Обычно старайтесь уложиться в погрешность ±3 см; если ошибка велика, попробуйте откалибровать расстояние от шлема до пола.

:::danger Пояснение об ошибке измерения

Большая ошибка измерения роста никак не связана ни с устройством rebocap, ни с самим ПО rebocap: rebocap только считывает высоту, сообщаемую шлемом, и умножает её на 1,05, чтобы оценить рост. Если ошибка велика, обычно причина — ошибка измерения высоты самим автономным шлемом!!!

Ошибку измерения шлема обычно можно устранить калибровкой высоты пола. Если ошибка всё ещё велика, вероятно, влияет окружение (автономный шлем измеряет в основном по изображению с камер); может помочь более свободное место в комнате.

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Развернуть все" data-collapse-label="Свернуть и смотреть по пунктам" aria-expanded="false">Развернуть все</button></div>

<div class="rb-clear"></div>

:::info Известные отличия этой версии (V02 Beta03.4.1)
Следующие элементы управления уже есть в этой версии ПО, но пока не описаны здесь по отдельности; мы дополним их позже:

* Вверху панели VR добавлены «Режим высокой частоты кадров» и «Контроль частоты кадров» (доступно 180 FPS).
* Внизу панели VR находятся «Назначение постукиваний» и «Управление правилами постукиваний» — они соответствуют функциям двойного касания из пунктов 18 и 19 этой статьи; здесь можно просмотреть и изменить назначенные действия постукиваний.
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>