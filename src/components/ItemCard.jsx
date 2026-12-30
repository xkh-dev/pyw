import { ITEM_STATE } from '../../shared/item-state.js';
import { t } from '../i18n/en.js';
import { formatShortDate, formatTime, formatTimeRange } from '../i18n/format.js';

function PinIcon() {
  return (
    <svg
      className="item-card__pin-icon"
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16 3a1 1 0 0 1 .7.3l4 4a1 1 0 0 1-1.1 1.6l-1.3-.5-3.2 3.2.5 4.1a1 1 0 0 1-1.7.8L10 12.6l-5.3 5.3a1 1 0 0 1-1.4-1.4L8.6 11.2 4.7 7.3a1 1 0 0 1 .8-1.7l4.1.5L12.8 3l-.5-1.3A1 1 0 0 1 13.2.3l2.8 2.7Z" />
    </svg>
  );
}

export default function ItemCard({
  item,
  state,
  layout = 'idea',
  showDate = false,
  action = null,
}) {
  const isMemory = state === ITEM_STATE.MEMORY;
  const isPinned = state === ITEM_STATE.IDEA && Boolean(item.pinned);
  const formattedTime = formatTimeRange(item.startTime, item.endTime);
  const formattedLeaveBy = formatTime(item.leaveBy);
  const formattedDate = showDate && item.date ? formatShortDate(item.date) : '';

  const hasMetaRow = Boolean(isMemory || isPinned || formattedTime || formattedDate);
  const hasAddress = Boolean(item.address);
  const hasMapButtons = Boolean(item.mapLinks?.dgis || item.mapLinks?.yandex);
  const hasRouteTimes = Boolean(formattedLeaveBy || item.travelTime);

  const routeParts = [];
  if (formattedLeaveBy) {
    routeParts.push(t('item.leaveBy', { time: formattedLeaveBy }));
  }
  if (item.travelTime) {
    routeParts.push(t('item.travelTime', { duration: item.travelTime }));
  }
  const routeLine = routeParts.join(' · ');

  return (
    <article
      className={`item-card item-card--${layout}${isMemory ? ' item-card--memory' : ''}`}
    >
      <div className="item-card__head">
        <div className="item-card__head-text">
          {hasMetaRow && (
            <div className="item-card__meta-row">
              {isMemory && (
                <span className="item-card__memory-pill">{t('item.memoryTag')}</span>
              )}
              {isPinned && (
                <span className="item-card__pinned">
                  <PinIcon />
                  <span>{t('item.pinnedTag')}</span>
                </span>
              )}
              {formattedDate && <span>{formattedDate}</span>}
              {formattedTime && (
                <span className="item-card__time">{formattedTime}</span>
              )}
            </div>
          )}

          {item.title && <h3 className="item-card__title">{item.title}</h3>}
        </div>

        {item.emoji && (
          <div className="item-card__emoji" aria-hidden="true">
            {item.emoji}
          </div>
        )}
      </div>

      {item.note && <p className="item-card__note">{item.note}</p>}

      {hasAddress && (
        <div className="getting-there">
          <div className="getting-there__info">
            {hasRouteTimes && (
              <div className="getting-there__times">
                <span aria-hidden="true">🚶</span>
                <span>{routeLine}</span>
              </div>
            )}
            <p className="getting-there__address">{item.address}</p>
          </div>

          {hasMapButtons && (
            <div className="map-buttons">
              {item.mapLinks?.dgis && (
                <a
                  className="map-button map-button--2gis"
                  href={item.mapLinks.dgis}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('item.map2gis')}
                </a>
              )}
              {item.mapLinks?.yandex && (
                <a
                  className="map-button map-button--yandex"
                  href={item.mapLinks.yandex}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('item.mapYandex')}
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {action && <div className="item-card__actions">{action}</div>}
    </article>
  );
}
