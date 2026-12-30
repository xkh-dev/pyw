export const EN_STRINGS = Object.freeze({
  'app.name': 'pyw',

  'space.ideas': 'Ideas',
  'space.plans': 'Plans',
  'space.settings': 'Settings',

  'board.all': 'All',
  'board.blue': 'Blue',
  'board.green': 'Green',
  'board.red': 'Red',
  'board.ariaLabel': 'Boards',

  'action.add': 'Add',
  'action.close': 'Close',
  'action.newIdea': 'New Idea',
  'action.newPlan': 'New Plan',
  'action.newBoard': 'New board',
  'action.expandCalendar': 'Month',
  'action.collapseCalendar': 'Week',
  'action.createMenuTitle': 'Create',
  'action.previewOnly': 'Preview uses static sample data. Saving comes in the backend step.',
  'action.previewDraftForDate': 'Draft Plan for {date} (preview only)',

  'ideas.memories': 'Memories',
  'ideas.memoriesEmpty': 'Your past Plans become Memories.',
  'ideas.pinned': 'Pinned',
  'ideas.all': 'Ideas',
  'ideas.empty': 'No ideas on this board yet.',

  'plans.today': 'Today',
  'plans.emptyDay': 'Tap to add a Plan',
  'plans.calendarLabel': 'Calendar',

  'memories.title': 'Memories',
  'memories.empty': 'Your past Plans become Memories.',

  'item.memoryTag': 'Memory',
  'item.leaveBy': 'Leave {time}',
  'item.travelTime': '{duration}',
  'item.map2gis': '2GIS',
  'item.mapYandex': 'Yandex',

  'settings.title': 'Settings',
  'settings.theme': 'Theme',
  'settings.themeLight': 'Light',
  'settings.themeDark': 'Dark',
  'settings.themeSystem': 'System',
});

/**
 * Looks up a string by stable key and substitutes simple {name} placeholders.
 *
 * @param {string} key
 * @param {Record<string, string | number>} [params]
 * @returns {string}
 */
export function t(key, params) {
  let value = EN_STRINGS[key] ?? key;
  if (!params) {
    return value;
  }
  for (const [paramKey, paramValue] of Object.entries(params)) {
    value = value.replaceAll(`{${paramKey}}`, String(paramValue));
  }
  return value;
}
