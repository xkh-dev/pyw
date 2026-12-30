import { t } from '../i18n/en.js';

export default function BoardSelector({ boards, activeBoardId, onSelectBoard }) {
  return (
    <div className="board-bar-shell">
      <div
        className="board-bar"
        role="tablist"
        aria-label={t('board.ariaLabel')}
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeBoardId === 'all'}
          className={`board-tab board-tab--all${activeBoardId === 'all' ? ' board-tab--active' : ''}`}
          onClick={() => onSelectBoard('all')}
        >
          <span>{t('board.all')}</span>
        </button>

        {boards.map((board) => {
          const isActive = activeBoardId === board.id;
          return (
            <button
              key={board.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`board-tab board-tab--${board.color}${isActive ? ' board-tab--active' : ''}`}
              onClick={() => onSelectBoard(board.id)}
            >
              <span>{t(board.nameKey)}</span>
            </button>
          );
        })}
      </div>
      <div className="board-bar-fade" aria-hidden="true" />
    </div>
  );
}
