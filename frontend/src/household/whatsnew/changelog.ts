// What changed in Mandarin, in plain words for the household, shown on the
// What's new page (/whats-new). Newest first, one entry per day something
// shipped. Add a line here with every change people would notice; leave out
// refactors, docs and CI. Plain English only (no i18n): it's our own app.

export type ChangeKind = 'new' | 'improved' | 'fixed'

export interface Change {
	kind: ChangeKind
	text: string
}

export interface ChangelogEntry {
	/** Local date, YYYY-MM-DD. */
	date: string
	changes: Change[]
}

export const changelog: ChangelogEntry[] = [
	{
		date: '2026-11-29',
		changes: [
			{kind: 'new', text: 'Ingredients added to a shopping list from a recipe (on its page or from the menu) say which recipe they\'re for, like "For Lasagne". The label goes when the item is cleared off the list.'},
		],
	},
	{
		date: '2026-11-24',
		changes: [
			{kind: 'new', text: 'A trash for tasks and projects: deleting one moves it to the trash for 30 days, with an Undo straight after. Restore it from the trash page.'},
			{kind: 'improved', text: 'The task page shows all its details at once in a panel beside the task, with Mark done, favourite and more actions at the top. Skip, Break down and the snooze notice sit just under them, and repeat rules are under Repeat.'},
			{kind: 'improved', text: 'Task lists can include tasks from subprojects, and filters have a simpler editor.'},
			{kind: 'new', text: 'Shift+T on a task marks it done and goes back.'},
			{kind: 'improved', text: 'A task\'s Repeat row says the real rule, like "Every Mon, Thu" or "Every 2nd Tuesday", and when it stops ("until 1 Mar", "3 times left"), instead of "Every 7 days".'},
		],
	},
	{
		date: '2026-11-22',
		changes: [
			{kind: 'improved', text: 'Adding a recipe\'s ingredients to a shopping list now writes them the way you would: "400 g can chickpeas, drained" becomes Chickpeas, 400 g can, in Pantry. Things you\'ve bought before still go where you put them; new ones get a best guess for their aisle.'},
			{kind: 'fixed', text: 'On iPhones, buttons at the bottom of the screen (Save and the like) no longer sit under the home bar, and pages keep clear of the notch when the phone is turned sideways.'},
			{kind: 'new', text: 'Streaks: a new page (the Streaks button on Habits) draws your streaks. Each habit gets a bar showing its current streak against its best, and a timeline of the last 26 weeks shows every streak as a bar, with gaps where one ended and notches where a missed day was forgiven.'},
			{kind: 'improved', text: 'Habits: put your routines in the order you do them (Morning first, Evening last) with the arrows in Routines, and move a habit up or down within its routine from its details.'},
		],
	},
	{
		date: '2026-11-17',
		changes: [
			{kind: 'new', text: 'Break down: a button on a task splits a big job into steps ("Do lawn renovation" into scalp, dethatch, aerate…), each added as a subtask. On a step, the same button splits it into small, easy-to-start chunks of a few minutes, added as a checklist. The AI suggests them and you edit before adding, or type your own.'},
		],
	},
	{
		date: '2026-11-15',
		changes: [
			{kind: 'new', text: 'Usual shop: a button at the top of each shopping list adds your regular buys (milk, bread, fruit and veg…) all at once. Untick anything you don\'t need this time. Add or remove things in the panel, or tick "In the usual shop" when editing an item. Shared by the household and works without signal.'},
		],
	},
	{
		date: '2026-11-11',
		changes: [
			{kind: 'fixed', text: 'When the Cloudflare login runs out, the app now brings up the login page when you open it again, instead of looking offline until it was closed (most noticeable on iPhone).'},
		],
	},
	{
		date: '2026-11-05',
		changes: [
			{kind: 'new', text: 'Obsidian plugin: list the tasks you finished in chosen projects in that day\'s daily note, by command or by itself through the day.'},
			{kind: 'improved', text: 'A new mandarin logo and app icon: a mandarin with a peeled half and two leaves. Phones may keep the old home-screen icon until the app is added again.'},
		],
	},
	{
		date: '2026-11-03',
		changes: [
			{kind: 'improved', text: 'Habits work without signal: tick them off anyway, and the ticks are sent when the phone is back online. The menu shows how many are waiting.'},
			{kind: 'new', text: 'Habits: a new page in the menu for habits you want to keep up, on your own or as a household routine. Tick them off, see your streak and the last 12 weeks, skip a day or pause a habit. Home shows what\'s left today.'},
			{kind: 'new', text: 'Habit reminders: give a habit reminder times and get a push while it\'s still to do, with Done and Skip buttons. Turn them off in Settings → Notifications.'},
			{kind: 'improved', text: 'Snoozing a reminder shows "Snoozed until 10:40" in its place, and the task page shows the snooze with a Cancel link.'},
			{kind: 'improved', text: 'Quick add understands times with a dot as well as a colon: "Call mum tomorrow at 9.30".'},
			{kind: 'new', text: 'Task reminders have Done and Snooze 1h buttons, on Android phones and Galaxy Watches (iPhones don\'t show buttons on notifications). So does the overdue reminder when only one task is overdue.'},
		],
	},
	{
		date: '2026-11-01',
		changes: [
			{kind: 'fixed', text: 'On a recipe, the Cook and Edit buttons now line up with Plan and Keep screen on, and look the same.'},
		],
	},
	{
		date: '2026-10-29',
		changes: [
			{kind: 'new', text: 'This What\'s new page, in the menu under your name. Home shows a note when there\'s something new.'},
		],
	},
	{
		date: '2026-10-28',
		changes: [
			{kind: 'new', text: 'Kanban cards show a coloured stripe for urgent tasks (high priority or due soon).'},
			{kind: 'new', text: 'Kanban cards and task rows show the first line of the description under the title.'},
			{kind: 'new', text: 'Hover over a Kanban card for a moment to see its latest comments.'},
			{kind: 'improved', text: 'Each project remembers its view (List, Kanban, …) on every device, even after signing out.'},
			{kind: 'improved', text: 'The Menu shows the next 7 days from today.'},
			{kind: 'fixed', text: 'iPhones no longer zoom in when you tap a small field.'},
			{kind: 'fixed', text: 'The top bar no longer shows an old project\'s name on Shopping, Recipes and Menu.'},
		],
	},
	{
		date: '2026-10-27',
		changes: [
			{kind: 'new', text: 'The due date button on a task offers Today, Tomorrow, Weekend and Next week in one tap.'},
			{kind: 'new', text: 'Skip on a repeating task moves it to the next time without marking it done.'},
			{kind: 'new', text: 'Repeat tasks on calendar rules: every Monday and Thursday, every weekday, the 2nd Tuesday, the 15th of each month.'},
			{kind: 'new', text: 'A repeat can end on a date or after a number of times.'},
			{kind: 'new', text: 'Quick add understands "every mon, thu", "every! 3 days" (counted from when it\'s done), "starting nov 1" and p1 to p4.'},
			{kind: 'fixed', text: 'Kanban\'s "Create a bucket" lines up with the bucket titles.'},
		],
	},
	{
		date: '2026-10-24',
		changes: [
			{kind: 'new', text: 'Menu: plan the week\'s dinners from recipes or notes, and put the ingredients on a shopping list.'},
			{kind: 'new', text: 'Cooking mode: a recipe step by step on a full screen, with timers from the steps and the screen kept on.'},
		],
	},
	{
		date: '2026-10-23',
		changes: [
			{kind: 'new', text: 'Home page with this week\'s menu, the shopping lists, recipes and today\'s tasks.'},
			{kind: 'new', text: 'Pick the page Mandarin opens on in Settings → General.'},
			{kind: 'new', text: 'Dictate tasks and shopping items with the microphone button ("two litres of milk").'},
			{kind: 'improved', text: 'Teams are hidden: there\'s one household.'},
		],
	},
	{
		date: '2026-10-22',
		changes: [
			{kind: 'new', text: 'Each shopping item can belong to a shop, and each shop has its own aisle order.'},
			{kind: 'new', text: 'Push notifications for reminders, overdue tasks and shopping lists (Settings → Notifications).'},
			{kind: 'new', text: 'Obsidian plugin for tasks and recipes.'},
			{kind: 'new', text: 'Tasks you\'ve opened can still be read without signal.'},
			{kind: 'new', text: 'Nightly backups of everything.'},
			{kind: 'improved', text: 'Mandarin orange instead of Vikunja blue.'},
			{kind: 'improved', text: 'Updated to Vikunja 2.7.1.'},
			{kind: 'fixed', text: 'The logo sometimes vanished from the top bar.'},
		],
	},
	{
		date: '2026-10-21',
		changes: [
			{kind: 'new', text: 'Recipe box: import recipes from websites and add their ingredients to a shopping list.'},
			{kind: 'new', text: 'Import printed recipes scanned into Paperless, with AI to read them.'},
			{kind: 'new', text: 'The shopping list works offline on phones and catches up when signal returns. The same item added on two phones becomes one.'},
			{kind: 'new', text: 'Mandarin\'s own logo, icons and name throughout.'},
			{kind: 'improved', text: 'Amounts typed after the item ("flour 1kg") are understood.'},
		],
	},
	{
		date: '2026-10-20',
		changes: [
			{kind: 'new', text: 'Shopping lists with categories, shops, suggestions as you type, "not stocked" marks and item photos.'},
		],
	},
]

/** Entries newer than the date someone last saw, for the Home notice. */
export function unseenEntries(entries: readonly ChangelogEntry[], lastSeen: string): ChangelogEntry[] {
	// YYYY-MM-DD strings sort the same as the dates they stand for.
	return entries.filter(entry => entry.date > lastSeen)
}

/** "2026-10-27" as a local date (new Date('2026-10-27') would be midnight UTC). */
export function entryDate(date: string): Date {
	const [year, month, day] = date.split('-').map(Number)
	return new Date(year, month - 1, day)
}
