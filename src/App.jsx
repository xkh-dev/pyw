import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ITEM_STATE,
  deriveItemState,
  getMonthGridDateKeys,
  getWeekDateKeys,
} from '../shared/item-state.js';
import {
  SPACES,
  selectBoard,
  selectSpace,
  stepNavigation,
} from '../shared/navigation.js';
import BoardSelector from './components/BoardSelector.jsx';
import ItemCard from './components/ItemCard.jsx';
import SpacesBar from './components/SpacesBar.jsx';
import { t } from './i18n/en.js';
import {
  formatDayNumber,
  formatMonthYear,
  formatShortDate,
  formatWeekdayShort,
} from './i18n/format.js';
import {
  SAMPLE_BOARDS,
  SAMPLE_ITEMS,
  SAMPLE_TIME_ZONE,
  SAMPLE_TODAY_KEY,
} from './preview/sampleData.js';

const THEME_STORAGE_KEY = 'pyw.theme';
const ALL_BOARD_IDS = ['all', ...SAMPLE_BOARDS.map((b) => b.id)];

function readInitialTheme() {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      return stored;
    }
  } catch {
    // Ignore storage errors in restricted previews.
  }
  return 'system';
}

function resolveTheme(theme) {
  if (theme === 'light' || theme === 'dark') {
    return theme;
  }
  const tgScheme = window.Telegram?.WebApp?.colorScheme;
  if (tgScheme === 'light' || tgScheme === 'dark') {
    return tgScheme;
  }
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export default function App() {
  const [nav, setNav] = useState({
    space: SPACES.PLANS,
    boardId: 'all',
  });
  const [theme, setTheme] = useState(readInitialTheme);
  const [selectedDate, setSelectedDate] = useState(SAMPLE_TODAY_KEY);
  const [calendarExpanded, setCalendarExpanded] = useState(false);
  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const mainRef = useRef(null);
  const touchStartRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2400);
  };

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    tg?.ready?.();
    tg?.expand?.();
  }, []);

  useEffect(() => {
    const applyTheme = () => {
      const resolved = resolveTheme(theme);
      document.documentElement.setAttribute('data-theme', resolved);
    };

    applyTheme();
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted previews.
    }

    const media = window.matchMedia?.('(prefers-color-scheme: dark)');
    const handleSystemChange = () => {
      if (theme === 'system') {
        applyTheme();
      }
    };
    media?.addEventListener?.('change', handleSystemChange);
    return () => {
      media?.removeEventListener?.('change', handleSystemChange);
    };
  }, [theme]);

  useEffect(() => () => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
  }, []);

  const boardTimeZones = useMemo(() => {
    const map = {};
    for (const board of SAMPLE_BOARDS) {
      map[board.id] = board.timeZone;
    }
    return map;
  }, []);

  const visibleItems = useMemo(() => {
    const filtered =
      nav.boardId === 'all'
        ? SAMPLE_ITEMS
        : SAMPLE_ITEMS.filter((item) => item.boardId === nav.boardId);

    return filtered.map((item) => ({
      item,
      state: deriveItemState(item, boardTimeZones[item.boardId] || SAMPLE_TIME_ZONE),
    }));
  }, [nav.boardId, boardTimeZones]);

  const pinnedIdeas = useMemo(
    () =>
      visibleItems.filter(
        ({ item, state }) => state === ITEM_STATE.IDEA && item.pinned
      ),
    [visibleItems]
  );

  const regularIdeas = useMemo(
    () =>
      visibleItems.filter(
        ({ item, state }) => state === ITEM_STATE.IDEA && !item.pinned
      ),
    [visibleItems]
  );

  const memories = useMemo(
    () =>
      visibleItems
        .filter(({ state }) => state === ITEM_STATE.MEMORY)
        .sort((a, b) => (b.item.date || '').localeCompare(a.item.date || '')),
    [visibleItems]
  );

  const plansByDate = useMemo(() => {
    const grouped = new Map();
    for (const entry of visibleItems) {
      if (entry.state !== ITEM_STATE.PLAN || !entry.item.date) {
        continue;
      }
      const list = grouped.get(entry.item.date) || [];
      list.push(entry);
      grouped.set(entry.item.date, list);
    }
    for (const list of grouped.values()) {
      list.sort((a, b) =>
        (a.item.startTime || '').localeCompare(b.item.startTime || '')
      );
    }
    return grouped;
  }, [visibleItems]);

  const weekKeys = useMemo(() => getWeekDateKeys(selectedDate), [selectedDate]);
  const monthKeys = useMemo(() => getMonthGridDateKeys(selectedDate), [selectedDate]);
  const selectedMonthPrefix = selectedDate.slice(0, 7);
  const calendarKeys = calendarExpanded ? monthKeys : weekKeys;

  const memoriesPreviewText = memories.length
    ? memories
        .slice(0, 2)
        .map(({ item }) => item.title)
        .join(' · ')
    : t('ideas.memoriesEmpty');

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) {
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      scrollTop: mainRef.current?.scrollTop ?? 0,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current || event.changedTouches.length !== 1) {
      return;
    }
    const start = touchStartRef.current;
    touchStartRef.current = null;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    // Pull down at the top of the Ideas list opens Memories.
    if (
      nav.space === SPACES.IDEAS &&
      start.scrollTop <= 0 &&
      dy > 72 &&
      Math.abs(dy) > Math.abs(dx) * 1.5
    ) {
      setMemoriesOpen(true);
      return;
    }

    // Horizontal swipe follows ADR 003: board first, Space at the edge.
    if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const direction = dx < 0 ? 1 : -1;
      setNav((current) => stepNavigation(current, direction, ALL_BOARD_IDS));
    }
  };

  const handleCreateChoice = () => {
    setCreateMenuOpen(false);
    showToast(t('action.previewOnly'));
  };

  const isSettings = nav.space === SPACES.SETTINGS;

  return (
    <div className="app-shell">
      <header className={`top-bar${isSettings ? ' top-bar--settings' : ''}`}>
        {isSettings ? (
          <h1 className="top-bar__title">{t('settings.title')}</h1>
        ) : (
          <BoardSelector
            boards={SAMPLE_BOARDS}
            activeBoardId={nav.boardId}
            onSelectBoard={(boardId) =>
              setNav((current) => selectBoard(current, boardId, ALL_BOARD_IDS))
            }
          />
        )}

        <button
          type="button"
          className="add-button"
          aria-label={t('action.add')}
          onClick={() => setCreateMenuOpen(true)}
        >
          <PlusIcon />
        </button>
      </header>

      <main
        ref={mainRef}
        className={`main-content main-content--${nav.space}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {nav.space === SPACES.PLANS && (
          <div className="view-container">
            <section
              className="calendar-card"
              aria-label={t('plans.calendarLabel')}
            >
              <div className="calendar-header">
                <span className="calendar-header__label">
                  {formatMonthYear(selectedDate)}
                </span>
                <button
                  type="button"
                  className="calendar-header__toggle"
                  onClick={() => setCalendarExpanded((open) => !open)}
                >
                  {calendarExpanded
                    ? t('action.collapseCalendar')
                    : t('action.expandCalendar')}
                </button>
              </div>

              <div className="calendar-weekdays" aria-hidden="true">
                {weekKeys.map((dateKey) => (
                  <span key={dateKey} className="calendar-weekday">
                    {formatWeekdayShort(dateKey)}
                  </span>
                ))}
              </div>

              <div className="calendar-grid">
                {calendarKeys.map((dateKey) => {
                  const isToday = dateKey === SAMPLE_TODAY_KEY;
                  const isSelected = dateKey === selectedDate;
                  const isOutside =
                    calendarExpanded &&
                    !dateKey.startsWith(selectedMonthPrefix);
                  const hasPlans = plansByDate.has(dateKey);

                  const dayClasses = ['calendar-day'];
                  if (isOutside) dayClasses.push('calendar-day--outside');
                  if (isToday && !isSelected) dayClasses.push('calendar-day--today');
                  if (isSelected) dayClasses.push('calendar-day--selected');

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      className={dayClasses.join(' ')}
                      onClick={() => setSelectedDate(dateKey)}
                    >
                      <span>{formatDayNumber(dateKey)}</span>
                      <span
                        className={`calendar-day__dot${hasPlans ? '' : ' calendar-day__dot--hidden'}`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="plans-feed">
              {weekKeys.map((dateKey) => {
                const dayPlans = plansByDate.get(dateKey) || [];
                const isToday = dateKey === SAMPLE_TODAY_KEY;
                const isEmpty = dayPlans.length === 0;

                return (
                  <section key={dateKey} className="date-row">
                    <div
                      className={`date-rail${isEmpty ? ' date-rail--empty' : ''}`}
                    >
                      <span className="date-rail__day">
                        {formatDayNumber(dateKey)}
                      </span>
                      <span className="date-rail__weekday">
                        {formatWeekdayShort(dateKey)}
                      </span>
                      {isToday && (
                        <span className="date-rail__today-mark">
                          {t('plans.today')}
                        </span>
                      )}
                    </div>

                    <div className="date-row__cards">
                      {isEmpty ? (
                        <button
                          type="button"
                          className="empty-day-slot"
                          onClick={() =>
                            showToast(
                              t('action.previewDraftForDate', {
                                date: formatShortDate(dateKey),
                              })
                            )
                          }
                        >
                          {t('plans.emptyDay')}
                        </button>
                      ) : (
                        dayPlans.map(({ item, state }) => (
                          <ItemCard
                            key={item.id}
                            item={item}
                            state={state}
                            layout="plan"
                          />
                        ))
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {nav.space === SPACES.IDEAS && (
          <div className="view-container">
            <button
              type="button"
              className="memories-banner"
              onClick={() => setMemoriesOpen(true)}
            >
              <div className="memories-banner__body">
                <div className="memories-banner__label">
                  {t('ideas.memories')}
                </div>
                <div className="memories-banner__text">
                  {memoriesPreviewText}
                </div>
              </div>
              <span className="memories-banner__chevron">
                <ChevronRightIcon />
              </span>
            </button>

            {pinnedIdeas.length > 0 && (
              <section className="section-block">
                <h2 className="section-label">{t('ideas.pinned')}</h2>
                <div className="cards-stack">
                  {pinnedIdeas.map(({ item, state }) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      state={state}
                      layout="idea"
                    />
                  ))}
                </div>
              </section>
            )}

            <section className="section-block">
              <h2 className="section-label">{t('ideas.all')}</h2>
              {regularIdeas.length > 0 ? (
                <div className="cards-stack">
                  {regularIdeas.map(({ item, state }) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      state={state}
                      layout="idea"
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">{t('ideas.empty')}</div>
              )}
            </section>
          </div>
        )}

        {nav.space === SPACES.SETTINGS && (
          <div className="view-container">
            <section className="settings-group">
              <h2 className="settings-group__title">{t('settings.theme')}</h2>
              <div className="segmented-control" role="radiogroup" aria-label={t('settings.theme')}>
                {[
                  { id: 'light', labelKey: 'settings.themeLight' },
                  { id: 'dark', labelKey: 'settings.themeDark' },
                  { id: 'system', labelKey: 'settings.themeSystem' },
                ].map((option) => {
                  const isActive = theme === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`segmented-control__item${isActive ? ' segmented-control__item--active' : ''}`}
                      onClick={() => setTheme(option.id)}
                    >
                      {t(option.labelKey)}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>

      <SpacesBar
        activeSpace={nav.space}
        onSelectSpace={(space) =>
          setNav((current) => selectSpace(current, space))
        }
      />

      {createMenuOpen && (
        <div
          className="sheet-backdrop"
          onClick={() => setCreateMenuOpen(false)}
        >
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={t('action.createMenuTitle')}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sheet__header">
              <h2 className="sheet__title">{t('action.createMenuTitle')}</h2>
              <button
                type="button"
                className="sheet__close"
                onClick={() => setCreateMenuOpen(false)}
              >
                {t('action.close')}
              </button>
            </div>
            <div className="sheet__body">
              <button
                type="button"
                className="create-option"
                onClick={handleCreateChoice}
              >
                <span>{t('action.newIdea')}</span>
                <ChevronRightIcon />
              </button>
              <button
                type="button"
                className="create-option"
                onClick={handleCreateChoice}
              >
                <span>{t('action.newPlan')}</span>
                <ChevronRightIcon />
              </button>
              <button
                type="button"
                className="create-option"
                onClick={handleCreateChoice}
              >
                <span>{t('action.newBoard')}</span>
                <ChevronRightIcon />
              </button>
              <p className="preview-note">{t('action.previewOnly')}</p>
            </div>
          </div>
        </div>
      )}

      {memoriesOpen && (
        <div
          className="sheet-backdrop"
          onClick={() => setMemoriesOpen(false)}
        >
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={t('memories.title')}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sheet__header">
              <h2 className="sheet__title">{t('memories.title')}</h2>
              <button
                type="button"
                className="sheet__close"
                onClick={() => setMemoriesOpen(false)}
              >
                {t('action.close')}
              </button>
            </div>
            <div className="sheet__body">
              {memories.length > 0 ? (
                memories.map(({ item, state }) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    state={state}
                    layout="idea"
                    showDate
                  />
                ))
              ) : (
                <div className="empty-state">{t('memories.empty')}</div>
              )}
            </div>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
