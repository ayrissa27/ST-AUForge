// AUForge — конструктор альтернативных вселенных (АУ) для SillyTavern. Единый файл без зависимостей от подпапок.

/* ═══ i18n ═══ */
const D = {
    ru: {
        title: 'Другая вселенная', menu: 'Другая вселенная (АУ)',
        tabCreate: 'Создание', tabHistory: 'История', tabSettings: 'Настройки',
        close: 'Закрыть', clearAll: 'Сбросить результат', clearConfirm: 'Убрать текущий результат из редактора? История не затрагивается.',
        srcChar: 'Исходный персонаж', srcCharPh: '— выбери персонажа —', noChars: 'Персонажей нет',
        charInfo: 'Карточка ≈ {n} ток. · привязано лорбуков: {b}',
        universe: 'Вселенная', univCustomLabel: 'Опиши вселенную', univExtraLabel: 'Дополнение к вселенной (необязательно)',
        univCustomPh: 'Например: мир, где город построен на спине гигантской черепахи, а магия питается воспоминаниями.',
        univBook: 'Лорбук вселенной (необязательно)', univBookNone: '— без лорбука —',
        univBookHint: 'Если выбрать, модель будет опираться и на него, и на описание вселенной выше.',
        request: 'Запрос', requestPh: 'Что изменить и как: кем он станет в этом мире, кого добавить, что исправить, какой тон. Можно оставить пустым: модель адаптирует всё сама.',
        include: 'Что адаптировать', chipCard: 'Анкета', chipChars: 'Окружение', chipEvents: 'События',
        srcBooks: 'Лорбуки-источники', srcBooksNone: 'У персонажа нет привязанных лорбуков. Добавь вручную или включи придумывание окружения в настройках.',
        srcEmbedded: 'Встроенный лорбук карточки', srcAdd: 'Добавить лорбук…',
        avatar: 'Аватар новой карточки', avatarPick: 'Свой аватар', avatarReset: 'Как у оригинала',
        avatarOrig: 'Будет использован аватар исходного персонажа.', avatarCustom: 'Используется загруженный аватар.',
        generate: 'Создать АУ-версию', cancel: 'Отмена', done: 'Готово',
        stUniv: 'Готовлю вселенную…', stCard: 'Адаптирую анкету…', stBatch: 'Лорбуки: пачка {i} из {n}…', stInvent: 'Придумываю окружение…',
        resultEmpty: 'Здесь появится АУ-версия: анкета и лорбуки. Выбери персонажа и вселенную, затем нажми «Создать АУ-версию».',
        resHead: 'АУ «{uni}» по персонажу {src}', cardTitle: 'Анкета', regenCard: 'Переделать анкету',
        fName: 'Имя', fDescription: 'Описание', fPersonality: 'Характер', fScenario: 'Сценарий', fFirst: 'Первое сообщение', fExample: 'Примеры диалогов',
        bookChars: 'Лорбук окружения', bookEvents: 'Лорбук событий', bookName: 'Название лорбука',
        regenBook: 'Пересоздать', addEntry: 'Добавить запись', delete: 'Удалить',
        entryTitle: 'Название записи', entryKeys: 'Ключи через запятую', entryContent: 'Содержимое записи', entriesNone: 'Записей нет. Нажми «Пересоздать» или добавь вручную.',
        save: 'В историю', saved: 'Сохранено в истории', exportCard: 'Экспорт JSON', create: 'Создать в Таверне', creating: 'Создаю…',
        created: 'Создано: {what}',
        warnBind: 'Лорбук «{name}» не удалось привязать автоматически. Привяжи его вручную: Shift+клик по значку глобуса в карточке персонажа.',
        warnNoBook: 'Лорбук «{what}» пропущен: нет ни одной включённой записи.',
        warnNoCard: 'Анкета не включена, поэтому лорбуки созданы без привязки к персонажу.',
        warnEmptyBooks: 'Не найдено записей: {list}. Нажми «Пересоздать» или включи придумывание окружения в настройках.',
        errNoProfile: 'Не выбран профиль подключения. Выбери его на вкладке «Настройки» или в Connection Manager.',
        errNoService: 'Connection Manager недоступен. Включи его в Extensions → Manage extensions.',
        errNoChar: 'Сначала выбери исходного персонажа.', errNothingOn: 'Включи хотя бы одну часть: анкету, окружение или события.',
        errNoUniv: 'Опиши свою вселенную.', errNeedSrc: 'Для этого выбери тот же исходный персонажа, по которому сделан результат.',
        errNoResult: 'Сначала создай АУ-версию.', errNoCard: 'В результате нет анкеты для экспорта.', errNothingMade: 'Нечего создавать: в результате нет анкеты и записей лорбуков.',
        errParse: 'Не удалось разобрать ответ модели. Попробуй ещё раз.',
        errFailed: 'Ошибка запроса: {msg}', errCreate: 'Не удалось создать: {msg}', cancelled: 'Отменено',
        histEmpty: 'История пуста. Каждый результат сохраняется сюда автоматически.', histNote: 'Хранится последние 30 результатов в настройках Таверны.',
        histOpen: 'Открыть в редакторе', histCreate: 'Создать в Таверне', histDeleteConfirm: 'Удалить «{name}» из истории?',
        gGeneral: 'Основное', gTheme: 'Тема', gOutput: 'Результат', gInclude: 'Что адаптировать', gBooks: 'Лорбуки', gGen: 'Генерация',
        sLang: 'Язык интерфейса', sProfile: 'Профиль подключения', sProfileCur: '— Текущий профиль Таверны —',
        sProfileNote: 'Используются только профили Connection Manager. Ключи API расширение не видит.',
        sOutLang: 'Язык результата', oAuto: 'Как у исходной карточки', oRu: 'Русский', oEn: 'Английский',
        sKeepName: 'Сохранять имя персонажа (иначе модель может адаптировать его под вселенную)',
        sCardFields: 'Поля карточки для адаптации',
        sDetail: 'Подробность записей лорбука', dShort: 'Кратко (~45 слов)', dMedium: 'Средне (~90 слов)', dLong: 'Подробно (~160 слов)',
        sMaxEntries: 'Максимум записей в лорбуке', sChunk: 'Размер пачки записей (токены)', sUniv: 'Лимит лорбука вселенной (токены)', sInventN: 'Сколько записей придумывать',
        sInvent: 'Придумывать окружение и события по карточке, если в лорбуках ничего не нашлось',
        sBind: 'Привязывать лорбук вселенной к новому персонажу как дополнительный',
        sMax: 'Лимит ответа модели (токены)', sOpen: 'Открыть конструктор',
        thAuto: 'Авто', thMidnight: 'Полночь', thRose: 'Роза', thForest: 'Лес', thPaper: 'Бумага',
        thAutoH: 'Авто подстраивается под цвета текущей темы Таверны.',
    },
    en: {
        title: 'Another Universe', menu: 'Another Universe (AU)',
        tabCreate: 'Create', tabHistory: 'History', tabSettings: 'Settings',
        close: 'Close', clearAll: 'Clear result', clearConfirm: 'Remove the current result from the editor? History is not affected.',
        srcChar: 'Source character', srcCharPh: '— choose a character —', noChars: 'No characters',
        charInfo: 'Card ≈ {n} tok. · linked lorebooks: {b}',
        universe: 'Universe', univCustomLabel: 'Describe the universe', univExtraLabel: 'Universe notes (optional)',
        univCustomPh: 'E.g. a world where the city is built on the back of a giant turtle and magic runs on memories.',
        univBook: 'Universe lorebook (optional)', univBookNone: '— no lorebook —',
        univBookHint: 'If chosen, the model relies on it together with the universe description above.',
        request: 'Request', requestPh: 'What to change and how: who they become in this world, who to add, what to fix, which tone. May be empty: the model adapts everything on its own.',
        include: 'What to adapt', chipCard: 'Card', chipChars: 'Characters', chipEvents: 'Events',
        srcBooks: 'Source lorebooks', srcBooksNone: 'This character has no linked lorebooks. Add one manually or enable inventing the surroundings in settings.',
        srcEmbedded: 'Lorebook embedded in the card', srcAdd: 'Add a lorebook…',
        avatar: 'New card avatar', avatarPick: 'Own avatar', avatarReset: 'Use original',
        avatarOrig: 'The source character avatar will be used.', avatarCustom: 'The uploaded avatar is used.',
        generate: 'Create AU version', cancel: 'Cancel', done: 'Done',
        stUniv: 'Preparing the universe…', stCard: 'Adapting the card…', stBatch: 'Lorebooks: batch {i} of {n}…', stInvent: 'Inventing the surroundings…',
        resultEmpty: 'The AU version appears here: card and lorebooks. Pick a character and a universe, then press "Create AU version".',
        resHead: 'AU "{uni}" of {src}', cardTitle: 'Card', regenCard: 'Redo the card',
        fName: 'Name', fDescription: 'Description', fPersonality: 'Personality', fScenario: 'Scenario', fFirst: 'First message', fExample: 'Example dialogues',
        bookChars: 'Characters lorebook', bookEvents: 'Events lorebook', bookName: 'Lorebook name',
        regenBook: 'Regenerate', addEntry: 'Add entry', delete: 'Delete',
        entryTitle: 'Entry title', entryKeys: 'Keys, comma-separated', entryContent: 'Entry content', entriesNone: 'No entries. Press "Regenerate" or add one manually.',
        save: 'To history', saved: 'Saved to history', exportCard: 'Export JSON', create: 'Create in SillyTavern', creating: 'Creating…',
        created: 'Created: {what}',
        warnBind: 'Could not link the lorebook "{name}" automatically. Link it manually: Shift+click the globe icon in the character panel.',
        warnNoBook: 'The "{what}" lorebook was skipped: no enabled entries.',
        warnNoCard: 'The card is not included, so the lorebooks were created without linking to a character.',
        warnEmptyBooks: 'No entries found: {list}. Press "Regenerate" or enable inventing the surroundings in settings.',
        errNoProfile: 'No connection profile selected. Pick one in the Settings tab or in Connection Manager.',
        errNoService: 'Connection Manager is unavailable. Enable it in Extensions → Manage extensions.',
        errNoChar: 'Choose a source character first.', errNothingOn: 'Enable at least one part: card, characters or events.',
        errNoUniv: 'Describe your universe.', errNeedSrc: 'Select the same source character the result was made from.',
        errNoResult: 'Create an AU version first.', errNoCard: 'The result has no card to export.', errNothingMade: 'Nothing to create: the result has no card and no lorebook entries.',
        errParse: 'Could not parse the model response. Try again.',
        errFailed: 'Request failed: {msg}', errCreate: 'Could not create: {msg}', cancelled: 'Cancelled',
        histEmpty: 'History is empty. Every result is saved here automatically.', histNote: 'The last 30 results are stored in SillyTavern settings.',
        histOpen: 'Open in editor', histCreate: 'Create in SillyTavern', histDeleteConfirm: 'Delete "{name}" from history?',
        gGeneral: 'General', gTheme: 'Theme', gOutput: 'Output', gInclude: 'What to adapt', gBooks: 'Lorebooks', gGen: 'Generation',
        sLang: 'Interface language', sProfile: 'Connection profile', sProfileCur: '— Current SillyTavern profile —',
        sProfileNote: 'Only Connection Manager profiles are used. The extension never sees API keys.',
        sOutLang: 'Output language', oAuto: 'Same as the source card', oRu: 'Russian', oEn: 'English',
        sKeepName: 'Keep the character name (otherwise the model may adapt it to the universe)',
        sCardFields: 'Card fields to adapt',
        sDetail: 'Lorebook entry detail', dShort: 'Short (~45 words)', dMedium: 'Medium (~90 words)', dLong: 'Long (~160 words)',
        sMaxEntries: 'Max entries per lorebook', sChunk: 'Entry batch size (tokens)', sUniv: 'Universe lorebook limit (tokens)', sInventN: 'Entries to invent',
        sInvent: 'Invent surroundings and events from the card when lorebooks yield nothing',
        sBind: 'Link the universe lorebook to the new character as an extra book',
        sMax: 'Model response limit (tokens)', sOpen: 'Open the builder',
        thAuto: 'Auto', thMidnight: 'Midnight', thRose: 'Rose', thForest: 'Forest', thPaper: 'Paper',
        thAutoH: 'Auto follows the colors of the current SillyTavern theme.',
    },
};

let LANG = 'ru';
const setLang = (l) => { LANG = D[l] ? l : 'ru'; };
const getLangCode = () => LANG;
function t(key, vars = {}) {
    let s = D[LANG][key] ?? D.ru[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
}

/* ═══ styles (встроены в файл) ═══ */
const AF_CSS = "/* CharForge */\nbody.af-lock { overflow: hidden; }\n\n/* ── Темы ── */\n.af-overlay {\n    --af-accent: #a07cf0; --af-bg: #17171d; --af-panel: #22222b; --af-text: #ecebf2;\n    --af-on-accent: #fff; --af-err: #ff8a8a;\n}\n.af-overlay[data-theme=\"midnight\"] { --af-accent: #a07cf0; --af-bg: #17171d; --af-panel: #22222b; --af-text: #ecebf2; }\n.af-overlay[data-theme=\"rose\"]     { --af-accent: #e0709a; --af-bg: #1f1519; --af-panel: #2b1d23; --af-text: #f4e8ec; }\n.af-overlay[data-theme=\"forest\"]   { --af-accent: #5fbf8a; --af-bg: #111a16; --af-panel: #1a2822; --af-text: #e4efe8; --af-on-accent: #0c1511; }\n.af-overlay[data-theme=\"paper\"]    { --af-accent: #9a5b2e; --af-bg: #f6f1e7; --af-panel: #ebe3d3; --af-text: #2b2620; --af-err: #b3261e; }\n/* Авто: цвета текущей темы Таверны */\n.af-overlay[data-theme=\"auto\"] {\n    --af-bg: var(--SmartThemeBlurTintColor, #17171d);\n    --af-text: var(--SmartThemeBodyColor, #ecebf2);\n    --af-accent: var(--SmartThemeQuoteColor, #a07cf0);\n    --af-panel: color-mix(in srgb, var(--af-text) 9%, var(--af-bg));\n}\n\n.af-overlay {\n    position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 9000;\n    display: none; align-items: center; justify-content: center;\n    background: rgba(0, 0, 0, .62);\n    backdrop-filter: blur(3px);\n}\n.af-overlay.af-open { display: flex; }\n\n.af-window {\n    width: min(1060px, 96vw);\n    height: min(92vh, 940px);\n    height: min(92dvh, 940px);\n    display: flex; flex-direction: column;\n    background: linear-gradient(var(--af-bg), var(--af-bg)), #121216;\n    color: var(--af-text);\n    border: 1px solid var(--af-accent);\n    border-radius: 14px; overflow: hidden; max-width: 100%;\n    box-shadow: 0 10px 40px rgba(0, 0, 0, .5);\n    font-size: 15px;\n}\n\n.af-head, .af-foot {\n    display: flex; align-items: center; gap: 8px;\n    padding: 10px 14px; background: var(--af-panel);\n}\n.af-head { justify-content: space-between; }\n.af-foot { flex-wrap: wrap; justify-content: flex-end; border-top: 1px solid color-mix(in srgb, var(--af-accent) 35%, transparent); padding-bottom: max(10px, env(safe-area-inset-bottom)); }\n.af-title { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 1.1em; }\n.af-title i { color: var(--af-accent); }\n.af-head-actions { display: flex; gap: 6px; }\n\n/* Вкладки */\n.af-tabs { display: flex; gap: 4px; padding: 0 10px; background: var(--af-panel); border-bottom: 1px solid color-mix(in srgb, var(--af-accent) 35%, transparent); }\n.af-tab {\n    display: flex; align-items: center; gap: 8px; min-width: 0;\n    background: none; border: none; border-bottom: 3px solid transparent;\n    color: var(--af-text); opacity: .7; cursor: pointer;\n    padding: 10px 14px; font: inherit; font-size: .95em;\n}\n.af-tab:hover { opacity: 1; }\n.af-tab.af-active { opacity: 1; border-bottom-color: var(--af-accent); font-weight: 600; }\n.af-tab i { color: var(--af-accent); }\n.af-tab span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n\n.af-view { display: none; flex: 1; min-height: 0; flex-direction: column; }\n.af-view.af-active { display: flex; }\n\n.af-body {\n    flex: 1; min-height: 0; overflow-y: auto;\n    display: grid; grid-template-columns: minmax(280px, 38%) minmax(0, 1fr);\n    gap: 14px; padding: 14px; align-items: start; overflow-x: hidden;\n}\n.af-col, .af-card, .af-field, .af-group, .af-view { min-width: 0; }\n.af-col { display: flex; flex-direction: column; gap: 8px; }\n\n.af-label { font-weight: 600; font-size: .9em; opacity: .85; margin-top: 2px; }\n\n.af-ta, .af-input-line, .af-select {\n    width: 100%; box-sizing: border-box;\n    background: var(--af-panel); color: var(--af-text);\n    border: 1px solid color-mix(in srgb, var(--af-text) 18%, transparent);\n    border-radius: 8px; padding: 8px 10px;\n    font: inherit; font-size: 16px; line-height: 1.4;\n}\n.af-ta { resize: vertical; }\n.af-select { max-width: 100%; text-overflow: ellipsis; }\n.af-body, .af-lib-grid, .af-settings-body { overscroll-behavior: contain; }\n.af-ta:focus, .af-input-line:focus, .af-select:focus { outline: none; border-color: var(--af-accent); }\n.af-ta-sec, .af-ta-first { resize: none; overflow: hidden; font-size: 14px; }\n.af-ta-sec { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }\n.af-ta-first { min-height: 110px; }\n\n.af-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }\n.af-between { justify-content: space-between; }\n.af-btn, .af-icon-btn {\n    display: inline-flex; align-items: center; justify-content: center; gap: 6px;\n    background: var(--af-panel); color: var(--af-text);\n    border: 1px solid color-mix(in srgb, var(--af-accent) 55%, transparent);\n    border-radius: 8px; padding: 8px 14px; cursor: pointer;\n    font: inherit; font-size: .95em; min-height: 40px;\n    transition: background .15s, transform .05s;\n}\n.af-btn:hover:not(:disabled), .af-icon-btn:hover:not(:disabled) { background: color-mix(in srgb, var(--af-accent) 25%, var(--af-panel)); }\n.af-btn:active:not(:disabled) { transform: scale(.98); }\n.af-btn:disabled, .af-icon-btn:disabled { opacity: .45; cursor: not-allowed; }\n.af-btn[hidden] { display: none; }\n.af-primary { background: var(--af-accent); color: var(--af-on-accent); border-color: var(--af-accent); font-weight: 600; }\n.af-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--af-accent) 85%, #fff); }\n.af-danger { border-color: var(--af-err); }\n.af-danger-text { color: var(--af-err); }\n.af-small { padding: 4px 10px; min-height: 34px; }\n.af-icon-btn { padding: 6px 10px; min-height: 36px; border-color: transparent; background: transparent; }\n\n.af-note { font-size: .8em; opacity: .65; }\n.af-status { min-height: 1.3em; font-size: .9em; color: var(--af-accent); }\n.af-status.af-err { color: var(--af-err); }\n.af-check { display: flex; align-items: flex-start; gap: 8px; font-size: .9em; cursor: pointer; }\n.af-check input { margin-top: 3px; accent-color: var(--af-accent); }\n\n.af-images { display: flex; flex-wrap: wrap; gap: 8px; }\n.af-images:empty { display: none; }\n.af-thumb { position: relative; width: 72px; height: 72px; }\n.af-thumb img { width: 100%; height: 100%; object-fit: cover; border-radius: 8px; border: 1px solid var(--af-accent); }\n.af-thumb-x {\n    position: absolute; top: -6px; right: -6px; width: 22px; height: 22px;\n    border-radius: 50%; border: none; cursor: pointer;\n    background: #d06060; color: #fff; line-height: 1; font-size: 15px;\n}\n\n.af-avatar-row { display: flex; gap: 12px; align-items: flex-start; }\n.af-avatar-side { display: flex; flex-direction: column; gap: 8px; flex: 1; min-width: 0; }\n.af-avatar {\n    flex: none; width: 84px; height: 112px; border-radius: 10px; overflow: hidden;\n    background: var(--af-panel); border: 1px dashed color-mix(in srgb, var(--af-accent) 60%, transparent);\n    display: flex; align-items: center; justify-content: center; color: var(--af-accent); font-size: 28px;\n}\n.af-avatar img { width: 100%; height: 100%; object-fit: cover; }\n\n.af-meter { display: flex; align-items: center; gap: 10px; font-size: .9em; position: sticky; top: -14px; background: var(--af-bg); padding: 6px 0; z-index: 1; }\n.af-meter span { white-space: nowrap; font-variant-numeric: tabular-nums; }\n.af-over-text { color: var(--af-err); font-weight: 600; }\n.af-bar { flex: 1; height: 8px; background: var(--af-panel); border-radius: 4px; overflow: hidden; }\n#af-bar-fill { height: 100%; width: 0; background: var(--af-accent); transition: width .25s; }\n#af-bar-fill.af-over { background: var(--af-err); }\n\n#af-sections { display: flex; flex-direction: column; gap: 10px; }\n.af-output { gap: 10px; }\n.af-card { background: color-mix(in srgb, var(--af-panel) 60%, transparent); border: 1px solid color-mix(in srgb, var(--af-text) 12%, transparent); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 6px; }\n.af-card-title { font-weight: 700; color: var(--af-accent); }\n.af-sec-row .af-input-line { flex: 1; min-width: 120px; padding: 5px 8px; font-size: 14px; }\n.af-empty { opacity: .55; text-align: center; padding: 30px 10px; }\n.af-empty[hidden] { display: none; }\n\n/* Библиотека */\n.af-lib-bar { display: flex; align-items: center; gap: 10px; padding: 12px 14px 0; }\n.af-lib-grid { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; padding: 12px 14px; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 10px; align-content: start; }\n.af-lib-grid > .af-empty { grid-column: 1 / -1; }\n.af-lib-note { padding: 6px 14px 10px; text-align: center; }\n.af-lib-card { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 10px; padding: 10px; background: color-mix(in srgb, var(--af-panel) 70%, transparent); border: 1px solid color-mix(in srgb, var(--af-text) 12%, transparent); border-radius: 10px; }\n.af-lib-thumb { width: 64px; height: 86px; border-radius: 8px; overflow: hidden; background: var(--af-panel); display: flex; align-items: center; justify-content: center; color: var(--af-accent); font-size: 22px; }\n.af-lib-thumb img { width: 100%; height: 100%; object-fit: cover; }\n.af-lib-info { min-width: 0; display: flex; flex-direction: column; gap: 2px; }\n.af-lib-name { display: flex; align-items: center; gap: 8px; min-width: 0; font-weight: 700; }\n.af-lib-name-t { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.af-lib-snippet { font-size: .85em; opacity: .8; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }\n.af-lib-actions { grid-column: 1 / -1; display: flex; gap: 4px; justify-content: flex-end; border-top: 1px solid color-mix(in srgb, var(--af-text) 10%, transparent); padding-top: 6px; }\n.af-lib-btn { border: 1px solid color-mix(in srgb, var(--af-accent) 40%, transparent); min-width: 40px; }\n\n/* Настройки */\n.af-settings-body { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; padding: 14px; display: flex; flex-direction: column; gap: 16px; }\n.af-group { display: flex; flex-direction: column; gap: 10px; padding: 12px; background: color-mix(in srgb, var(--af-panel) 60%, transparent); border: 1px solid color-mix(in srgb, var(--af-text) 12%, transparent); border-radius: 10px; }\n.af-group-title { font-weight: 700; color: var(--af-accent); }\n.af-field { display: flex; flex-direction: column; gap: 4px; }\n.af-field-label { font-size: .9em; font-weight: 600; opacity: .9; }\n.af-s-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 10px; }\n.af-s-sections { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(170px, 100%), 1fr)); gap: 8px 12px; }\n.af-swatches { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(96px, 100%), 1fr)); gap: 8px; }\n.af-swatch {\n    display: flex; flex-direction: column; align-items: center; gap: 6px;\n    padding: 10px 6px; border-radius: 10px; cursor: pointer; font: inherit; font-size: .85em;\n    background: var(--sw-bg); color: var(--af-text);\n    border: 2px solid transparent; outline: 1px solid color-mix(in srgb, var(--af-text) 20%, transparent);\n}\n.af-swatch.af-sw-auto { background: linear-gradient(135deg, #17171d 50%, #f6f1e7 50%); }\n.af-swatch.af-active { border-color: var(--af-accent); outline-color: var(--af-accent); }\n.af-sw-dot { width: 22px; height: 22px; border-radius: 50%; background: var(--sw-ac); border: 2px solid rgba(255,255,255,.5); }\n.af-sw-name { background: rgba(0,0,0,.55); color: #fff; padding: 1px 8px; border-radius: 6px; }\n\n/* Панель в Extensions */\n#af_settings .menu_button { width: 100%; }\n\n/* Телефон и низкие экраны: окно занимает весь экран и не вылезает за его пределы.\n   Размер берётся от fixed-оверлея (inset: 0), а не от vh/dvh, чтобы не зависеть от адресной строки браузера. */\n@media (max-width: 720px), (max-height: 520px) {\n    .af-overlay { align-items: stretch; justify-content: stretch; backdrop-filter: none; }\n    .af-window {\n        width: 100%; height: 100%;\n        max-width: 100%; max-height: 100%;\n        border-radius: 0; border: none;\n        padding-left: env(safe-area-inset-left, 0px); padding-right: env(safe-area-inset-right, 0px);\n        box-shadow: none;\n    }\n    .af-head { padding-top: max(8px, env(safe-area-inset-top, 0px)); }\n}\n@media (max-width: 720px) {\n    .af-window { font-size: 14px; }\n    /* 16px в полях ввода: иначе мобильные браузеры приближают страницу при фокусе */\n    .af-overlay input, .af-overlay textarea, .af-overlay select,\n    .af-ta-sec, .af-ta-first, .af-sec-row .af-input-line { font-size: 16px; }\n    .af-tabs { padding: 0 4px; }\n    .af-tab { flex: 1 1 0; justify-content: center; padding: 10px 4px; gap: 5px; font-size: .88em; }\n    .af-body { grid-template-columns: minmax(0, 1fr); padding: 10px; gap: 12px; }\n    .af-meter { top: -10px; }\n    .af-lib-grid { grid-template-columns: minmax(0, 1fr); padding: 10px; }\n    .af-lib-bar { padding: 10px 10px 0; }\n    .af-settings-body { padding: 10px; }\n    .af-group { padding: 10px; }\n    /* нижняя панель: одна строка, у второстепенных кнопок только иконки */\n    .af-foot { flex-wrap: nowrap; gap: 6px; padding: 8px 10px max(8px, env(safe-area-inset-bottom, 0px)); }\n    .af-foot .af-btn { flex: 1 1 0; min-width: 40px; padding: 8px 6px; }\n    .af-foot .af-btn .af-bl { display: none; }\n    .af-foot .af-primary { flex: 3 1 0; }\n    .af-foot .af-primary .af-bl { display: inline; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n    .af-avatar { width: 72px; height: 96px; }\n}\n@media (max-height: 520px) {\n    .af-head { padding-bottom: 4px; }\n    .af-tab { padding: 6px 10px; }\n    .af-foot { padding-top: 6px; }\n    .af-btn { min-height: 34px; }\n}\n\n/* Режим: персонаж / персона */\n.af-overlay .af-hide { display: none !important; }\n.af-seg { display: grid; grid-template-columns: 1fr 1fr; padding: 3px; gap: 3px; background: var(--af-panel); border: 1px solid color-mix(in srgb, var(--af-text) 14%, transparent); border-radius: 10px; }\n.af-seg button { display: flex; align-items: center; justify-content: center; gap: 8px; min-width: 0; border: none; background: transparent; color: var(--af-text); opacity: .7; font: inherit; font-weight: 600; padding: 8px 10px; border-radius: 8px; cursor: pointer; }\n.af-seg button.af-active { background: var(--af-accent); color: var(--af-on-accent); opacity: 1; }\n.af-seg button span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.af-badge { flex: none; font-size: .7em; font-weight: 600; padding: 1px 8px; border-radius: 999px; background: color-mix(in srgb, var(--af-accent) 25%, transparent); color: var(--af-accent); vertical-align: middle; }\n\n/* ── AUForge ── */\n.af-select { appearance: auto; }\n.af-chips { display: flex; flex-wrap: wrap; gap: 6px; }\n.af-chip {\n    display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font: inherit; font-size: .9em;\n    padding: 6px 12px; min-height: 36px; border-radius: 999px; color: var(--af-text);\n    background: var(--af-panel); border: 1px solid color-mix(in srgb, var(--af-text) 20%, transparent);\n}\n.af-chip.af-active { border-color: var(--af-accent); background: color-mix(in srgb, var(--af-accent) 22%, var(--af-panel)); }\n.af-chip i { color: var(--af-accent); }\n.af-src { display: flex; flex-direction: column; gap: 4px; }\n.af-res-head { font-weight: 700; opacity: .9; }\n.af-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }\n.af-card .af-label { margin-top: 4px; }\n.af-ta-auto { resize: none; overflow: hidden; font-size: 14px; }\n.af-entry { display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 8px;\n    background: color-mix(in srgb, var(--af-panel) 70%, transparent); border: 1px solid color-mix(in srgb, var(--af-text) 10%, transparent); }\n.af-entry.af-off { opacity: .5; }\n.af-entry-top { display: flex; align-items: center; gap: 8px; }\n.af-entry-top .af-input-line { flex: 1; min-width: 0; }\n.af-entry input[type=\"checkbox\"] { accent-color: var(--af-accent); width: 18px; height: 18px; flex: none; }\n.af-hist { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; padding: 12px 14px; display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 10px; align-content: start; }\n.af-hist > .af-empty { grid-column: 1 / -1; }\n.af-hist-note { padding: 6px 14px 10px; text-align: center; }\n#af_settings .menu_button { width: 100%; }\n@media (max-width: 720px) { .af-hist { grid-template-columns: minmax(0, 1fr); padding: 10px; } }\n";

/* ═══ data ═══ */
const KEY = 'auforge';

const GROUPS = {
    real: { ru: 'Реальность и эпохи', en: 'Reality & eras' },
    fantasy: { ru: 'Фэнтези и мистика', en: 'Fantasy & supernatural' },
    scifi: { ru: 'Фантастика и постапокалипсис', en: 'Sci-fi & post-apocalypse' },
    fandom: { ru: 'Известные франшизы', en: 'Well-known franchises' },
};

/** Пресеты вселенных: p — описание для модели (на английском, чтобы не зависеть от языка результата). */
const UNIVERSES = [
    { id: 'modern', g: 'real', ru: 'Современность', en: 'Modern day',
      p: 'Contemporary everyday life in a present-day city: smartphones, jobs, rent, social media, public transport, cafes and apartments. No supernatural elements. Grounded, believable settings and professions.' },
    { id: 'rusreal', g: 'real', ru: 'Русреал', en: 'Russian realism',
      p: 'Realistic contemporary Russia: panel apartment blocks, courtyards, metro and minibuses, small shops, dachas, bureaucracy, wages and loans, family obligations, a big city or a regional small town. Authentic Russian names, speech, humor and customs. No fantasy elements.' },
    { id: 'medieval', g: 'real', ru: 'Средневековье', en: 'Medieval',
      p: 'Medieval Europe with a grounded, no-magic or very low-magic feel: feudal lords and vassals, villages, guilds, monasteries, castles, markets, knights, famine and plague, church authority. Roles and titles fit the period; speech is plainer and less modern.' },
    { id: 'victorian', g: 'real', ru: 'Викторианская эпоха', en: 'Victorian era',
      p: '19th-century Britain: rigid class society, gaslit streets, factories and soot, etiquette, servants and gentry, newspapers, early railways, scandals and propriety.' },
    { id: 'wildwest', g: 'real', ru: 'Дикий Запад', en: 'Wild West',
      p: 'The American frontier in the 1870s-80s: dusty towns, saloons, railroads, ranches, sheriffs and outlaws, gold and land disputes, lawlessness at the edge of civilization.' },
    { id: 'samurai', g: 'real', ru: 'Феодальная Япония', en: 'Feudal Japan',
      p: 'Feudal Japan (Sengoku to Edo): daimyo and samurai clans, ronin, shrines and temples, villages, merchants and artisans, honor codes, castle towns, political intrigue.' },
    { id: 'ancient', g: 'real', ru: 'Античность', en: 'Antiquity',
      p: 'The ancient Mediterranean (Rome or Greece): city-states or an empire, senators and slaves, legions, forums, gladiators, temples and oracles, trade by sea, politics and philosophy.' },
    { id: 'noir', g: 'real', ru: 'Нуар 1940-х', en: '1940s noir',
      p: 'A rainy 1940s big city: private detectives, femmes fatales, corrupt police, jazz clubs, smoke-filled offices, organized crime, cynical narration and moral grayness.' },
    { id: 'school', g: 'real', ru: 'Школа / академия', en: 'School / academy',
      p: 'A school or university campus: classes, exams, clubs, dormitories, teachers and rivals, cliques, festivals, first loves, student-life problems and secrets.' },
    { id: 'mafia', g: 'real', ru: 'Мафия и криминал', en: 'Mafia & crime',
      p: 'A crime-syndicate world: families and territories, loyalty and betrayal, protection rackets, smuggling, corrupt officials, rival gangs, debts and favors, violence behind a respectable face.' },
    { id: 'fantasy', g: 'fantasy', ru: 'Высокое фэнтези', en: 'High fantasy',
      p: 'A classic high-fantasy world: magic is real, kingdoms and empires, elves/dwarves/orcs and other races, mages guilds, dragons, ancient ruins, quests and prophecies.' },
    { id: 'isekai', g: 'fantasy', ru: 'Исекай', en: 'Isekai world',
      p: 'An isekai-style fantasy world with game-like structure: adventurer guilds with ranks, levels and skills, dungeons, monsters, a demon lord and heroes, taverns and quest boards. The character is a native of this world.' },
    { id: 'paranormal', g: 'fantasy', ru: 'Скрытый мир нечисти', en: 'Hidden supernatural world',
      p: 'The modern world with a hidden supernatural society: vampires, werewolves, witches and fae living among humans under secret treaties, territories, covens and packs, masquerade rules.' },
    { id: 'fairytale', g: 'fantasy', ru: 'Сказка', en: 'Fairy tale',
      p: 'A fairy-tale world: enchanted forests, talking animals, witches and kings, curses and blessings, magical objects, simple moral stakes with a darker folk undertone.' },
    { id: 'cyberpunk', g: 'scifi', ru: 'Киберпанк', en: 'Cyberpunk',
      p: 'A neon megacity ruled by megacorporations: cybernetic implants, hackers, street gangs, AI, surveillance, rain and holograms, extreme inequality, mercenaries and fixers.' },
    { id: 'postapoc', g: 'scifi', ru: 'Постапокалипсис', en: 'Post-apocalypse',
      p: 'A world after a collapse: ruined cities, scarce food, water and fuel, settlements and caravans, raiders, scavengers, mutated wildlife or radiation, survival and fragile communities.' },
    { id: 'space', g: 'scifi', ru: 'Космоопера', en: 'Space opera',
      p: 'A galactic setting: starships, space stations, interstellar empires and federations, alien species, smugglers, pilots and diplomats, faster-than-light travel, frontier colonies.' },
    { id: 'zombie', g: 'scifi', ru: 'Зомби-апокалипсис', en: 'Zombie apocalypse',
      p: 'The modern world weeks or months after a zombie outbreak: infected hordes, fortified shelters, scavenging runs, small groups of survivors, trust issues, dwindling supplies.' },
    { id: 'steampunk', g: 'scifi', ru: 'Стимпанк', en: 'Steampunk',
      p: 'An industrial-age world of steam and brass: airships, clockwork automata, inventors and aristocrats, soot-covered cities, guilds, goggles and gadgets.' },
    { id: 'harrypotter', g: 'fandom', ru: 'Гарри Поттер (мир магов)', en: 'Harry Potter (wizarding world)',
      p: 'The wizarding world of Harry Potter: hidden magical Britain, a magic school with four houses, wands, spells and potions, a Ministry of Magic, magical creatures, Muggle-born and pure-blood society. Use the setting, institutions and tone; do not make the character a canon figure of the franchise and keep canon characters out unless the request asks for them.' },
    { id: 'hungergames', g: 'fandom', ru: 'Голодные игры', en: 'The Hunger Games',
      p: 'Panem from The Hunger Games: a wealthy Capitol ruling twelve poor districts, the yearly televised Games, reaping, tributes, sponsors and stylists, scarcity, surveillance and brewing rebellion. Use the setting, institutions and tone; do not make the character a canon figure of the franchise and keep canon characters out unless the request asks for them.' },
    { id: 'custom', g: 'custom', ru: 'Своя вселенная (описать самому)', en: 'Custom universe (describe it yourself)', p: '' },
];

const DETAIL_WORDS = { short: 45, medium: 90, long: 160 };

const DEFAULT_DRAFT = {
    charAvatar: '', universe: 'modern', custom: '', univBook: '', request: '',
    srcSel: {}, srcExtra: [], avatar: '', result: null,
};

const DEFAULTS = {
    lang: 'ru', theme: 'auto', profileId: '', maxResponse: 4200,
    outLang: 'auto', keepName: true,
    inc: { card: true, characters: true, events: true },
    cardFields: { description: true, personality: true, scenario: true, first_mes: true, mes_example: true },
    entryDetail: 'medium', maxEntries: 20, chunkTokens: 4000, univTokens: 2500,
    inventIfEmpty: true, inventCount: 6, bindUnivBook: false,
    draft: DEFAULT_DRAFT, history: [],
};

const THEMES = [
    { id: 'auto', bg: '#17171d', ac: '#f6f1e7' },
    { id: 'midnight', bg: '#17171d', ac: '#a07cf0' },
    { id: 'rose', bg: '#1f1519', ac: '#e0709a' },
    { id: 'forest', bg: '#111a16', ac: '#5fbf8a' },
    { id: 'paper', bg: '#f6f1e7', ac: '#9a5b2e' },
];

function fillDefaults(target, defaults) {
    for (const [k, v] of Object.entries(defaults)) {
        if (target[k] === undefined) target[k] = structuredClone(v);
        else if (v && typeof v === 'object' && !Array.isArray(v) && target[k] && typeof target[k] === 'object') fillDefaults(target[k], v);
    }
}
/** Всегда возвращает один и тот же объект настроек (замыкания не теряют изменения). */
function getSettings() {
    const store = SillyTavern.getContext().extensionSettings;
    if (!store[KEY] || typeof store[KEY] !== 'object') store[KEY] = {};
    const s = store[KEY];
    fillDefaults(s, DEFAULTS);
    if (!Array.isArray(s.history)) s.history = [];
    return s;
}
const saveSettings = () => SillyTavern.getContext().saveSettingsDebounced();

/* ═══ api ═══ */
const stctx = () => SillyTavern.getContext();

async function postJSON(url, body = {}) {
    const r = await fetch(url, { method: 'POST', headers: stctx().getRequestHeaders(), body: JSON.stringify(body), cache: 'no-cache' });
    if (!r.ok) throw new Error(`${url}: ${r.status} ${r.statusText}`);
    return r;
}

/** Модуль World Info Таверны (для списка лорбуков и привязки). Может быть недоступен: тогда работаем без него. */
let wiModule;
async function getWI() {
    if (wiModule !== undefined) return wiModule;
    try { wiModule = await import('/scripts/world-info.js'); } catch { wiModule = null; }
    return wiModule;
}

const listProfiles = () => stctx().extensionSettings?.connectionManager?.profiles ?? [];

/** Запрос идёт через профиль Connection Manager: ключи остаются внутри Таверны. */
async function requestModel(profileId, messages, maxTokens, signal) {
    const { ConnectionManagerRequestService: Service, extensionSettings } = stctx();
    if (!Service) throw new Error('NO_SERVICE');
    const id = profileId || extensionSettings?.connectionManager?.selectedProfile;
    if (!id) throw new Error('NO_PROFILE');
    const res = await Service.sendRequest(id, messages, maxTokens, { stream: false, signal, includePreset: true, includeInstruct: true });
    const text = typeof res === 'string' ? res : (res?.content ?? '');
    return String(text).replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
}

async function countTokens(text) {
    try { const fn = stctx().getTokenCountAsync; if (fn) return await fn(text); } catch { /* fallthrough */ }
    return Math.ceil(String(text).length / 3.5);
}

/* ── персонажи ── */
const listCharacters = () => (stctx().characters || []).map((c, i) => ({ i, name: c.name || c.avatar, avatar: c.avatar }));

function normalizeChar(j, c) {
    const d = j?.data || {};
    const pick = (k) => String(d[k] ?? j?.[k] ?? c?.[k] ?? '');
    const tags = [d.tags, j?.tags, c?.tags].find(Array.isArray) || [];
    return {
        avatar: c.avatar, name: pick('name'), description: pick('description'), personality: pick('personality'),
        scenario: pick('scenario'), first_mes: pick('first_mes'), mes_example: pick('mes_example'),
        system_prompt: pick('system_prompt'), post_history_instructions: pick('post_history_instructions'),
        creator_notes: pick('creator_notes'), creator: pick('creator'), character_version: pick('character_version'),
        tags: tags.filter(x => typeof x === 'string'),
        world: String(d.extensions?.world ?? c?.data?.extensions?.world ?? ''),
        embeddedBook: d.character_book || c?.data?.character_book || null,
    };
}

/** В новых версиях Таверны список персонажей «облегчённый», поэтому полную карточку берём отдельным запросом. */
async function loadFullCharacter(c) {
    try {
        const r = await postJSON('/api/characters/get', { avatar_url: c.avatar });
        return normalizeChar(await r.json(), c);
    } catch (e) {
        console.warn('[AUForge] /api/characters/get failed, using list data', e);
        return normalizeChar(c, c);
    }
}

/* ── лорбуки ── */
async function listWorlds() {
    try { const m = await getWI(); if (Array.isArray(m?.world_names) && m.world_names.length) return [...m.world_names]; } catch { /* next */ }
    try { const j = await (await postJSON('/api/settings/get')).json(); if (Array.isArray(j.world_names)) return [...j.world_names]; } catch { /* next */ }
    return [...document.querySelectorAll('#world_editor_select option, #world_info option')]
        .map(o => o.textContent.trim()).filter(x => x && !x.startsWith('---'));
}

async function loadBook(name) {
    const j = await (await postJSON('/api/worldinfo/get', { name })).json();
    return j && j.entries ? j : { entries: {} };
}

/** Приводит записи лорбука Таверны (и встроенного character_book) к единому виду. */
function normEntries(book, label) {
    const list = Array.isArray(book?.entries) ? book.entries : Object.values(book?.entries || {});
    return list.map(e => ({
        book: label,
        title: String(e.comment || e.name || '').trim(),
        keys: (Array.isArray(e.key) ? e.key : Array.isArray(e.keys) ? e.keys : []).filter(Boolean).map(String),
        content: String(e.content || '').trim(),
        constant: !!e.constant,
    })).filter(e => e.content);
}

function makeEntry(uid, { title, keys, content, constant = false, order = 100 }) {
    return {
        uid, key: keys, keysecondary: [], comment: title, content, constant, vectorized: false, selective: true, selectiveLogic: 0,
        addMemo: true, order, position: 0, disable: false, ignoreBudget: false, excludeRecursion: false, preventRecursion: false,
        matchPersonaDescription: false, matchCharacterDescription: false, matchCharacterPersonality: false,
        matchCharacterDepthPrompt: false, matchScenario: false, matchCreatorNotes: false, delayUntilRecursion: 0,
        probability: 100, useProbability: true, depth: 4, outletName: '', group: '', groupOverride: false, groupWeight: 100,
        scanDepth: null, caseSensitive: null, matchWholeWords: null, useGroupScoring: null, automationId: '',
        role: null, sticky: null, cooldown: null, delay: null, triggers: [], displayIndex: uid,
    };
}

async function saveBook(name, stEntries) {
    const entries = {};
    stEntries.forEach((e, i) => { entries[i] = { ...e, uid: i, displayIndex: i }; });
    await postJSON('/api/worldinfo/edit', { name, data: { entries } });
}

async function refreshWorldList() {
    try {
        const fn = stctx().updateWorldInfoList || (await getWI())?.updateWorldInfoList;
        if (fn) await fn();
    } catch (e) { console.warn('[AUForge] world list refresh failed', e); }
}

/** Лорбуки, привязанные к персонажу: основной, дополнительные (charLore) и встроенный. */
async function boundBooks(full) {
    const names = [];
    if (full.world) names.push(full.world);
    try {
        const m = await getWI();
        const fileName = String(full.avatar || '').replace(/\.[^/.]+$/, '');
        const entry = (m?.world_info?.charLore || []).find(e => e.name === fileName);
        for (const n of entry?.extraBooks || []) if (!names.includes(n)) names.push(n);
    } catch { /* без дополнительных */ }
    return names;
}

/** Привязывает ещё один лорбук к персонажу как дополнительный. Возвращает true при успехе. */
async function bindExtraBook(avatarFile, bookName) {
    try {
        const m = await getWI();
        if (!m?.world_info) return false;
        const fileName = String(avatarFile).replace(/\.[^/.]+$/, '');
        const wi = m.world_info;
        if (!Array.isArray(wi.charLore)) wi.charLore = [];
        let entry = wi.charLore.find(e => e.name === fileName);
        if (!entry) { entry = { name: fileName, extraBooks: [] }; wi.charLore.push(entry); }
        if (!entry.extraBooks.includes(bookName)) entry.extraBooks.push(bookName);
        stctx().saveSettingsDebounced();
        return true;
    } catch (e) { console.warn('[AUForge] bind extra book failed', e); return false; }
}

async function fetchAvatarBlob(avatar) {
    try {
        const r = await fetch(`/characters/${encodeURIComponent(avatar)}`, { cache: 'no-cache' });
        return r.ok ? await r.blob() : null;
    } catch { return null; }
}

async function createCharacter(f) {
    const fd = new FormData();
    const set = (k, v) => fd.append(k, v ?? '');
    set('ch_name', f.name); set('description', f.description); set('personality', f.personality);
    set('scenario', f.scenario); set('first_mes', f.first_mes); set('mes_example', f.mes_example);
    set('system_prompt', f.system_prompt); set('post_history_instructions', f.post_history_instructions);
    set('creator_notes', f.creator_notes); set('creator', f.creator || 'AUForge'); set('character_version', f.character_version);
    set('tags', (f.tags || []).join(',')); set('world', f.world || '');
    set('talkativeness', '0.5'); set('fav', 'false');
    if (f.avatarBlob) fd.append('avatar', f.avatarBlob, 'avatar.png');
    const r = await fetch('/api/characters/create', {
        method: 'POST', headers: stctx().getRequestHeaders({ omitContentType: true }), body: fd, cache: 'no-cache',
    });
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    const avatar = (await r.text()).trim();
    try { await stctx().getCharacters(); } catch { /* список обновится позже */ }
    return avatar;
}

/* ── прочее ── */
function shrinkImage(file, max = 768, quality = 0.85) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
            const img = new Image();
            img.onerror = reject;
            img.onload = () => {
                const k = Math.min(1, max / Math.max(img.width, img.height));
                const cv = document.createElement('canvas');
                cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
                cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                resolve(cv.toDataURL('image/png'));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}
async function copyText(text) {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return; } } catch { /* fallback */ }
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
}
function downloadJson(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ═══ prompts ═══ */
const CARD_FIELDS = ['description', 'personality', 'scenario', 'first_mes', 'mes_example'];
const approxTokens = (text) => Math.ceil(String(text).length / 3.5);
const clip = (text, n) => (String(text).length > n ? `${String(text).slice(0, n)}…` : String(text));

function langInfo(s, sample) {
    if (s.outLang === 'ru') return { code: 'ru', name: 'Russian' };
    if (s.outLang === 'en') return { code: 'en', name: 'English' };
    const cyr = (sample.match(/[А-Яа-яЁё]/g) || []).length;
    const lat = (sample.match(/[A-Za-z]/g) || []).length;
    return cyr > lat * 0.5 ? { code: 'ru', name: 'Russian' } : { code: 'en', name: 'English' };
}

function universeInfo(d, code) {
    const u = UNIVERSES.find(x => x.id === d.universe) || UNIVERSES[0];
    const custom = d.custom.trim();
    if (u.id === 'custom') return { id: u.id, label: clip(custom.split('\n')[0] || 'Custom universe', 80), text: custom };
    return { id: u.id, label: code === 'ru' ? u.ru.replace(/ \(.*\)$/, '') : u.en.replace(/ \(.*\)$/, ''), text: u.p + (custom ? `\nAdditional notes from the user: ${custom}` : '') };
}

/** Сжатая выжимка лорбука вселенной: постоянные записи первыми, объём ограничен токенами. */
async function digestBook(name, tokenCap) {
    const entries = normEntries(await loadBook(name), name).sort((a, b) => Number(b.constant) - Number(a.constant));
    const out = [];
    let used = 0;
    for (const e of entries) {
        const line = `- ${e.title || e.keys[0] || '?'}${e.keys.length ? ` (${e.keys.slice(0, 4).join(', ')})` : ''}: ${clip(e.content.replace(/\s+/g, ' '), 450)}`;
        const cost = approxTokens(line);
        if (used + cost > tokenCap) break;
        out.push(line); used += cost;
    }
    return out.join('\n');
}

function universeBlock(uni, ubook) {
    let b = `TARGET UNIVERSE: ${uni.label}\n${uni.text}`;
    if (ubook) b += `\n\nUNIVERSE LOREBOOK (canon of the target universe; follow it where it applies and combine it with the description above):\n${ubook}`;
    return b;
}

function nameRule(s, name) {
    return s.keepName
        ? `Keep the character's name "${name}" unchanged.`
        : `Keep the name "${name}" unless it clearly does not fit the universe; if you change it, keep it recognizable (same sound, a local equivalent).`;
}

/* ── карточка ── */
function buildCardMessages(s, d, full, uni, ubook, lang, titles) {
    const fields = CARD_FIELDS.filter(f => s.cardFields[f] && (full[f].trim() || f === 'first_mes'));
    const sys = [
        'You adapt roleplay character cards into alternate-universe (AU) versions, like fanfiction AUs.',
        'Rules:',
        '1. Transplant the character into the target universe: keep their core personality, voice, quirks and the essence of their relationships, but rebuild occupation, setting, backstory, social circle and wardrobe so they fit that world naturally.',
        '2. The AU character has no memory of the original universe or of other versions of themselves. Never mention the original world, its events or lore unless they make sense inside the AU.',
        '3. Keep each field\'s original format and style (prose, lists, PList/W++, markdown, asterisks) and roughly its original length, unless the user\'s request says otherwise.',
        '4. Keep the macros {{char}} and {{user}} exactly as they are. {{user}} always stays the player.',
        `5. ${nameRule(s, full.name)}`,
        '6. The user\'s request has the highest priority: apply every change it asks for.',
        fields.includes('first_mes') ? '7. first_mes is an opening message for the roleplay in the AU: same style and similar length as the original (about 120-200 words if the original is empty), and it never speaks, acts or thinks for {{user}}.' : '',
        `8. Write in ${lang.name}.`,
        `9. Output ONLY these fields, each wrapped in its own tag, with no commentary: ${(s.keepName ? fields : ['name', ...fields]).map(f => `<${f}>…</${f}>`).join(' ')}`,
    ].filter(Boolean).join('\n');

    let user = `${universeBlock(uni, ubook)}\n\nUSER REQUEST: ${d.request.trim() || '(none: adapt it yourself in the most natural way)'}`;
    user += '\n\nORIGINAL CARD:';
    user += `\n<name>${full.name}</name>`;
    for (const f of CARD_FIELDS) if (full[f].trim()) user += `\n<${f}>\n${full[f].trim()}\n</${f}>`;
    if (titles.length) user += `\n\nTITLES OF LOREBOOK ENTRIES TIED TO THIS CHARACTER (for context only):\n${titles.slice(0, 40).join('; ')}`;
    return { messages: [{ role: 'system', content: sys }, { role: 'user', content: user }], fields };
}

/** Достаёт поля из ответа вида <tag>…</tag>; незакрытые теги тоже понимает. */
function parseTagged(text, names) {
    const clean = String(text).replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/```[a-z]*/gi, '');
    const re = new RegExp(`<(${names.join('|')})>`, 'gi');
    const marks = [...clean.matchAll(re)].map(m => ({ name: m[1].toLowerCase(), start: m.index, end: m.index + m[0].length }));
    const out = {};
    marks.forEach((m, i) => {
        const nextStart = i + 1 < marks.length ? marks[i + 1].start : clean.length;
        let body = clean.slice(m.end, nextStart);
        const close = body.search(new RegExp(`</${m.name}>`, 'i'));
        if (close >= 0) body = body.slice(0, close);
        out[m.name] = body.replace(/<\/?\w+>\s*$/, '').trim();
    });
    return out;
}

/* ── записи лорбука ── */
const TYPE_RULES = {
    character: 'character: a named person or creature closely tied to the main character (family, friends, lovers, rivals, mentors, colleagues, enemies, key acquaintances).',
    event: 'event: an important past or present event, incident or turning point in the main character\'s life or surroundings (not general world lore, geography, items or rules).',
};

function entryRules(s, types, lang, mode, count) {
    const w = DETAIL_WORDS[s.entryDetail] || 90;
    const lines = [
        'You adapt lorebook entries of a roleplay character into an alternate universe (AU).',
        mode === 'adapt'
            ? 'You get the AU version of the main character, the universe description and a batch of entries from the original lorebook(s). Pick only the entries of the requested types that matter for the main character and rewrite them for the AU.'
            : 'The main character has no usable lorebook. Using the AU character card and the universe, invent the people and events closest to the main character.',
        'Requested types:',
        ...types.map(t => `- ${TYPE_RULES[t]}`),
        'Skip everything else, including entries about the main character themself and generic world lore.',
        'Rules:',
        '1. Every picked entry is rebuilt as an AU version: same relationship to the main character and the same dramatic role, but a new setting, occupation, history and names where natural. Everyone in the AU is unaware of their other-universe versions.',
        `2. Content: compact third-person facts, at most ${w} words, no preamble. Refer to the main character as {{char}} and the player as {{user}}.`,
        '3. Keys: 3-6 trigger words (the name, aliases, nicknames, roles) in the output language, comma-separated.',
        '4. The user\'s request has priority.',
        `5. Write in ${lang.name}.`,
        mode === 'adapt' ? `6. At most ${count} entries from this batch. If nothing fits, output exactly: NONE` : `6. Create ${count} entries in total, spread across the requested types.`,
        'Output ONLY entries in this exact format and nothing else:',
        '<entry type="character"><title>Name</title><keys>a, b, c</keys><content>text</content></entry>',
        '(type is "character" or "event")',
    ];
    return lines.join('\n');
}

function buildEntryMessages(s, d, { types, lang, uni, ubook, cardDigest, batch, mode, count, mainName }) {
    const sys = entryRules(s, types, lang, mode, count);
    let user = `${universeBlock(uni, ubook)}\n\nUSER REQUEST: ${d.request.trim() || '(none)'}\n\nAU MAIN CHARACTER ({{char}} = ${mainName}):\n${cardDigest}`;
    if (mode === 'adapt') {
        user += `\n\nORIGINAL LOREBOOK ENTRIES (batch):\n${batch}`;
    }
    return [{ role: 'system', content: sys }, { role: 'user', content: user }];
}

function formatBatchItem(e, n) {
    return `#${n} [${e.book}] ${e.title || e.keys[0] || '(untitled)'}${e.keys.length ? ` | keys: ${e.keys.slice(0, 5).join(', ')}` : ''}\n${clip(e.content, 1200)}`;
}

/** Делит записи на пачки по примерному числу токенов. */
function chunkEntries(entries, tokenCap) {
    const chunks = [];
    let cur = [], used = 0;
    for (const e of entries) {
        const cost = approxTokens(formatBatchItem(e, 0));
        if (cur.length && used + cost > tokenCap) { chunks.push(cur); cur = []; used = 0; }
        cur.push(e); used += cost;
    }
    if (cur.length) chunks.push(cur);
    return chunks;
}

function parseEntries(text) {
    const clean = String(text).replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/```[a-z]*/gi, '');
    const out = [];
    const re = /<entry\b([^>]*)>([\s\S]*?)(?=<\/entry>|<entry\b|$)/gi;
    for (const m of clean.matchAll(re)) {
        const type = /type\s*=\s*["']?(\w+)/i.exec(m[1])?.[1]?.toLowerCase();
        const f = parseTagged(m[2], ['title', 'keys', 'content']);
        if (!f.title || !f.content) continue;
        out.push({
            type: type === 'event' ? 'event' : 'character',
            title: f.title.trim(),
            keys: (f.keys || '').split(/[,;]/).map(x => x.trim()).filter(Boolean),
            content: f.content.trim(),
            on: true,
        });
    }
    return out;
}

/** Правило мира: всегда первая запись каждого создаваемого лорбука (постоянная). */
function ruleText(lang, srcName, uniLabel, parts) {
    if (lang === 'ru') {
        let t = `[Правило мира (АУ): это альтернативная вселенная (АУ) по персонажу ${srcName}, действие происходит в мире «${uniLabel}». {{char}} живёт в этом мире и ничего не знает о жизни в оригинальной вселенной и о других своих версиях.`;
        if (parts.characters) t += ' Окружающие {{char}} персонажи тоже не знают о своих версиях из других вселенных: все они АУ-версии, адаптированные под этот мир.';
        if (parts.events) t += ' События, описанные здесь, адаптированы под АУ; события оригинального канона в этом мире не происходили, если не указаны здесь.';
        return `${t}]`;
    }
    let t = `[AU world rule: this is an alternate-universe (AU) version of ${srcName}, set in "${uniLabel}". {{char}} lives in this world and has no knowledge of any life in the original universe or of other versions of themselves.`;
    if (parts.characters) t += ' The people around {{char}} are likewise unaware of their counterparts in other universes: every character here is an AU version adapted to this world.';
    if (parts.events) t += ' The events described here are adapted to this AU; the original canon events never happened in this world unless listed here.';
    return `${t}]`;
}

const safeName = (x) => String(x).replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, '_').replace(/_+/g, '_').slice(0, 60) || 'AU';

/* ═══ ui: окно, источник, генерация ═══ */
const EMB = '__embedded__';
let overlay = null;
const st = { tab: 'create', busy: false, abort: null, full: null, worlds: [], srcNames: [], detected: [] };

const qs = (sel) => overlay.querySelector(sel);
const draft = () => getSettings().draft;
function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
}
const toast = (type, msg) => window.toastr?.[type]?.(msg);
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const abortError = () => Object.assign(new Error('aborted'), { name: 'AbortError' });
const persist = () => saveSettings();

function autosize(ta) {
    if (!ta || !ta.scrollHeight) return;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight + 2}px`;
}
const autosizeAll = () => overlay?.querySelectorAll('.af-ta-auto').forEach(autosize);

/* ───────────── окно ───────────── */

function fitOverlay() {
    if (!overlay) return;
    const w = document.documentElement.clientWidth || window.innerWidth;
    const h = window.innerHeight;
    overlay.style.width = w > 100 ? `${w}px` : '100vw';
    overlay.style.height = h > 100 ? `${h}px` : '100vh';
}
function injectStyles() {
    document.getElementById('af-style')?.remove();
    const s = document.createElement('style');
    s.id = 'af-style';
    s.textContent = AF_CSS;
    document.head.appendChild(s);
}
function initGlobalHandlers() {
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay?.classList.contains('af-open')) closeWindow(); });
    window.addEventListener('resize', fitOverlay);
    window.addEventListener('orientationchange', () => setTimeout(fitOverlay, 250));
}
function openWindow(tab) {
    try {
        if (!overlay) buildWindow();
        fitOverlay();
        switchTab(typeof tab === 'string' ? tab : st.tab);
        overlay.classList.add('af-open');
        document.body.classList.add('af-lock');
        const r = qs('.af-window').getBoundingClientRect();
        if (getComputedStyle(overlay).position !== 'fixed') toast('error', 'AUForge: стили не применились');
        else if (r.width < 50 || r.height < 50) toast('error', `AUForge: окно имеет размер ${Math.round(r.width)}×${Math.round(r.height)}`);
        refreshAll();
    } catch (e) {
        console.error('[AUForge] open failed', e);
        toast('error', `AUForge: ${e?.message || e}`);
        destroyWindow();
        document.body.classList.remove('af-lock');
    }
}
function destroyWindow() { overlay?.remove(); overlay = null; }
function closeWindow() { overlay?.classList.remove('af-open'); document.body.classList.remove('af-lock'); }

function switchTab(name) {
    st.tab = name;
    overlay.querySelectorAll('.af-tab').forEach(b => b.classList.toggle('af-active', b.dataset.tab === name));
    overlay.querySelectorAll('.af-view').forEach(v => v.classList.toggle('af-active', v.id === `af-v-${name}`));
    if (name === 'history') renderHistory();
    if (name === 'settings') buildSettingsView();
    if (name === 'create') requestAnimationFrame(autosizeAll);
}

function buildWindow() {
    overlay = el('div', 'af-overlay');
    overlay.innerHTML = `
    <div class="af-window" role="dialog" aria-modal="true">
      <div class="af-head">
        <div class="af-title"><i class="fa-solid fa-infinity"></i><span>${t('title')}</span></div>
        <div class="af-head-actions">
          <button class="af-icon-btn" id="af-clear" data-act title="${t('clearAll')}"><i class="fa-solid fa-eraser"></i></button>
          <button class="af-icon-btn" id="af-close" title="${t('close')}"><i class="fa-solid fa-xmark"></i></button>
        </div>
      </div>
      <div class="af-tabs">
        <button class="af-tab" data-tab="create"><i class="fa-solid fa-wand-magic-sparkles"></i><span>${t('tabCreate')}</span></button>
        <button class="af-tab" data-tab="history"><i class="fa-solid fa-clock-rotate-left"></i><span>${t('tabHistory')}</span></button>
        <button class="af-tab" data-tab="settings"><i class="fa-solid fa-gear"></i><span>${t('tabSettings')}</span></button>
      </div>

      <div class="af-view" id="af-v-create">
        <div class="af-body">
          <div class="af-col af-input">
            <label class="af-label" for="af-char">${t('srcChar')}</label>
            <select id="af-char" class="af-select"></select>
            <div class="af-note" id="af-charinfo"></div>

            <label class="af-label" for="af-univ">${t('universe')}</label>
            <select id="af-univ" class="af-select"></select>
            <label class="af-label" id="af-custom-label" for="af-custom"></label>
            <textarea id="af-custom" class="af-ta" rows="3"></textarea>

            <label class="af-label" for="af-ubook">${t('univBook')}</label>
            <select id="af-ubook" class="af-select"></select>
            <div class="af-note">${t('univBookHint')}</div>

            <label class="af-label" for="af-req">${t('request')}</label>
            <textarea id="af-req" class="af-ta" rows="5"></textarea>

            <div class="af-label">${t('include')}</div>
            <div class="af-chips" id="af-chips"></div>

            <div class="af-label">${t('srcBooks')}</div>
            <div class="af-src" id="af-src"></div>
            <select id="af-addbook" class="af-select"></select>

            <div class="af-label">${t('avatar')}</div>
            <div class="af-avatar-row">
              <div class="af-avatar" id="af-avatar"></div>
              <div class="af-avatar-side">
                <div class="af-note" id="af-avatar-note"></div>
                <div class="af-row">
                  <button class="af-btn af-small" id="af-pick-avatar" data-act><i class="fa-solid fa-image"></i> ${t('avatarPick')}</button>
                  <button class="af-btn af-small" id="af-reset-avatar" data-act>${t('avatarReset')}</button>
                  <input type="file" id="af-avatar-file" accept="image/*" hidden>
                </div>
              </div>
            </div>

            <div class="af-row">
              <button class="af-btn af-primary" id="af-gen" data-act><i class="fa-solid fa-wand-magic-sparkles"></i> ${t('generate')}</button>
              <button class="af-btn af-danger" id="af-cancel" hidden>${t('cancel')}</button>
            </div>
            <div class="af-status" id="af-status"></div>
          </div>
          <div class="af-col af-output">
            <div id="af-result"></div>
            <div class="af-empty" id="af-empty">${t('resultEmpty')}</div>
          </div>
        </div>
        <div class="af-foot">
          <button class="af-btn" id="af-save" data-act title="${t('save')}"><i class="fa-solid fa-floppy-disk"></i><span class="af-bl">${t('save')}</span></button>
          <button class="af-btn" id="af-export" data-act title="${t('exportCard')}"><i class="fa-solid fa-file-export"></i><span class="af-bl">${t('exportCard')}</span></button>
          <button class="af-btn af-primary" id="af-create" data-act title="${t('create')}"><i class="fa-solid fa-user-plus"></i><span class="af-bl">${t('create')}</span></button>
        </div>
      </div>

      <div class="af-view" id="af-v-history">
        <div class="af-hist" id="af-hist"></div>
        <div class="af-note af-hist-note">${t('histNote')}</div>
      </div>
      <div class="af-view" id="af-v-settings"><div class="af-settings-body" id="af-settings-body"></div></div>
    </div>`;
    document.body.appendChild(overlay);
    overlay.dataset.theme = getSettings().theme;

    qs('#af-custom').placeholder = t('univCustomPh');
    qs('#af-req').placeholder = t('requestPh');
    overlay.querySelectorAll('.af-tab').forEach(b => { b.onclick = () => switchTab(b.dataset.tab); });
    qs('#af-close').onclick = closeWindow;
    overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) closeWindow(); });

    qs('#af-char').onchange = (e) => onCharChange(e.target.value);
    qs('#af-univ').onchange = (e) => { draft().universe = e.target.value; persist(); updateUnivUI(); };
    qs('#af-custom').oninput = (e) => { draft().custom = e.target.value; persist(); };
    qs('#af-ubook').onchange = (e) => { draft().univBook = e.target.value; persist(); };
    qs('#af-req').oninput = (e) => { draft().request = e.target.value; persist(); };
    qs('#af-addbook').onchange = (e) => {
        const v = e.target.value;
        if (v && !st.srcNames.includes(v)) {
            const d = draft();
            d.srcExtra = [...new Set([...d.srcExtra, v])];
            d.srcSel[v] = true;
            persist(); refreshSourceList();
        }
        e.target.value = '';
    };
    qs('#af-pick-avatar').onclick = () => qs('#af-avatar-file').click();
    qs('#af-avatar-file').onchange = onPickAvatar;
    qs('#af-reset-avatar').onclick = () => { draft().avatar = ''; persist(); renderAvatar(); };
    qs('#af-gen').onclick = doGenerate;
    qs('#af-cancel').onclick = () => st.abort?.abort();
    qs('#af-save').onclick = doSaveHistory;
    qs('#af-export').onclick = doExport;
    qs('#af-create').onclick = () => doCreate(draft().result);
    qs('#af-clear').onclick = () => {
        if (!window.confirm(t('clearConfirm'))) return;
        draft().result = null; persist(); renderResult(); setStatus('');
    };

    fillUniverseSelect();
    updateUnivUI();
    renderChips();
    renderResult();
}

/* ───────────── состояние ───────────── */

function setBusy(on, msg = '') {
    st.busy = on;
    overlay?.querySelectorAll('[data-act]').forEach(b => { b.disabled = on; });
    if (overlay) { qs('#af-cancel').hidden = !on; setStatus(msg); }
}
function setStatus(msg, isErr = false) {
    if (!overlay) return;
    const el_ = qs('#af-status');
    el_.textContent = msg;
    el_.classList.toggle('af-err', isErr);
}
function errText(e) {
    if (e?.name === 'AbortError') return t('cancelled');
    const m = String(e?.message || e);
    if (m === 'NO_PROFILE') return t('errNoProfile');
    if (m === 'NO_SERVICE') return t('errNoService');
    return t('errFailed', { msg: m });
}
async function run(fn) {
    if (st.busy) return;
    st.abort = new AbortController();
    setBusy(true, '');
    let msg = t('done'), isErr = false;
    try {
        const warn = await fn(st.abort.signal);
        if (warn) { msg = warn; isErr = true; }
    } catch (e) {
        console.error('[AUForge]', e);
        msg = errText(e); isErr = true;
    } finally {
        setBusy(false);
        setStatus(msg, isErr);
        if (isErr) toast('error', msg);
        st.abort = null;
    }
}

/* ───────────── поля источника ───────────── */

function fillUniverseSelect() {
    const sel = qs('#af-univ');
    sel.innerHTML = '';
    const d = draft();
    for (const [g, names] of Object.entries(GROUPS)) {
        const og = document.createElement('optgroup');
        og.label = getLangCode() === 'ru' ? names.ru : names.en;
        for (const u of UNIVERSES.filter(x => x.g === g)) {
            const o = el('option', '', getLangCode() === 'ru' ? u.ru : u.en);
            o.value = u.id; og.appendChild(o);
        }
        sel.appendChild(og);
    }
    const custom = UNIVERSES.find(x => x.id === 'custom');
    const o = el('option', '', getLangCode() === 'ru' ? custom.ru : custom.en);
    o.value = 'custom';
    sel.appendChild(o);
    sel.value = d.universe;
}
function updateUnivUI() {
    const d = draft();
    qs('#af-custom-label').textContent = d.universe === 'custom' ? t('univCustomLabel') : t('univExtraLabel');
    qs('#af-custom').value = d.custom;
    qs('#af-req').value = d.request;
}

async function refreshAll() {
    if (!overlay) return;
    const d = draft();
    fillCharSelect();
    try { st.worlds = await listWorlds(); } catch { st.worlds = []; }
    fillBookSelects();
    if (!st.full || st.full.avatar !== d.charAvatar) await onCharChange(qs('#af-char').value, true);
    else refreshSourceList();
    renderAvatar();
}

function fillCharSelect() {
    const sel = qs('#af-char');
    const d = draft();
    const chars = listCharacters().sort((a, b) => a.name.localeCompare(b.name));
    sel.innerHTML = '';
    const ph = el('option', '', chars.length ? t('srcCharPh') : t('noChars'));
    ph.value = '';
    sel.appendChild(ph);
    for (const c of chars) { const o = el('option', '', c.name); o.value = String(c.i); sel.appendChild(o); }
    const all = stctx().characters || [];
    let idx = all.findIndex(c => c.avatar === d.charAvatar);
    if (idx < 0 && stctx().characterId !== undefined && stctx().characterId !== null && !d.charAvatar) idx = Number(stctx().characterId);
    sel.value = idx >= 0 && all[idx] ? String(idx) : '';
}

function fillBookSelects() {
    const d = draft();
    const ub = qs('#af-ubook');
    ub.innerHTML = '';
    const none = el('option', '', t('univBookNone')); none.value = '';
    ub.appendChild(none);
    for (const w of st.worlds) { const o = el('option', '', w); o.value = w; ub.appendChild(o); }
    ub.value = st.worlds.includes(d.univBook) ? d.univBook : '';
    if (ub.value !== d.univBook) { d.univBook = ub.value; persist(); }
}

async function onCharChange(value, silent = false) {
    const d = draft();
    const all = stctx().characters || [];
    const c = value !== '' && value != null ? all[Number(value)] : null;
    if (!c) { st.full = null; d.charAvatar = ''; qs('#af-charinfo').textContent = ''; refreshSourceList(); renderAvatar(); return; }
    if (!silent || d.charAvatar !== c.avatar) { d.srcSel = {}; d.srcExtra = []; }
    d.charAvatar = c.avatar;
    persist();
    qs('#af-charinfo').textContent = '…';
    st.full = await loadFullCharacter(c);
    const detected = await boundBooks(st.full);
    st.detected = detected;
    if (st.full.embeddedBook && normEntries(st.full.embeddedBook, 'embedded').length) st.detected = [...detected, EMB];
    for (const n of st.detected) if (d.srcSel[n] === undefined) d.srcSel[n] = true;
    persist();
    refreshSourceList();
    renderAvatar();
    const tokens = approxTokens([st.full.description, st.full.personality, st.full.scenario, st.full.first_mes, st.full.mes_example].join('\n'));
    qs('#af-charinfo').textContent = t('charInfo', { n: tokens, b: st.detected.length });
}

function refreshSourceList() {
    if (!overlay) return;
    const d = draft();
    st.srcNames = [...new Set([...(st.detected || []), ...d.srcExtra])];
    const box = qs('#af-src');
    box.innerHTML = '';
    if (!st.srcNames.length) box.appendChild(el('div', 'af-note', t('srcBooksNone')));
    for (const n of st.srcNames) {
        const lbl = el('label', 'af-check');
        const cb = document.createElement('input');
        cb.type = 'checkbox'; cb.checked = d.srcSel[n] !== false;
        cb.onchange = () => { d.srcSel[n] = cb.checked; persist(); };
        lbl.append(cb, el('span', '', n === EMB ? t('srcEmbedded') : n));
        box.appendChild(lbl);
    }
    const add = qs('#af-addbook');
    add.innerHTML = '';
    const ph = el('option', '', t('srcAdd')); ph.value = '';
    add.appendChild(ph);
    for (const w of st.worlds.filter(x => !st.srcNames.includes(x))) { const o = el('option', '', w); o.value = w; add.appendChild(o); }
}

function renderChips() {
    const s = getSettings();
    const box = qs('#af-chips');
    box.innerHTML = '';
    for (const [k, label] of [['card', 'chipCard'], ['characters', 'chipChars'], ['events', 'chipEvents']]) {
        const b = el('button', 'af-chip');
        b.type = 'button';
        b.classList.toggle('af-active', !!s.inc[k]);
        b.innerHTML = `<i class="fa-solid ${s.inc[k] ? 'fa-square-check' : 'fa-square'}"></i> ${t(label)}`;
        b.onclick = () => { s.inc[k] = !s.inc[k]; persist(); renderChips(); };
        box.appendChild(b);
    }
}

async function onPickAvatar(e) {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try { draft().avatar = await shrinkImage(f, 512); persist(); renderAvatar(); } catch (err) { console.warn(err); }
}
function renderAvatar() {
    if (!overlay) return;
    const d = draft();
    const box = qs('#af-avatar');
    box.innerHTML = '';
    const src = d.avatar || (st.full?.avatar ? `/characters/${encodeURIComponent(st.full.avatar)}` : '');
    if (src) { const im = document.createElement('img'); im.src = src; im.alt = ''; box.appendChild(im); }
    else box.innerHTML = '<i class="fa-solid fa-user"></i>';
    qs('#af-avatar-note').textContent = d.avatar ? t('avatarCustom') : t('avatarOrig');
}

/* ───────────── генерация ───────────── */

async function collectSource(d, full) {
    const out = [];
    for (const name of st.srcNames) {
        if (d.srcSel[name] === false) continue;
        try {
            if (name === EMB) out.push(...normEntries(full.embeddedBook, 'embedded'));
            else out.push(...normEntries(await loadBook(name), name));
        } catch (e) { console.warn('[AUForge] book load failed', name, e); }
    }
    return out;
}

async function adaptCard(s, d, full, ctx, signal, titles) {
    const { messages, fields } = buildCardMessages(s, d, full, ctx.uni, ctx.ubook, ctx.lang, titles);
    const text = await requestModel(s.profileId, messages, s.maxResponse, signal);
    const parsed = parseTagged(text, ['name', ...CARD_FIELDS]);
    if (!fields.some(f => parsed[f])) throw new Error(t('errParse'));
    const card = { name: s.keepName ? full.name : (parsed.name || full.name) };
    for (const f of CARD_FIELDS) card[f] = fields.includes(f) && parsed[f] ? parsed[f] : full[f];
    return card;
}

const TYPE_KEY = { character: 'characters', event: 'events' };

async function adaptEntries(s, d, ctx, srcEntries, types, signal, progress) {
    let found = [];
    if (srcEntries.length) {
        const chunks = chunkEntries(srcEntries, s.chunkTokens);
        const per = Math.max(3, Math.ceil(s.maxEntries / chunks.length) + 2);
        for (let i = 0; i < chunks.length; i++) {
            if (signal.aborted) throw abortError();
            progress(t('stBatch', { i: i + 1, n: chunks.length }));
            const batch = chunks[i].map((e, j) => formatBatchItem(e, j + 1)).join('\n\n');
            const msgs = buildEntryMessages(s, d, { ...ctx, types, batch, mode: 'adapt', count: per });
            found.push(...parseEntries(await requestModel(s.profileId, msgs, s.maxResponse, signal)));
        }
    }
    found = found.filter(e => types.includes(e.type));
    const missing = types.filter(ty => !found.some(e => e.type === ty));
    if (s.inventIfEmpty && missing.length) {
        if (signal.aborted) throw abortError();
        progress(t('stInvent'));
        const msgs = buildEntryMessages(s, d, { ...ctx, types: missing, batch: '', mode: 'invent', count: s.inventCount });
        found.push(...parseEntries(await requestModel(s.profileId, msgs, s.maxResponse, signal)).filter(e => missing.includes(e.type)));
    }
    const out = { character: [], event: [] };
    const seen = new Set();
    for (const e of found) {
        const k = `${e.type}:${e.title.toLowerCase()}`;
        if (seen.has(k) || out[e.type].length >= s.maxEntries) continue;
        seen.add(k); out[e.type].push(e);
    }
    return out;
}

const cardDigest = (card) => clip([card.name, card.description, card.personality].filter(Boolean).join('\n'), 1800);
const baseBookName = (r, key) => `${safeName(r.card?.name || r.srcName)}_AU_${r.uniId}_${key}`;

async function buildContext(s, d, full) {
    const lang = langInfo(s, [full.description, full.personality, full.first_mes].join(' '));
    const uni = universeInfo(d, lang.code);
    let ubook = '';
    if (d.univBook) { try { ubook = await digestBook(d.univBook, s.univTokens); } catch (e) { console.warn('[AUForge] universe book failed', e); } }
    return { lang, uni, ubook };
}

function doGenerate() {
    const s = getSettings(), d = s.draft;
    if (!st.full) { setStatus(t('errNoChar'), true); return; }
    if (!s.inc.card && !s.inc.characters && !s.inc.events) { setStatus(t('errNothingOn'), true); return; }
    if (d.universe === 'custom' && !d.custom.trim()) { setStatus(t('errNoUniv'), true); return; }
    return run(async (signal) => {
        const full = st.full;
        setStatus(t('stUniv'));
        const base = await buildContext(s, d, full);
        const srcEntries = await collectSource(d, full);
        const res = {
            id: newId(), createdAt: Date.now(), srcAvatar: full.avatar, srcName: full.name,
            uniId: base.uni.id, uniLabel: base.uni.label, lang: base.lang.code,
            orig: { system_prompt: full.system_prompt, post_history_instructions: full.post_history_instructions, creator_notes: full.creator_notes, character_version: full.character_version, tags: full.tags },
            card: null, characters: null, events: null,
        };
        if (s.inc.card) {
            setStatus(t('stCard'));
            res.card = await adaptCard(s, d, full, base, signal, srcEntries.map(e => e.title || e.keys[0]).filter(Boolean));
        }
        const types = [s.inc.characters && 'character', s.inc.events && 'event'].filter(Boolean);
        if (types.length) {
            const mainCard = res.card || { name: full.name, description: full.description, personality: full.personality };
            const ctx = { lang: base.lang, uni: base.uni, ubook: base.ubook, cardDigest: cardDigest(mainCard), mainName: mainCard.name };
            const out = await adaptEntries(s, d, ctx, srcEntries, types, signal, setStatus);
            for (const ty of types) res[TYPE_KEY[ty]] = { name: baseBookName(res, TYPE_KEY[ty]), entries: out[ty] };
        }
        d.result = res;
        addHistory(res);
        persist();
        renderResult();
        const empty = ['characters', 'events'].filter(k => res[k] && !res[k].entries.length).map(k => t(k === 'characters' ? 'bookChars' : 'bookEvents'));
        return empty.length ? t('warnEmptyBooks', { list: empty.join(', ') }) : '';
    });
}

function regenCard() {
    const s = getSettings(), d = s.draft, r = d.result;
    if (!r || !st.full || st.full.avatar !== r.srcAvatar) { setStatus(t('errNeedSrc'), true); return; }
    return run(async (signal) => {
        const base = await buildContext(s, d, st.full);
        const srcEntries = await collectSource(d, st.full);
        r.card = await adaptCard(s, d, st.full, base, signal, srcEntries.map(e => e.title || e.keys[0]).filter(Boolean));
        persist(); renderResult();
    });
}

function regenBook(key) {
    const s = getSettings(), d = s.draft, r = d.result;
    if (!r || !st.full || st.full.avatar !== r.srcAvatar) { setStatus(t('errNeedSrc'), true); return; }
    const type = key === 'characters' ? 'character' : 'event';
    return run(async (signal) => {
        const base = await buildContext(s, d, st.full);
        const card = r.card || { name: st.full.name, description: st.full.description, personality: st.full.personality };
        const ctx = { lang: base.lang, uni: base.uni, ubook: base.ubook, cardDigest: cardDigest(card), mainName: card.name };
        const out = await adaptEntries(s, d, ctx, await collectSource(d, st.full), [type], signal, setStatus);
        r[key] = { name: r[key]?.name || baseBookName(r, key), entries: out[type] };
        persist(); renderResult();
    });
}

/* ═══ ui: результат, создание, история, настройки ═══ */
const FIELD_LABEL = { description: 'fDescription', personality: 'fPersonality', scenario: 'fScenario', first_mes: 'fFirst', mes_example: 'fExample' };
const BOOK_LABEL = { characters: 'bookChars', events: 'bookEvents' };

function renderResult() {
    if (!overlay) return;
    const r = draft().result;
    const box = qs('#af-result');
    box.innerHTML = '';
    qs('#af-empty').hidden = !!r;
    if (!r) return;
    box.appendChild(el('div', 'af-res-head', t('resHead', { src: r.srcName, uni: r.uniLabel })));
    if (r.card) box.appendChild(cardBox(r));
    for (const key of ['characters', 'events']) if (r[key]) box.appendChild(bookBox(r, key));
    requestAnimationFrame(autosizeAll);
}

function cardBox(r) {
    const card = el('div', 'af-card');
    const head = el('div', 'af-card-head');
    head.appendChild(el('div', 'af-card-title', t('cardTitle')));
    const rb = el('button', 'af-btn af-small');
    rb.dataset.act = '';
    rb.innerHTML = `<i class="fa-solid fa-rotate"></i> ${t('regenCard')}`;
    rb.onclick = regenCard;
    head.appendChild(rb);
    card.appendChild(head);

    card.appendChild(el('label', 'af-label', t('fName')));
    const name = el('input', 'af-input-line');
    name.type = 'text'; name.value = r.card.name;
    name.oninput = () => { r.card.name = name.value; persist(); };
    card.appendChild(name);

    for (const f of CARD_FIELDS) {
        if (!r.card[f] && !getSettings().cardFields[f]) continue;
        card.appendChild(el('label', 'af-label', t(FIELD_LABEL[f])));
        const ta = el('textarea', 'af-ta af-ta-auto');
        ta.value = r.card[f] || '';
        ta.oninput = () => { r.card[f] = ta.value; autosize(ta); persist(); };
        card.appendChild(ta);
    }
    return card;
}

function bookBox(r, key) {
    const b = r[key];
    const box = el('div', 'af-card');
    const head = el('div', 'af-card-head');
    head.appendChild(el('div', 'af-card-title', `${t(BOOK_LABEL[key])} (${b.entries.filter(e => e.on).length})`));
    const acts = el('div', 'af-row');
    const rb = el('button', 'af-btn af-small');
    rb.dataset.act = '';
    rb.innerHTML = `<i class="fa-solid fa-rotate"></i> ${t('regenBook')}`;
    rb.onclick = () => regenBook(key);
    const jb = el('button', 'af-btn af-small');
    jb.innerHTML = '<i class="fa-solid fa-file-export"></i> JSON';
    jb.onclick = () => downloadJson(`${safeName(b.name)}.json`, bookFile(r, key));
    acts.append(rb, jb);
    head.appendChild(acts);
    box.appendChild(head);

    box.appendChild(el('label', 'af-label', t('bookName')));
    const nm = el('input', 'af-input-line');
    nm.type = 'text'; nm.value = b.name;
    nm.oninput = () => { b.name = nm.value; persist(); };
    box.appendChild(nm);

    if (!b.entries.length) box.appendChild(el('div', 'af-note', t('entriesNone')));
    b.entries.forEach((e, idx) => box.appendChild(entryRow(r, key, idx)));

    const add = el('button', 'af-btn af-small');
    add.innerHTML = `<i class="fa-solid fa-plus"></i> ${t('addEntry')}`;
    add.onclick = () => { b.entries.push({ type: key === 'characters' ? 'character' : 'event', title: '', keys: [], content: '', on: true }); persist(); renderResult(); };
    box.appendChild(add);
    return box;
}

function entryRow(r, key, idx) {
    const b = r[key];
    const e = b.entries[idx];
    const row = el('div', 'af-entry');
    row.classList.toggle('af-off', !e.on);
    const top = el('div', 'af-entry-top');
    const cb = document.createElement('input');
    cb.type = 'checkbox'; cb.checked = e.on;
    cb.onchange = () => { e.on = cb.checked; row.classList.toggle('af-off', !e.on); persist(); };
    const ti = el('input', 'af-input-line');
    ti.type = 'text'; ti.value = e.title; ti.placeholder = t('entryTitle');
    ti.oninput = () => { e.title = ti.value; persist(); };
    const del = el('button', 'af-icon-btn');
    del.innerHTML = '<i class="fa-solid fa-trash-can"></i>'; del.title = t('delete');
    del.onclick = () => { b.entries.splice(idx, 1); persist(); renderResult(); };
    top.append(cb, ti, del);
    const ki = el('input', 'af-input-line');
    ki.type = 'text'; ki.value = e.keys.join(', '); ki.placeholder = t('entryKeys');
    ki.oninput = () => { e.keys = ki.value.split(/[,;]/).map(x => x.trim()).filter(Boolean); persist(); };
    const ta = el('textarea', 'af-ta af-ta-auto');
    ta.value = e.content; ta.placeholder = t('entryContent');
    ta.oninput = () => { e.content = ta.value; autosize(ta); persist(); };
    row.append(top, ki, ta);
    return row;
}

/** Файл лорбука в формате Таверны (правило мира первой записью). */
function bookFile(r, key) {
    const b = r[key];
    const parts = { characters: key === 'characters', events: key === 'events' };
    const rule = makeEntry(0, { title: 'AU RULE', keys: [], content: ruleText(r.lang, r.srcName, r.uniLabel, parts), constant: true });
    const list = [rule, ...b.entries.filter(e => e.on && e.title.trim() && e.content.trim()).map((e, i) => makeEntry(i + 1, { title: e.title.trim(), keys: e.keys, content: e.content.trim() }))];
    const entries = {};
    list.forEach((e, i) => { entries[i] = e; });
    return { entries };
}

/* ───────────── создание в Таверне ───────────── */

async function uniqueBookName(base, existing) {
    const taken = new Set(existing.map(x => x.toLowerCase()));
    let name = safeName(base), n = 2;
    while (taken.has(name.toLowerCase())) name = `${safeName(base)}_${n++}`;
    return name;
}

async function doCreate(r) {
    if (!r) { setStatus(t('errNoResult'), true); return; }
    if (st.busy) return;
    setBusy(true, t('creating'));
    const s = getSettings(), d = s.draft;
    const warn = [], done = [];
    try {
        st.worlds = await listWorlds();
        const made = {};
        for (const key of ['characters', 'events']) {
            const b = r[key];
            if (!b) continue;
            const usable = b.entries.filter(e => e.on && e.title.trim() && e.content.trim());
            if (!usable.length) { warn.push(t('warnNoBook', { what: t(BOOK_LABEL[key]) })); continue; }
            const name = await uniqueBookName(b.name || baseBookName(r, key), st.worlds);
            const file = bookFile(r, key);
            await saveBook(name, Object.values(file.entries));
            st.worlds.push(name);
            made[key] = name;
            done.push(`${t(BOOK_LABEL[key])}: ${name}`);
        }
        await refreshWorldList();

        if (r.card) {
            const blob = d.avatar && r.srcAvatar === d.charAvatar ? await (await fetch(d.avatar)).blob() : await fetchAvatarBlob(r.srcAvatar);
            const tags = [...new Set([...(r.orig?.tags || []), 'AU', r.uniLabel])];
            const avatarFile = await createCharacter({
                name: r.card.name, description: r.card.description, personality: r.card.personality, scenario: r.card.scenario,
                first_mes: r.card.first_mes, mes_example: r.card.mes_example,
                system_prompt: r.orig?.system_prompt, post_history_instructions: r.orig?.post_history_instructions,
                creator_notes: `AU of "${r.srcName}" in "${r.uniLabel}". Created with AUForge.`,
                character_version: r.orig?.character_version, tags,
                world: made.characters || made.events || '', avatarBlob: blob,
            });
            done.unshift(`${t('cardTitle')}: ${r.card.name}`);
            const extras = [];
            if (made.characters && made.events) extras.push(made.events);
            if (s.bindUnivBook && d.univBook) extras.push(d.univBook);
            for (const n of extras) if (!(await bindExtraBook(avatarFile, n))) warn.push(t('warnBind', { name: n }));
        } else if (Object.keys(made).length) warn.push(t('warnNoCard'));

        if (!done.length) { setStatus(t('errNothingMade'), true); return; }
        const msg = t('created', { what: done.join('; ') });
        setStatus(msg);
        toast('success', msg);
        for (const w of warn) toast('warning', w);
        if (warn.length) setStatus(`${msg} ${warn.join(' ')}`);
        fillCharSelect();
    } catch (e) {
        console.error('[AUForge] create failed', e);
        const msg = t('errCreate', { msg: e.message });
        setStatus(msg, true);
        toast('error', msg);
    } finally {
        setBusy(false, overlay ? qs('#af-status').textContent : '');
    }
}

function doExport() {
    const r = draft().result;
    if (!r?.card) { setStatus(t('errNoCard'), true); return; }
    const c = r.card;
    downloadJson(`${safeName(c.name)}_AU.json`, {
        spec: 'chara_card_v2', spec_version: '2.0',
        data: {
            name: c.name, description: c.description, personality: c.personality, scenario: c.scenario,
            first_mes: c.first_mes, mes_example: c.mes_example, creator_notes: `AU of "${r.srcName}" in "${r.uniLabel}".`,
            system_prompt: r.orig?.system_prompt || '', post_history_instructions: r.orig?.post_history_instructions || '',
            alternate_greetings: [], tags: [...new Set([...(r.orig?.tags || []), 'AU', r.uniLabel])],
            creator: 'AUForge', character_version: '1.0', extensions: {},
        },
    });
}

/* ───────────── история ───────────── */

function addHistory(res) {
    const s = getSettings();
    const snap = structuredClone(res);
    const i = s.history.findIndex(x => x.id === snap.id);
    if (i >= 0) s.history[i] = snap; else s.history.unshift(snap);
    s.history = s.history.slice(0, 30);
}
function doSaveHistory() {
    const r = draft().result;
    if (!r) { setStatus(t('errNoResult'), true); return; }
    addHistory(r); persist();
    setStatus(t('saved'));
    toast('success', t('saved'));
}
function iconBtn(icon, title, fn, cls = '') {
    const b = el('button', `af-icon-btn af-lib-btn ${cls}`);
    b.title = title; b.innerHTML = `<i class="fa-solid ${icon}"></i>`; b.onclick = fn;
    return b;
}
function renderHistory() {
    if (!overlay) return;
    const s = getSettings();
    const box = qs('#af-hist');
    box.innerHTML = '';
    if (!s.history.length) { box.appendChild(el('div', 'af-empty', t('histEmpty'))); return; }
    for (const h of s.history) {
        const card = el('div', 'af-lib-card');
        const info = el('div', 'af-lib-info');
        info.appendChild(el('div', 'af-lib-name', h.card?.name || h.srcName));
        info.appendChild(el('div', 'af-note', `${h.uniLabel} · ${new Date(h.createdAt).toLocaleDateString(getLangCode() === 'ru' ? 'ru-RU' : 'en-GB')}`));
        const parts = [];
        if (h.card) parts.push(t('chipCard'));
        if (h.characters) parts.push(`${t('chipChars')} ${h.characters.entries.length}`);
        if (h.events) parts.push(`${t('chipEvents')} ${h.events.entries.length}`);
        info.appendChild(el('div', 'af-lib-snippet', parts.join(' · ')));
        const acts = el('div', 'af-lib-actions');
        acts.append(
            iconBtn('fa-pen-to-square', t('histOpen'), () => { s.draft.result = structuredClone(h); persist(); renderResult(); switchTab('create'); }),
            iconBtn('fa-user-plus', t('histCreate'), () => doCreate(structuredClone(h))),
            iconBtn('fa-trash-can', t('delete'), () => {
                if (!window.confirm(t('histDeleteConfirm', { name: h.card?.name || h.srcName }))) return;
                s.history = s.history.filter(x => x.id !== h.id); persist(); renderHistory();
            }, 'af-danger-text'),
        );
        card.append(info, acts);
        box.appendChild(card);
    }
}

/* ───────────── настройки ───────────── */

const thKey = (id) => `th${id[0].toUpperCase()}${id.slice(1)}`;

function buildSettingsView() {
    const s = getSettings();
    const box = qs('#af-settings-body');
    box.innerHTML = '';
    const group = (title) => { const g = el('div', 'af-group'); g.appendChild(el('div', 'af-group-title', title)); box.appendChild(g); return g; };
    const field = (g, label, ctrl, hint) => {
        const w = el('div', 'af-field');
        w.appendChild(el('span', 'af-field-label', label)); w.appendChild(ctrl);
        if (hint) w.appendChild(el('small', 'af-note', hint));
        g.appendChild(w); return w;
    };
    const select = (obj, key, opts, after) => {
        const sel = el('select', 'af-select');
        for (const [v, l] of opts) { const o = el('option', '', l); o.value = v; sel.appendChild(o); }
        sel.value = obj[key];
        sel.onchange = () => { obj[key] = sel.value; persist(); after?.(sel.value); };
        return sel;
    };
    const number = (key, min, max, step) => {
        const i = el('input', 'af-input-line');
        i.type = 'number'; i.min = min; i.max = max; i.step = step; i.value = s[key];
        i.onchange = () => { const v = Math.min(max, Math.max(min, parseInt(i.value, 10) || DEFAULTS[key])); i.value = v; s[key] = v; persist(); };
        return i;
    };
    const check = (label, obj, key, after) => {
        const w = el('label', 'af-check');
        const cb = document.createElement('input');
        cb.type = 'checkbox'; cb.checked = !!obj[key];
        cb.onchange = () => { obj[key] = cb.checked; persist(); after?.(); };
        w.append(cb, el('span', '', label)); return w;
    };

    let g = group(t('gGeneral'));
    field(g, t('sLang'), select(s, 'lang', [['ru', 'Русский'], ['en', 'English']], (v) => {
        setLang(v); destroyWindow(); openWindow('settings'); document.dispatchEvent(new CustomEvent('af-lang'));
    }));
    const profOpts = [['', t('sProfileCur')], ...listProfiles().map(p => [p.id, p.name])];
    if (s.profileId && !profOpts.some(o => o[0] === s.profileId)) s.profileId = '';
    field(g, t('sProfile'), select(s, 'profileId', profOpts), t('sProfileNote'));

    g = group(t('gTheme'));
    const sw = el('div', 'af-swatches');
    for (const th of THEMES) {
        const b = el('button', 'af-swatch');
        b.type = 'button';
        b.style.setProperty('--sw-bg', th.bg); b.style.setProperty('--sw-ac', th.ac);
        if (th.id === 'auto') b.classList.add('af-sw-auto');
        b.classList.toggle('af-active', s.theme === th.id);
        b.append(el('span', 'af-sw-dot'), el('span', 'af-sw-name', t(thKey(th.id))));
        b.onclick = () => {
            s.theme = th.id; persist(); overlay.dataset.theme = th.id;
            sw.querySelectorAll('.af-swatch').forEach(x => x.classList.toggle('af-active', x === b));
        };
        sw.appendChild(b);
    }
    g.append(sw, el('small', 'af-note', t('thAutoH')));

    g = group(t('gOutput'));
    field(g, t('sOutLang'), select(s, 'outLang', [['auto', t('oAuto')], ['ru', t('oRu')], ['en', t('oEn')]]));
    g.appendChild(check(t('sKeepName'), s, 'keepName'));

    g = group(t('gInclude'));
    g.appendChild(el('div', 'af-field-label', t('sCardFields')));
    const fg = el('div', 'af-s-sections');
    for (const f of CARD_FIELDS) fg.appendChild(check(t(FIELD_LABEL[f]), s.cardFields, f));
    g.appendChild(fg);
    g.appendChild(check(t('chipCard'), s.inc, 'card', renderChips));
    g.appendChild(check(t('chipChars'), s.inc, 'characters', renderChips));
    g.appendChild(check(t('chipEvents'), s.inc, 'events', renderChips));

    g = group(t('gBooks'));
    field(g, t('sDetail'), select(s, 'entryDetail', [['short', t('dShort')], ['medium', t('dMedium')], ['long', t('dLong')]]));
    const grid = el('div', 'af-s-grid');
    field(grid, t('sMaxEntries'), number('maxEntries', 3, 60, 1));
    field(grid, t('sChunk'), number('chunkTokens', 1000, 12000, 500));
    field(grid, t('sUniv'), number('univTokens', 500, 8000, 250));
    field(grid, t('sInventN'), number('inventCount', 2, 15, 1));
    g.appendChild(grid);
    g.appendChild(check(t('sInvent'), s, 'inventIfEmpty'));
    g.appendChild(check(t('sBind'), s, 'bindUnivBook'));

    g = group(t('gGen'));
    field(g, t('sMax'), number('maxResponse', 1000, 32000, 200));
}

/* Панель в Extensions: только кнопка открытия */
function mountSettings() {
    document.getElementById('af_settings')?.remove();
    const root = el('div');
    root.id = 'af_settings';
    root.innerHTML = `
    <div class="inline-drawer">
      <div class="inline-drawer-toggle inline-drawer-header">
        <b>AUForge — ${t('title')}</b>
        <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
      </div>
      <div class="inline-drawer-content">
        <button class="menu_button" id="af_s_open"><i class="fa-solid fa-infinity"></i> ${t('sOpen')}</button>
      </div>
    </div>`;
    (document.getElementById('extensions_settings2') || document.getElementById('extensions_settings')).appendChild(root);
    root.querySelector('#af_s_open').onclick = () => openWindow();
}

/* ═══ entry ═══ */
function addMenuButton() {
    const menu = document.getElementById('extensionsMenu');
    if (!menu) { setTimeout(addMenuButton, 500); return; }
    let item = document.getElementById('af_wand');
    if (!item) {
        item = document.createElement('div');
        item.id = 'af_wand';
        item.className = 'list-group-item flex-container flexGap5';
        item.innerHTML = '<div class="fa-solid fa-infinity extensionsMenuExtensionButton"></div><span></span>';
        item.addEventListener('click', () => openWindow());
        menu.appendChild(item);
    }
    item.querySelector('span').textContent = t('menu');
}

function registerSlash() {
    try {
        const { SlashCommandParser, SlashCommand } = SillyTavern.getContext();
        SlashCommandParser.addCommandObject(SlashCommand.fromProps({
            name: 'auforge',
            callback: () => { openWindow(); return ''; },
            helpString: 'Open AUForge (alternate universe builder).',
        }));
    } catch (e) { console.warn('[AUForge] slash command not registered', e); }
}

jQuery(() => {
    injectStyles();
    setLang(getSettings().lang);
    mountSettings();
    addMenuButton();
    registerSlash();
    initGlobalHandlers();
    document.addEventListener('af-lang', () => { addMenuButton(); mountSettings(); });
});
