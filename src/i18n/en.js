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
  'ideas.emptyAction': 'Save an idea',

  'plans.today': 'Today',
  'plans.emptyDay': 'Tap to add a Plan',
  'plans.emptyAction': 'Add a Plan',
  'plans.calendarLabel': 'Calendar',

  'calendar.prevMonth': 'Previous month',
  'calendar.nextMonth': 'Next month',
  'calendar.dayEmpty': '{date}, no plans',
  'calendar.dayWithOnePlan': '{date}, 1 plan',
  'calendar.dayWithPlans': '{date}, {count} plans',

  'memories.title': 'Memories',
  'memories.empty': 'Your past Plans become Memories.',
  'memories.planAction': 'Plan',
  'memories.copiedToPlans': 'Planned as a new copy (preview only)',

  'item.memoryTag': 'Memory',
  'item.pinnedTag': 'Pinned',
  'item.leaveBy': 'Leave {time}',
  'item.travelTime': '{duration}',
  'item.map2gis': '2GIS',
  'item.mapYandex': 'Я',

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
