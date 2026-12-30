/**
 * Shared navigation rules (plain JS, no dependencies).
 *
 * Follows ADR 003:
 * - A swipe changes the board within the current Space.
 * - At the edge board, the next swipe changes the Space and keeps that edge board.
 * - One swipe changes one bar.
 * - A tap changes only the tapped bar.
 *
 * Settings has no board bar; swiping left returns to Plans with the active
 * board preserved.
 */

export const SPACES = Object.freeze({
  IDEAS: 'ideas',
  PLANS: 'plans',
  SETTINGS: 'settings',
});

export const DEFAULT_SPACE_ORDER = Object.freeze([
  SPACES.IDEAS,
  SPACES.PLANS,
  SPACES.SETTINGS,
]);

/**
 * Returns the next navigation state after a tap on a board tab.
 *
 * @param {{ space: string, boardId: string }} current
 * @param {string} boardId
 * @param {string[]} boardIds
 * @returns {{ space: string, boardId: string }}
 */
export function selectBoard(current, boardId, boardIds) {
  if (!boardIds.includes(boardId)) {
    return current;
  }
  return { ...current, boardId };
}

/**
 * Returns the next navigation state after a tap on a Space tab.
 *
 * @param {{ space: string, boardId: string }} current
 * @param {string} space
 * @param {string[]} [spaces]
 * @returns {{ space: string, boardId: string }}
 */
export function selectSpace(current, space, spaces = DEFAULT_SPACE_ORDER) {
  if (!spaces.includes(space)) {
    return current;
  }
  return { ...current, space };
}

/**
 * Returns the next navigation state after a horizontal navigation step.
 * `direction` is 1 when moving right/forward (e.g. swipe left gesture)
 * and -1 when moving left/back (e.g. swipe right gesture).
 *
 * @param {{ space: string, boardId: string }} current
 * @param {1 | -1} direction
 * @param {string[]} boardIds
 * @param {string[]} [spaces]
 * @returns {{ space: string, boardId: string }}
 */
export function stepNavigation(
  current,
  direction,
  boardIds,
  spaces = DEFAULT_SPACE_ORDER
) {
  if (!boardIds.length || (direction !== 1 && direction !== -1)) {
    return current;
  }

  const spaceIndex = spaces.indexOf(current.space);
  if (spaceIndex === -1) {
    return current;
  }

  if (current.space === SPACES.SETTINGS) {
    if (direction === -1 && spaceIndex > 0) {
      return { ...current, space: spaces[spaceIndex - 1] };
    }
    return current;
  }

  const boardIndex = boardIds.indexOf(current.boardId);
  const safeBoardIndex = boardIndex === -1 ? 0 : boardIndex;
  const nextBoardIndex = safeBoardIndex + direction;

  if (nextBoardIndex >= 0 && nextBoardIndex < boardIds.length) {
    return { ...current, boardId: boardIds[nextBoardIndex] };
  }

  const nextSpaceIndex = spaceIndex + direction;
  if (nextSpaceIndex >= 0 && nextSpaceIndex < spaces.length) {
    return {
      space: spaces[nextSpaceIndex],
      boardId: boardIds[safeBoardIndex],
    };
  }

  return current;
}
