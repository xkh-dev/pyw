import { t } from '../i18n/en.js';

export default function BoardSelector({ boards, activeBoardId, onSelectBoard }) {
  return (
    <div
      className="board-bar"
      role="tablist"
      aria-label={t('board.ariaLabel')}
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeBoardId === 'all'}
        className={`board-tab${activeBoardId === 'all' ? ' board-tab--active' : ''}`}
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
            className={`board-tab${isActive ? ' board-tab--active' : ''}`}
            onClick={() => onSelectBoard(board.id)}
          >
            <span
              className={`board-tab__dot board-tab__dot--${board.color}`}
              aria-hidden="true"
            />
            <span>{t(board.nameKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
