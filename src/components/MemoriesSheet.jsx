import ItemCard from './ItemCard.jsx';
import { t } from '../i18n/en.js';
import {
  formatDayNumber,
  formatMonthName,
  formatWeekdayShort,
} from '../i18n/format.js';

export default function MemoriesSheet({ memories, onPlanFromMemory, onClose }) {
  const groups = [];
  const byDate = new Map();

  for (const entry of memories) {
    const dateKey = entry.item.date || 'undated';
    let group = byDate.get(dateKey);
    if (!group) {
      group = { dateKey, entries: [] };
      byDate.set(dateKey, group);
      groups.push(group);
    }
    group.entries.push(entry);
  }

  let lastMonth = '';

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div
        className="sheet sheet--memories"
        role="dialog"
        aria-modal="true"
        aria-label={t('memories.title')}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sheet__header">
          <h2 className="sheet__title">{t('memories.title')}</h2>
          <button type="button" className="sheet__close" onClick={onClose}>
            {t('action.close')}
          </button>
        </div>

        <div className="sheet__body sheet__body--memories">
          {groups.length > 0 ? (
            <div className="plans-feed">
              {groups.map(({ dateKey, entries }) => {
                const monthLabel =
                  dateKey !== 'undated' ? formatMonthName(dateKey) : '';
                const showMonth = Boolean(monthLabel && monthLabel !== lastMonth);
                if (showMonth) {
                  lastMonth = monthLabel;
                }

                return (
                  <div key={dateKey} className="date-group">
                    {showMonth && (
                      <div className="month-divider">{monthLabel}</div>
                    )}
                    <section className="date-row">
                      <div className="date-rail date-rail--memory">
                        {dateKey !== 'undated' && (
                          <>
                            <span className="date-rail__weekday">
                              {formatWeekdayShort(dateKey)}
                            </span>
                            <span className="date-rail__day">
                              {formatDayNumber(dateKey)}
                            </span>
                          </>
                        )}
                      </div>

                      <div className="date-row__cards">
                        {entries.map(({ item, state }) => (
                          <ItemCard
                            key={item.id}
                            item={item}
                            state={state}
                            layout="plan"
                            action={
                              <button
                                type="button"
                                className="memory-plan-btn"
                                onClick={() => onPlanFromMemory(item)}
                              >
                                {t('memories.planAction')}
                              </button>
                            }
                          />
                        ))}
                      </div>
                    </section>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">{t('memories.empty')}</div>
          )}
        </div>
      </div>
    </div>
  );
}
