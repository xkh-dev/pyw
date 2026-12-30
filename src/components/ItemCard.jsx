import { ITEM_STATE } from '../../shared/item-state.js';
import { t } from '../i18n/en.js';
import { formatShortDate, formatTime } from '../i18n/format.js';

export default function ItemCard({ item, state, layout = 'idea', showDate = false }) {
  const isMemory = state === ITEM_STATE.MEMORY;
  const formattedTime = formatTime(item.startTime);
  const formattedLeaveBy = formatTime(item.leaveBy);
  const formattedDate = showDate && item.date ? formatShortDate(item.date) : '';

  const hasMetaRow = Boolean(isMemory || formattedTime || formattedDate);
  const hasMapButtons = Boolean(item.mapLinks?.dgis || item.mapLinks?.yandex);
  const hasRouteTimes = Boolean(formattedLeaveBy || item.travelTime);
  const hasGettingThere = Boolean(hasRouteTimes || item.address || hasMapButtons);

  return (
    <article
      className={`item-card item-card--${layout}${isMemory ? ' item-card--memory' : ''}`}
    >
      <div className="item-card__head">
        <div className="item-card__head-text">
          {hasMetaRow && (
            <div className="item-card__meta-row">
              {isMemory && (
                <span className="item-card__tag">{t('item.memoryTag')}</span>
              )}
              {formattedDate && <span>{formattedDate}</span>}
              {formattedTime && <span>{formattedTime}</span>}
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

      {hasGettingThere && (
        <div className="getting-there">
          {hasRouteTimes && (
            <div className="getting-there__times">
              {formattedLeaveBy && (
                <span>{t('item.leaveBy', { time: formattedLeaveBy })}</span>
              )}
              {item.travelTime && (
                <span>{t('item.travelTime', { duration: item.travelTime })}</span>
              )}
            </div>
          )}

          {(item.address || hasMapButtons) && (
            <div className="getting-there__bottom">
              {item.address ? (
                <p className="getting-there__address">{item.address}</p>
              ) : (
                <span />
              )}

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
        </div>
      )}
    </article>
  );
}
