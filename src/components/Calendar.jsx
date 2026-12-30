import {
  getMonthGridDateKeys,
  getWeekDateKeys,
} from '../../shared/item-state.js';
import { t } from '../i18n/en.js';
import {
  formatDayNumber,
  formatFullDate,
  formatMonthYear,
  formatWeekdayShort,
} from '../i18n/format.js';

function ExpandIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M9 21H3v-6" />
      <path d="M21 3l-7 7" />
      <path d="M3 21l7-7" />
    </svg>
  );
}

function CollapseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 14h6v6" />
      <path d="M20 10h-6V4" />
      <path d="M14 10l7-7" />
      <path d="M3 21l7-7" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function SmileArc() {
  return (
    <svg
      className="calendar-day__smile"
      viewBox="0 0 14 6"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 1.8Q7 5.2 12 1.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarDayCell({
  dateKey,
  todayKey,
  selectedDate,
  isOutside,
  planCount,
  onSelectDate,
}) {
  const isToday = dateKey === todayKey;
  const isPast = dateKey < todayKey;
  const isSelected = dateKey === selectedDate;
  const hasPlans = planCount > 0;

  const dateText = formatFullDate(dateKey);
  const ariaLabel =
    planCount === 0
      ? t('calendar.dayEmpty', { date: dateText })
      : planCount === 1
        ? t('calendar.dayWithOnePlan', { date: dateText })
        : t('calendar.dayWithPlans', { date: dateText, count: planCount });

  const dayClasses = ['calendar-day'];
  if (isOutside) dayClasses.push('calendar-day--outside');
  else if (isPast && !isToday) dayClasses.push('calendar-day--past');
  if (isToday) dayClasses.push('calendar-day--today');
  if (isSelected && !isToday) dayClasses.push('calendar-day--selected');

  return (
    <button
      type="button"
      className={dayClasses.join(' ')}
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      onClick={() => onSelectDate(dateKey)}
    >
      <span className="calendar-day__num">{formatDayNumber(dateKey)}</span>
      {hasPlans && <SmileArc />}
    </button>
  );
}

export default function Calendar({
  todayKey,
  selectedDate,
  visibleMonthKey,
  expanded,
  planCountsByDate,
  onSelectDate,
  onToggleExpand,
  onPrevMonth,
  onNextMonth,
}) {
  const weekKeys = getWeekDateKeys(selectedDate);
  const monthKeys = getMonthGridDateKeys(visibleMonthKey);
  const visibleMonthPrefix = visibleMonthKey.slice(0, 7);

  if (!expanded) {
    return (
      <section className="calendar-panel" aria-label={t('plans.calendarLabel')}>
        <div className="calendar-week-row">
          <div className="calendar-grid calendar-grid--week">
            {weekKeys.map((dateKey) => (
              <CalendarDayCell
                key={dateKey}
                dateKey={dateKey}
                todayKey={todayKey}
                selectedDate={selectedDate}
                isOutside={false}
                planCount={planCountsByDate.get(dateKey) || 0}
                onSelectDate={onSelectDate}
              />
            ))}
          </div>

          <button
            type="button"
            className="calendar-expand-btn"
            aria-expanded={false}
            aria-label={t('action.expandCalendar')}
            onClick={onToggleExpand}
          >
            <ExpandIcon />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="calendar-panel" aria-label={t('plans.calendarLabel')}>
      <div className="calendar-panel__header">
        <div className="calendar-panel__title-group">
          <span className="calendar-panel__month">
            {formatMonthYear(visibleMonthKey)}
          </span>
          <div className="calendar-panel__nav">
            <button
              type="button"
              className="calendar-nav-btn"
              aria-label={t('calendar.prevMonth')}
              onClick={onPrevMonth}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="calendar-nav-btn"
              aria-label={t('calendar.nextMonth')}
              onClick={onNextMonth}
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="calendar-expand-btn"
          aria-expanded={true}
          aria-label={t('action.collapseCalendar')}
          onClick={onToggleExpand}
        >
          <CollapseIcon />
        </button>
      </div>

      <div className="calendar-weekdays" aria-hidden="true">
        {weekKeys.map((dateKey) => (
          <span key={dateKey} className="calendar-weekday">
            {formatWeekdayShort(dateKey)}
          </span>
        ))}
      </div>

      <div className="calendar-grid calendar-grid--month">
        {monthKeys.map((dateKey) => (
          <CalendarDayCell
            key={dateKey}
            dateKey={dateKey}
            todayKey={todayKey}
            selectedDate={selectedDate}
            isOutside={!dateKey.startsWith(visibleMonthPrefix)}
            planCount={planCountsByDate.get(dateKey) || 0}
            onSelectDate={onSelectDate}
          />
        ))}
      </div>
    </section>
  );
}
