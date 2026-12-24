const ICONS = {
  alert: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  upload: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  folder: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>`,
  tag: `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l8.29-8.29a1 1 0 0 0 0-1.41L12 2Z"/><circle cx="7" cy="7" r="1.5" fill="currentColor" stroke="none"/></svg>`,
  x: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8A8B8D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  pencil: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  open: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  filetext: `<svg width="34" height="42" viewBox="0 0 34 42"><rect x="0.5" y="0.5" width="33" height="41" fill="#FFFFFF" stroke="#BBCFC4"/><rect x="7" y="11" width="20" height="2" fill="#006D46"/><rect x="7" y="18" width="20" height="1" fill="#D5D6D7"/><rect x="7" y="23" width="20" height="1" fill="#D5D6D7"/><rect x="7" y="28" width="12" height="1" fill="#D5D6D7"/></svg>`,
  emptyFolder: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#58595B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>`,
  refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><polyline points="21 3 21 8 16 8"/><path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><polyline points="3 21 3 16 8 16"/></svg>`,
  undo: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>`,
  download: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  grid: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/></svg>`,
  list: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="9" y1="6" x2="21" y2="6"/><line x1="9" y1="12" x2="21" y2="12"/><line x1="9" y1="18" x2="21" y2="18"/><line x1="4" y1="6" x2="4.01" y2="6"/><line x1="4" y1="12" x2="4.01" y2="12"/><line x1="4" y1="18" x2="4.01" y2="18"/></svg>`,
  sortAsc: `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 15 12 9 18 15"/></svg>`,
  sortDesc: `<svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  eye: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  rotate: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.4 7.6A7.5 7.5 0 1 0 20 12"/><polyline points="21 4 20 8 16 7"/></svg>`,
  chevronLeft: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 6 9 12 15 18"/></svg>`,
  chevronRight: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>`,
};

// The app mark -- the same drawing as build/icon.png (the installed app's
// own icon): a rounded Brotherhood Maroon square holding a white
// application sheet with a person silhouette and a gray signature line.
// Coordinates are icon.png's own 512px geometry scaled to this 32px
// viewBox, so the two stay a match. `reversed` swaps it for the
// white-plate variant used on the About window's colored band.
function appMark(size, reversed) {
  const square = reversed ? "#FFFFFF" : "#864855";
  const sheet = reversed ? "#864855" : "#FFFFFF";
  const figure = reversed ? "#FFFFFF" : "#864855";
  const line = reversed ? "#C7AAB0" : "#D5D6D7";
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true">
    <rect width="32" height="32" rx="6" fill="${square}"/>
    <rect x="8.5" y="6" width="15" height="20" fill="${sheet}"/>
    <circle cx="16" cy="12.75" r="3" fill="${figure}"/>
    <path d="M10.75 21.25a5.25 5.25 0 0 1 10.5 0z" fill="${figure}"/>
    <rect x="10.75" y="23.25" width="10.5" height="0.75" fill="${line}"/>
  </svg>`;
}

// Grid vs list is a pure display preference, not catalog data — this app
// otherwise persists things like the last-opened folder as files under its
// own userData dir (see main.js), but that's for state other processes/a
// future session need to read back reliably. This one's cosmetic-only and
// renderer-local, so localStorage is the right-sized tool for it.
function loadViewMode() {
  try {
    return localStorage.getItem("bm-view-mode") === "list" ? "list" : "grid";
  } catch {
    return "grid";
  }
}
function saveViewMode(mode) {
  try {
    localStorage.setItem("bm-view-mode", mode);
  } catch {
    /* private-mode/storage-disabled — the preference just won't survive restart */
  }
}

// Which of the main area's tabs (Files/Tracker/Summary) was open last —
// same cosmetic, renderer-local persistence as viewMode above.
const MAIN_VIEWS = ["files", "tracker", "summary"];
function loadMainView() {
  try {
    const saved = localStorage.getItem("bm-main-view");
    return MAIN_VIEWS.includes(saved) ? saved : "files";
  } catch {
    return "files";
  }
}
function saveMainView(view) {
  try {
    localStorage.setItem("bm-main-view", view);
  } catch {
    /* private-mode/storage-disabled — the preference just won't survive restart */
  }
}

// state.activePlan's value for "only rows with no plan yet" — can't collide
// with a real plan name, which is never blank.
const NO_PLAN = "";

// List-view column widths, same persistence rationale as viewMode above.
// Keyed by the resizable columns only — thumb/open are fixed, and Name is
// the flexible remainder (see .bm-list-header/.bm-list-row's shared
// grid-template-columns in styles.css) so it isn't stored here.
const DEFAULT_LIST_COL_WIDTHS = { dir: 140, tags: 130, size: 70, date: 110 };
function loadListColWidths() {
  try {
    const saved = JSON.parse(localStorage.getItem("bm-list-col-widths"));
    return { ...DEFAULT_LIST_COL_WIDTHS, ...saved };
  } catch {
    return { ...DEFAULT_LIST_COL_WIDTHS };
  }
}
function saveListColWidths(widths) {
  try {
    localStorage.setItem("bm-list-col-widths", JSON.stringify(widths));
  } catch {
    /* private-mode/storage-disabled — widths just won't survive restart */
  }
}

// Review mode's preview pane width — same persistence rationale as the list
// column widths above, and same px-based --custom-property live-resize
// mechanism (see startPreviewResize/.bm-body-review in styles.css).
const DEFAULT_REVIEW_PREVIEW_WIDTH = 384;
function loadReviewPreviewWidth() {
  try {
    const saved = Number(localStorage.getItem("bm-review-preview-width"));
    return saved > 0 ? saved : DEFAULT_REVIEW_PREVIEW_WIDTH;
  } catch {
    return DEFAULT_REVIEW_PREVIEW_WIDTH;
  }
}
function saveReviewPreviewWidth(width) {
  try {
    localStorage.setItem("bm-review-preview-width", String(width));
  } catch {
    /* private-mode/storage-disabled — width just won't survive restart */
  }
}

// Each sort column's natural starting direction when a header/the sort
// dropdown switches TO it (name/tag/dir read best A→Z; size/date read best
// biggest-or-newest-first) — a fresh switch always starts here rather than
// carrying over whatever direction the previously active column was in.
const SORT_DEFAULT_DIR = { name: "asc", date: "desc", tag: "asc", dir: "asc", size: "desc" };
// Shared by the sort dropdown and the list-view header cells: switching to a
// new column resets to its natural direction; clicking the column that's
// already active flips direction instead.
function setSortBy(key) {
  if (state.sortBy === key) {
    state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
  } else {
    state.sortBy = key;
    state.sortDir = SORT_DEFAULT_DIR[key] || "asc";
  }
}

const state = {
  folder: null,
  files: [],
  selected: new Set(), // relative paths of every selected file — drives both the grid's green-box highlight and the preview pane
  selectAnchor: null, // relative path of the last plain/ctrl-clicked file — the fixed end of a shift-click range
  navCursor: null, // relative path of the last arrow-key-navigated-to file — the moving end for keyboard nav/shift-range
  search: "",
  activeTags: new Set(), // tag names currently filtering the grid (AND — a file matches only if it has all of them)
  activeFolder: null, // relative path of the subfolder filter, or null for "All files" (recursive)
  untaggedOnly: false, // true to show only files with zero tags
  sortBy: "name", // "name" | "date" | "tag" | "dir" | "size"
  sortDir: "asc", // "asc" | "desc" — see SORT_DEFAULT_DIR/setSortBy above
  viewMode: loadViewMode(), // "grid" | "list" — see loadViewMode/saveViewMode above
  listColWidths: loadListColWidths(), // { dir, tags, size, date } px — list-view column widths
  reviewPreviewWidth: loadReviewPreviewWidth(), // px — review mode's preview pane width, see startPreviewResize
  allFolders: [], // relative paths of every subfolder in the catalog, incl. empty ones — move destinations
  predefinedTags: [], // [{ name, shortcut, color }] — curated vocabulary + keyboard shortcuts, per folder
  tagModalOpen: false,
  tagModalDraft: null, // working copy of predefinedTags while the manage-tags modal is open
  recordingShortcutIdx: null, // index into tagModalDraft currently listening for a keypress
  colorPicker: null, // { idx, h, s, v } — the tag-row color picker popover, or null if closed
  apiConfig: null, // parsed .api-config.json for the open folder, or null if never connected — see main.js's readApiConfig/getApiConfig
  abAppsWebsite: null, // { siteUrl } while AB Apps sets the website and key every folder's connection uses, or null
  plans: [], // plan names for the open folder, from its .plans.json — see main.js's readPlans
  records: [], // record-only tracker rows (no file behind them), from the folder's .records — see main.js's list-records
  activePlan: null, // plan filter shared by every view: null = all plans, NO_PLAN = only rows with no plan yet, else a plan name
  mainView: loadMainView(), // "files" | "tracker" | "summary" — the main area's tab, see renderMainTabsHtml
  trackerSearch: "",
  trackerStatus: "all", // "all" or one of STATUSES' keys
  trackerDuplicatesOnly: false, // show only rows flagged as possible duplicates (see possibleDuplicates)
  trackerSort: { key: "entryDate", dir: "desc" }, // see sortTrackerRows
  summaryYear: new Date().getFullYear(),
  summaryOpenTables: new Set(), // "<plan>|month" / "<plan>|week" keys whose numbers table is expanded under its chart
  plansModalOpen: false, // see renderPlansModal
  plansDraft: null, // working copy of state.plans while that modal is open
  plansNewName: "",
  apiSetupModalOpen: false, // site URL + consumer key/secret + form picker, see renderApiSetupModal
  apiSetupStep: "credentials", // "credentials" | "pickForm" — which half of the setup modal is showing
  apiSetupDraft: null, // working copy of { siteUrl, consumerKey, consumerSecret, formId } while the setup modal is open
  apiSetupForms: [], // forms list returned by testGfConnection, shown once credentials check out
  apiSetupError: null, // message from a failed testGfConnection call, or null
  apiSetupBusy: false, // true while testGfConnection's request is in flight
  apiMappingModalOpen: false, // see renderApiMappingModal — which online fields feed the record's name/member ID/start date, and which plan imports go to
  apiMappingFields: [], // flattened gf field rows from getGfFormFields, or [] while loading
  apiMappingDraft: null, // working { firstName, lastName, memberId, startDate, plan } while the mapping modal is open
  apiMappingBusy: false,
  apiMappingError: null,
  apiImportModalOpen: false, // see renderApiImportModal
  apiImportEntries: [], // not-yet-imported entries from listGfEntries
  apiImportTotalFetched: 0, // raw count the API returned, before excluding already-imported ones — surfaced so a real request/shape mismatch is visible rather than a silent "0 entries"
  apiImportSelected: new Set(), // entry ids checked in the import picker
  apiImportBusy: false,
  apiImportError: null,
  apiHubOpen: false, // the rail's Online Applications > Settings — see renderApiHubModal
  computerName: "", // this computer's name, which the daily import is assigned by — see daily-import.js
  dailyImportBusy: false, // true while this computer's daily import is checking
  dailyImportNotice: null, // "Imported 3 new online applications…", shown in the banner until dismissed
  aboutOpen: false,
  commenterName: "", // per-device name signed onto new comments — see main.js's settings.json
  commenterModalOpen: false, // shown unskippably on first launch (no commenterName yet), or on demand from the Options dialog
  commenterNameDraft: "", // working copy of commenterName while the name modal is open
  abAppsFolder: null, // { reason, target, canMove } -- see followAbAppsFolder
  abAppsName: "", // name of whoever's signed in to AB Apps, if anyone — overrides commenterName when set, see commentSignerName()
  settingsModalOpen: false, // the rail's "Options" dialog — a home for per-device settings (currently comment name + theme)
  theme: "system", // "system" | "light" | "dark" — per-device, see main.js's settings.json and resolveTheme()
  refreshing: false, // true while re-scanning the folder for changes made outside the app
  loadingInitial: true, // true until the startup last-folder lookup + first scan finishes
  reviewMode: false, // true while review mode's full-size viewer replaces the rail+grid — see enterReviewMode
  reviewCursor: null, // relative path of the file currently shown in review mode
  reviewLastIndex: 0, // index reviewCursor was last found at in getFiltered() — see maybeAdvanceReview
  preReviewSelected: null, // Set snapshot of state.selected from just before review mode started — fallback for exitReviewModeState when there's no reviewCursor file to select instead
  preReviewAnchor: null, // ditto for state.selectAnchor
  appVersion: "",
  updateStatus: { state: "idle" }, // idle | checking | available | available-manual (Mac) | not-available | downloading | downloaded | error
};

// Brand green and brand gray first (the system's two native tones), then a run of
// muted, desaturated accents for telling many custom tags apart without straying
// into saturated/primary territory the rest of the design system avoids.
const TAG_COLOR_PALETTE = ["#006D46", "#58595B", "#8A6F3D", "#4A6FA5", "#7A5980", "#5C7A3D", "#9C4A3D", "#3D6B7A"];

const app = document.getElementById("app");

// ---- Undo stack ----
// A plain LIFO stack of recent reversible actions, each an { label, undo } pair.
// Lives outside `state` (and outside render()'s reach otherwise) since it isn't
// itself rendered content, only something the toolbar button/Ctrl+Z reads the
// length and top label of. Cleared whenever a different folder is opened, since
// its entries close over paths in the *previous* catalog.
let undoStack = [];
const MAX_UNDO = 50; // oldest entries just age out; any trashed file they reference is purged on next launch anyway
let undoIdCounter = 0; // stable per-entry id — the preview pane's "Recent" list (see renderPreviewEmpty) needs to target one specific entry regardless of where it sits in the stack, which a plain array index can't survive across a re-render

function pushUndo(label, undo) {
  // `time`/`id` ride along for the preview pane's "Recent" activity list (see
  // renderPreviewEmpty) — this stack is otherwise purely an undo mechanism,
  // but every mutating action already funnels through here with a
  // human-readable label, which is exactly what a recent-activity feed needs.
  undoStack.push({ id: ++undoIdCounter, label, undo, time: Date.now() });
  if (undoStack.length > MAX_UNDO) undoStack.shift();
  // Deferred rather than called inline: several callers (e.g. a text field's
  // blur handler, fired when Tab moves focus off it) invoke pushUndo() in the
  // middle of the browser's own default action for that key -- it blurs the
  // old field, runs this handler, then focuses whatever field is next in tab
  // order. Rendering synchronously here tears down and rebuilds the DOM
  // *before* that focus-the-next-field step runs, so the browser ends up
  // trying to focus a node that no longer exists and focus falls back to
  // <body> -- the next Tab press then starts over from the top of the page.
  // Pushing render() to the next tick lets that focus move land first; by the
  // time render() runs, document.activeElement is the real next field, and
  // render()'s own captureFocus/restoreFocus carries it over to its
  // freshly-rebuilt replacement.
  setTimeout(render, 0);
}

// Undoes the most recent action — the toolbar Undo button and Ctrl+Z.
async function performUndo() {
  const last = undoStack[undoStack.length - 1];
  if (!last) return;
  await undoActionById(last.id);
}

// Undoes one specific action regardless of where it sits in the stack — the
// "Recent" list's per-row undo button. Splicing it out (rather than only ever
// popping the top) means an action can be undone out of order; later entries
// still in the stack keep referencing whatever they originally closed over,
// which is usually fine (each undo call is self-contained) but can occasionally
// compound oddly if a later action really did depend on this one having
// happened first (e.g. a tag edit on a file an earlier-in-the-stack move is
// about to relocate) — an inherent tradeoff of allowing out-of-order undo at all.
async function undoActionById(id) {
  const idx = undoStack.findIndex((a) => a.id === id);
  if (idx === -1) return;
  const [action] = undoStack.splice(idx, 1);
  try {
    await action.undo();
  } catch (e) {
    alert(`Couldn't undo "${action.label}":\n${e.message || e}`);
  }
  await refreshFiles();
}

// ---- Pending metadata writes ----
// Every tag/comment edit fires its updateFileMeta IPC call without the caller
// waiting on it (so the UI stays responsive), which means a refresh can start
// while a write is still in flight. Since refreshFiles() re-reads every file's
// metadata straight off disk and replaces state.files wholesale, a write that
// hasn't landed yet gets clobbered by the stale read that follows it — the
// edit looks like it "disappeared". This is normally a narrow race, but it
// widens a lot on a network/cloud-synced folder (e.g. SharePoint/OneDrive)
// where each metadata write takes far longer than on local disk. Tracking
// every in-flight write here lets refreshFiles() wait for all of them to
// settle before it re-reads, so a refresh can never observe a half-written
// state.
const pendingMetaWrites = new Set();

function saveFileMeta(folder, path, patch) {
  const promise = attemptSaveFileMeta(folder, path, patch);
  pendingMetaWrites.add(promise);
  const forget = () => pendingMetaWrites.delete(promise);
  promise.then(forget, forget);
  return promise;
}

// A failed write used to fail silently: the optimistic in-memory edit stuck
// around until the next refresh quietly reverted it, with nothing to explain
// why. Surface it instead, same as the other file operations (move/delete/
// open) already do — most likely cause on a shared synced folder is another
// machine (or the sync client itself) holding the file locked. The main
// process already retries the write itself a couple of times before this
// catch ever runs, so landing here means those automatic retries didn't clear
// it — offer one manual retry, and if that fails too the lock is probably
// going to outlast the user sitting here, so tell them to come back later
// instead of prompting to retry again.
async function attemptSaveFileMeta(folder, path, patch, isRetry = false) {
  try {
    const result = await window.api.updateFileMeta(folder, path, patch);
    if (result && result.recovered) applyRecoveredMeta(folder, path, result.recovered);
  } catch (e) {
    const name = path.split("/").pop();
    if (!isRetry && confirm(`Couldn't save changes to "${name}":\n${e.message || e}\n\nRetry?`)) {
      return attemptSaveFileMeta(folder, path, patch, true);
    }
    if (isRetry) {
      alert(`Still couldn't save changes to "${name}". Please try again in a few minutes.`);
    }
    throw e;
  }
}

// The main process found a save that got stuck earlier (see recoverStuckWrite
// in main.js) and wrote its change into the file along with this one. Apply
// that same change to the in-memory file so it shows now, and so this
// window's next save of the file includes it instead of overwriting it. Only
// the recovered items are added or removed: replacing the whole list with the
// saved one could undo typing done while the save was in flight.
function applyRecoveredMeta(folder, path, recovered) {
  if (state.folder !== folder) return;
  const file = state.files.find((f) => f.path === path);
  if (!file) return;
  const tags = file.tags.filter((t) => !recovered.tagsRemoved.includes(t));
  for (const t of recovered.tagsAdded) if (!tags.includes(t)) tags.push(t);
  file.tags = tags;
  const comments = [...file.comments];
  for (const c of recovered.comments) if (!comments.includes(c)) comments.push(c);
  file.comments = comments;
  render();
}

async function waitForPendingMetaWrites() {
  // Iterate as a snapshot: awaiting can let new writes queue (e.g. an undo
  // callback firing its own save), so loop until nothing's left pending.
  while (pendingMetaWrites.size > 0) {
    await Promise.allSettled([...pendingMetaWrites]);
  }
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  // GB tier: a single catalog file never gets this big, but the preview
  // pane's "This folder" total (see renderPreviewEmpty) sums every file in
  // the folder, which routinely does.
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function formatDate(ms) {
  return new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

// "Recent" activity timestamps (see renderPreviewEmpty) — a short window as
// minutes-ago, today's entries with a clock time, yesterday by name, and a
// plain date beyond that (formatDate above).
function formatRelativeTime(ms) {
  const now = Date.now();
  const diffMin = Math.floor((now - ms) / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin} minute${diffMin === 1 ? "" : "s"} ago`;
  const d = new Date(ms);
  const today = new Date(now);
  if (d.toDateString() === today.toDateString()) {
    return `Today, ${d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
  }
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return formatDate(ms);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
}

// escapeHtml, plus double quotes — for a value going inside an attribute.
function escapeAttr(str) {
  return escapeHtml(str ?? "").replace(/"/g, "&quot;");
}

function extLabel(ext) {
  if (ext === ".pdf") return "PDF";
  if (ext === ".png") return "PNG";
  return "JPG";
}

// Returns every selected file, in `state.files` order (rather than Set
// iteration order) so the grid, mini-preview grid, and batch operations all
// see selected files in a stable, predictable order.
function getSelectedFiles() {
  return state.files.filter((f) => state.selected.has(f.path));
}

function getAllTags() {
  const counts = {};
  state.files.forEach((f) => f.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
}

// The rail's folder list. Files are filed by status (see main.js's
// fileByEntryStatus and fileLooseFiles), so Inbox, Entered and Canceled are
// always listed, even while empty, and nothing sits loose at the root. Any
// other top-level folder that holds files (made by hand outside the app) is
// listed after them so its files stay reachable; counts include subfolders.
const INBOX_FOLDER = "Inbox";
const CANCELED_FOLDER = "Canceled";
const STATUS_FOLDERS = [INBOX_FOLDER, "Entered", CANCELED_FOLDER];

// A canceled application's file is kept in Canceled (see cancelSelected) and
// left out of the tracker, the summary and the export.
function isCanceled(file) {
  return file.path.startsWith(`${CANCELED_FOLDER}/`);
}

function railFolders(files) {
  const counts = new Map(STATUS_FOLDERS.map((name) => [name, 0]));
  files.forEach((f) => {
    if (!f.dir) return;
    const top = f.dir.split("/")[0];
    counts.set(top, (counts.get(top) || 0) + 1);
  });
  const others = [...counts.keys()]
    .filter((name) => !STATUS_FOLDERS.includes(name))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  return [...STATUS_FOLDERS, ...others].map((name) => ({ name, count: counts.get(name) }));
}

function getTagColor(name) {
  const t = state.predefinedTags.find((p) => p.name === name);
  return (t && t.color) || null;
}

// ---- Color math (shared by tag-chip coloring and the tag manager's color picker) ----

function clamp(min, max, v) {
  return Math.min(max, Math.max(min, v));
}

function hexToRgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  const clean = m ? m[1] : "006d46";
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToHex(r, g, b) {
  const c = (n) => clamp(0, 255, Math.round(n)).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

function rgbToHsv(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : d / max;
  return { h, s, v: max };
}

function hsvToRgb(h, s, v) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r, g, b;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}

// A pale tag color (the default "Waiting" sage, or any other light custom pick)
// reads poorly as text on its own tint, so it falls back to an outline treatment
// with a darkened readout instead — everything else gets a light filled tint.
// This is a general rule (works for any color a user picks), not a lookup of
// specific tag names.
function chipTone(hex) {
  if (!hex) return { bg: "var(--green-100)", color: "var(--accent-text)", border: "transparent" };
  const { r, g, b } = hexToRgb(hex);
  const lin = (c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  if (L > 0.55) {
    return { bg: "var(--surface-card)", border: hex, color: `color-mix(in srgb, ${hex} 55%, var(--chip-pale-ink))` };
  }
  return { bg: `color-mix(in srgb, ${hex} var(--chip-tint), var(--surface-card))`, border: "transparent", color: `color-mix(in srgb, ${hex} var(--chip-ink), white)` };
}

function tagStyleAttr(tagName) {
  const hex = getTagColor(tagName);
  if (!hex) return "";
  const tone = chipTone(hex);
  return ` style="--tag-bg:${tone.bg}; --tag-color:${tone.color}; --tag-border:${tone.border};"`;
}

function sortFiles(files) {
  const arr = [...files];
  const dm = state.sortDir === "desc" ? -1 : 1; // direction multiplier
  const byName = (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
  if (state.sortBy === "name") {
    arr.sort((a, b) => dm * byName(a, b));
  } else if (state.sortBy === "date") {
    arr.sort((a, b) => dm * (a.created - b.created)); // dm=-1 (the default for "date") reads newest first
  } else if (state.sortBy === "size") {
    arr.sort((a, b) => dm * (a.size - b.size));
  } else if (state.sortBy === "dir") {
    arr.sort((a, b) => {
      const cmp = dm * (a.dir || "").localeCompare(b.dir || "", undefined, { sensitivity: "base" });
      return cmp !== 0 ? cmp : byName(a, b);
    });
  } else if (state.sortBy === "tag") {
    arr.sort((a, b) => {
      const at = [...a.tags].sort()[0] || "";
      const bt = [...b.tags].sort()[0] || "";
      if (!at && bt) return 1; // untagged files sink to the bottom regardless of direction
      if (at && !bt) return -1;
      const cmp = dm * at.localeCompare(bt, undefined, { sensitivity: "base" });
      return cmp !== 0 ? cmp : byName(a, b);
    });
  }
  return arr;
}

function getFiltered() {
  const filtered = state.files
    .filter((f) => f.name.toLowerCase().includes(state.search.toLowerCase()))
    .filter((f) => !state.untaggedOnly || f.tags.length === 0)
    .filter((f) => [...state.activeTags].every((t) => f.tags.includes(t)))
    .filter((f) => !state.activeFolder || f.dir === state.activeFolder || f.dir.startsWith(state.activeFolder + "/"))
    .filter((f) => recordMatchesPlan(f.appForm));
  return sortFiles(filtered);
}

// The rail's Plans filter (state.activePlan), shared by the Files, Tracker,
// and Summary views.
function recordMatchesPlan(record) {
  if (state.activePlan === null) return true;
  return (record.plan || NO_PLAN) === state.activePlan;
}

async function refreshFiles(skipFocusNudge = false) {
  if (!state.folder) return;
  state.refreshing = true;
  render();
  try {
    // A tag/comment edit's write can still be in flight (comments are debounced
    // 300ms behind typing; nothing else here is awaited by its caller either) when
    // a refresh kicks off. Since listFiles reads straight off disk and replaces
    // state.files wholesale, reading before that write lands would make the edit
    // look like it never happened. Flush the debounce and wait out every pending
    // write first so the read below always reflects the latest edits.
    flushPendingComments();
    flushPendingRecordSaves();
    await waitForPendingMetaWrites();
    // The API config too: the daily import on another computer keeps its
    // status there, which the banner reads.
    [state.files, state.allFolders, state.records, state.plans, state.apiConfig] = await Promise.all([
      window.api.listFiles(state.folder),
      window.api.listFolders(state.folder),
      window.api.listRecords(state.folder),
      window.api.getPlans(state.folder),
      window.api.getApiConfig(state.folder),
    ]);
    // Drop any selected paths that no longer exist under this name (moved elsewhere
    // by this same action, deleted, or changed outside the app) rather than leaving
    // a stale selection the user can't see.
    const validPaths = new Set(state.files.map((f) => f.path));
    state.selected.forEach((p) => {
      if (!validPaths.has(p)) state.selected.delete(p);
    });
  } finally {
    state.refreshing = false;
    lastRefreshAt = Date.now();
  }
  render();
  // Works around a Windows/Chromium quirk where rebuilding the DOM (just done by
  // the render() above) can leave any <select> unresponsive to clicks until the
  // window loses and regains focus — see the main-process handler for details.
  // Skipped on the very first render of a freshly opened window (see caller),
  // since blurring/refocusing the window before Windows has finished giving it
  // focus is what was leaving the app opening behind other windows on launch.
  if (!skipFocusNudge) window.api.nudgeWindowFocus();
  // Every refresh (opening the folder, the 5-minute timer, coming back to
  // the window) is a chance for the daily import to run, if it's this
  // computer's and it's due. Not awaited -- a check can take a while.
  maybeRunDailyImport();
}

// Auto-refresh: periodically rescans the open folder for changes made outside
// the app (e.g. a sync client dropping in new bills) without waiting for a
// manual click on the refresh button. Skipped while a refresh is already
// running, the tag manager is open, or focus is in a text field — a background
// reload would otherwise clobber an in-progress tag-manager edit or comment
// being typed, since the reload's data reflects disk, not whatever's mid-edit.
const AUTO_REFRESH_INTERVAL_MS = 5 * 60 * 1000;
// Coming back to the window after a while also rescans — on the shared
// OneDrive folder, that's when coworkers' edits are most likely to have
// landed. Throttled, since refreshFiles' own focus nudge (and plain
// alt-tabbing) fires focus events constantly.
const FOCUS_REFRESH_MIN_GAP_MS = 60 * 1000;
let lastRefreshAt = 0;

function backgroundRefreshAllowed() {
  if (!state.folder || state.refreshing || state.tagModalOpen || state.plansModalOpen) return false;
  return !isEditableTarget(document.activeElement);
}

setInterval(() => {
  if (!backgroundRefreshAllowed()) return;
  refreshFiles(true); // skipFocusNudge — this isn't a user-initiated action, so it shouldn't blur/refocus the window
}, AUTO_REFRESH_INTERVAL_MS);

window.addEventListener("focus", () => {
  followAbAppsFolder();
  if (!backgroundRefreshAllowed() || Date.now() - lastRefreshAt < FOCUS_REFRESH_MIN_GAP_MS) return;
  refreshFiles(true);
});

// Where the applications belong while someone is signed in to AB Apps (see
// main.js's abAppsFolderChoice): { reason, target, canMove }. Re-checked on
// focus, so a move a manager made on another computer, or a sign-in to AB
// Apps, opens the AB Apps folder here too.
async function followAbAppsFolder() {
  const next = await window.api.getAbAppsFolder();
  const changed = JSON.stringify(next) !== JSON.stringify(state.abAppsFolder);
  state.abAppsFolder = next;
  if (next.reason === "ab-apps" && state.folder && state.folder.toLowerCase() !== next.target.toLowerCase()) {
    await openFolder(await window.api.getLastFolder());
  } else if (changed) {
    render();
  }
}

async function moveToAbAppsFolder() {
  try {
    const result = await window.api.moveToAbAppsFolder();
    if (!result) return;
    state.abAppsFolder = await window.api.getAbAppsFolder();
    await openFolder(result.folder);
  } catch (e) {
    alert(`Couldn't move the applications:
${e.message || e}`);
  }
}

async function chooseFolder() {
  const folder = await window.api.selectFolder();
  if (!folder) return;
  await openFolder(folder);
}

// Shared by manual folder selection and the auto-reopen on launch. `isStartup`
// is set only by the launch-time auto-reopen, so the first refresh's focus
// nudge (see refreshFiles) is skipped there but still runs for a folder picked
// by hand mid-session.
async function openFolder(folder, isStartup = false) {
  state.folder = folder;
  state.selected = new Set();
  state.selectAnchor = null;
  state.activeTags = new Set();
  state.activeFolder = INBOX_FOLDER; // opens on what's still waiting to be entered
  state.untaggedOnly = false;
  state.search = "";
  state.activePlan = null;
  state.trackerSearch = "";
  state.trackerStatus = "all";
  undoStack = []; // entries close over paths in the previous folder — discard them
  state.predefinedTags = await window.api.getTagConfig(folder);
  state.apiConfig = await window.api.getApiConfig(folder);
  window.api.setLastFolder(folder);
  await refreshFiles(isStartup);
}

// Adds `tag` to every selected file that doesn't already have it. With a
// single file selected this is just that file; with many, it applies to the
// whole batch in one undo step.
async function addTag(raw) {
  const tag = (raw || "").trim();
  if (!tag) return;
  const files = getSelectedFiles().filter((f) => !f.tags.includes(tag));
  if (files.length === 0) return;
  const prev = files.map((f) => ({ path: f.path, tags: [...f.tags] }));
  files.forEach((f) => {
    f.tags = [...f.tags, tag];
  });
  render();
  await Promise.all(files.map((f) => saveFileMeta(state.folder, f.path, { tags: f.tags })));
  pushUndo(`Add tag "${tag}"`, () =>
    Promise.all(prev.map((p) => saveFileMeta(state.folder, p.path, { tags: p.tags })))
  );
}

// Removes `tag` from every selected file that currently has it.
async function removeTag(tag) {
  const files = getSelectedFiles().filter((f) => f.tags.includes(tag));
  if (files.length === 0) return;
  const prev = files.map((f) => ({ path: f.path, tags: [...f.tags] }));
  files.forEach((f) => {
    f.tags = f.tags.filter((t) => t !== tag);
  });
  render();
  await Promise.all(files.map((f) => saveFileMeta(state.folder, f.path, { tags: f.tags })));
  pushUndo(`Remove tag "${tag}"`, () =>
    Promise.all(prev.map((p) => saveFileMeta(state.folder, p.path, { tags: p.tags })))
  );
}

const commentDebounce = {}; // per-index timer while a comment's textarea is being typed in
function updateComment(idx, value) {
  const file = getSelectedFiles()[0];
  if (!file) return;
  file.comments[idx] = value;
  if (commentDebounce[idx]) clearTimeout(commentDebounce[idx].timer);
  commentDebounce[idx] = {
    timer: setTimeout(() => flushComment(idx), 300),
    flush: () => saveFileMeta(state.folder, file.path, { comments: file.comments }),
  };
}

// Immediately commits a comment edit that's still sitting in its debounce
// window, instead of waiting out the remaining delay. Used both when the
// debounce timer itself fires and — critically — right before a refresh reads
// the folder back off disk, so that read can never land ahead of this write.
function flushComment(idx) {
  const pending = commentDebounce[idx];
  if (!pending) return;
  clearTimeout(pending.timer);
  delete commentDebounce[idx];
  pending.flush();
}

function flushPendingComments() {
  Object.keys(commentDebounce).forEach((idx) => flushComment(idx));
}

// ---- Application records (see application-form.js) ----
// A tracker "row" is one record plus where it's stored: { key, record,
// file } — `file` is the application file whose sidecar holds the record,
// or null for a record-only row (state.records, see main.js's
// list-records). Every edit — the preview pane's Application fields, a
// Tracker cell, a bulk change from the multi-select pane — goes through
// setRecordFields/wireRecordTextInput below, so they all save and undo the
// same way.

function rowForFile(file) {
  return { key: `f:${file.path}`, record: file.appForm, file };
}

function rowForRecord(record) {
  return { key: `r:${record.id}`, record, file: null };
}

function allRows() {
  return [...state.files.filter((f) => !isCanceled(f)).map(rowForFile), ...state.records.map(rowForRecord)];
}

// ---- Possible duplicates ----
// Every application that isn't canceled -- file or tracker row, paper or
// online -- checked against every other by the first and last words of its
// name (see application-form.js's findPossibleDuplicates). Worked out from
// what's loaded, so a name typed in on a scanned application is checked as
// soon as it's saved, and one the daily import brought in as soon as it
// shows up. Canceling (or deleting) one of the pair is what clears the flag.
//
// Row key -> the other rows. One render asks for this once per card or
// row, so it's worked out once and then forgotten after the current task.
let duplicateCache = null;

function possibleDuplicates() {
  if (!duplicateCache) {
    const found = findPossibleDuplicates(allRows(), (row) => row.record.name);
    duplicateCache = new Map([...found].map(([row, others]) => [row.key, others]));
    queueMicrotask(() => (duplicateCache = null));
  }
  return duplicateCache;
}

function duplicatesOfRow(row) {
  return possibleDuplicates().get(row.key) || [];
}

// "Amos K Beiler (MAAP, Entered/Beiler.pdf)" -- enough to find the other one.
function describeDuplicateRow(row) {
  const where = row.file ? row.file.path : "tracker row, no file";
  return `${row.record.name} (${[row.record.plan || "no plan", where].join(", ")})`;
}

function duplicateTitle(others) {
  return `Possible duplicate -- same first and last name as:\n${others.map(describeDuplicateRow).join("\n")}`;
}

// A small flag for a card, list row or tracker cell; "" when there's nothing to flag.
function duplicateFlagHtml(row, { label = false } = {}) {
  const others = duplicatesOfRow(row);
  if (others.length === 0) return "";
  const title = escapeAttr(duplicateTitle(others));
  return `<span class="bm-dup-flag" title="${title}" aria-label="${title}">${ICONS.alert}${label ? " Possible duplicate" : ""}</span>`;
}

// The Application panel's note under the name: who else it might be.
function duplicateNoteHtml(row) {
  const others = duplicatesOfRow(row);
  if (others.length === 0) return "";
  return `
    <div class="bm-dup-note bm-appfields-wide" role="note">
      ${ICONS.alert}
      <div>
        <strong>Possible duplicate.</strong> Same first and last name as:
        <ul>${others.map((o) => `<li>${escapeHtml(describeDuplicateRow(o))}</li>`).join("")}</ul>
      </div>
    </div>`;
}

// A file's comments live in its own metadata; a record-only row's (e.g. an
// old spreadsheet's Notes, see application-form.js's importedComment) in
// the record itself.
function rowComments(row) {
  return [...(row.file ? row.file.comments : []), ...(row.record.comments || [])];
}

// Same in-flight tracking as saveFileMeta, so a refresh can't race ahead of
// this write.
function trackWrite(promise) {
  pendingMetaWrites.add(promise);
  const forget = () => pendingMetaWrites.delete(promise);
  promise.then(forget, forget);
  return promise;
}

// Where a row's record is written — plain values, so an undo closure still
// points at the right place after a refresh has replaced the row objects.
function rowTarget(row) {
  return { file: row.file ? row.file.path : null, id: row.record.id || null, label: row.record.name || (row.file ? row.file.name : "this row") };
}

// Saves just the fields in `patch`, merged on disk into whatever the record
// holds right now (see main.js's mergeRecordPatch) — the folder is shared,
// and someone else may have changed another field of the same application
// since this window loaded it.
//
// Setting or clearing a file's entry date also moves the file, into Entered
// or back to Inbox (see main.js's fileByEntryStatus). `target.file` is
// updated in place to follow it, so an undo holding this same target — see
// setRecordFields — moves it back from wherever it went.
function patchTarget(target, patch) {
  const editor = commentSignerName() || "Unknown";
  if (!target.file) return trackWrite(window.api.patchRecord(state.folder, target.id, patch, editor));
  return trackWrite(
    window.api.patchAppForm(state.folder, target.file, patch, editor).then(({ record, path, moveError }) => {
      if (path !== target.file) {
        followMovedFile(target.file, path);
        target.file = path;
      }
      if (moveError) alert(moveError);
      return record;
    })
  );
}

// Points everything that tracks a file by path at its new one after a move
// into Entered or Inbox — the selection, review
// mode's cursor, and the file object itself (a row built from it may still
// have a debounced text save pending) — then rescans so the grid and folder
// tree catch up.
function followMovedFile(from, to) {
  const swap = (p) => (p === from ? to : p);
  if (state.selected.has(from)) {
    state.selected.delete(from);
    state.selected.add(to);
  }
  state.selectAnchor = swap(state.selectAnchor);
  state.navCursor = swap(state.navCursor);
  state.reviewCursor = swap(state.reviewCursor);
  const file = state.files.find((f) => f.path === from);
  if (file) file.path = to;
  scheduleMoveRefresh();
}

// A bulk "Entered today" moves every file at once; one rescan covers the lot.
let moveRefreshTimer = null;
function scheduleMoveRefresh() {
  clearTimeout(moveRefreshTimer);
  moveRefreshTimer = setTimeout(() => refreshFiles(), 100);
}

// A save that still fails after main.js's own retries (a file locked for
// longer than a moment, or a row/file someone else just deleted or moved)
// is reported rather than lost quietly, and the view resyncs with disk.
function reportSaveError(target, e) {
  const msg = String((e && e.message) || e).replace(/^Error invoking remote method '[^']+': (Error: )?/, "");
  alert(`Couldn't save changes to "${target.label}":\n${msg}`);
  refreshFiles();
}

// Takes the merged record back from disk, picking up anyone else's edits to
// the row's other fields — except a field with a keystroke save still
// pending, whose newer value is the one on screen. `target` defaults to a
// fresh one; setRecordFields passes the one its undo snapshot holds.
function patchRow(row, patch, target = rowTarget(row)) {
  return patchTarget(target, patch).then(
    (merged) => {
      if (row.file) row.file.path = target.file;
      if (!merged) return;
      for (const [key, value] of Object.entries(merged)) {
        if (!recordSaveDebounce[`${row.key}|${key}`]) row.record[key] = value;
      }
    },
    (e) => reportSaveError(target, e)
  );
}

// An undo puts back just the fields the action changed — not a whole stale
// copy of the record over whatever else has happened to it since.
function snapshotFields(row, keys) {
  return { target: rowTarget(row), data: Object.fromEntries(keys.map((k) => [k, row.record[k]])) };
}

function restoreSnapshots(snaps) {
  return Promise.all(snaps.map((s) => patchTarget(s.target, s.data)));
}

// A discrete change (a date, a select, a checkbox, a "Today" click): saved
// right away as one undo step.
function setRecordFields(row, patch, label = "Edit application") {
  const snap = snapshotFields(row, Object.keys(patch));
  Object.assign(row.record, patch);
  patchRow(row, patch, snap.target);
  pushUndo(label, () => restoreSnapshots([snap]));
}

// Checking the box stamps today as the card's sent date; the date input
// beside it (shown while checked) can then be changed to the real day.
function setCardSent(row, checked) {
  setRecordFields(row, { cardSent: checked, cardSentDate: checked ? todayIso() : "" }, checked ? "Mark card sent" : "Mark card not sent");
}

// The multi-select pane's equivalent: one patch to every selected file's
// record, one undo step for the lot.
function setRecordFieldsForFiles(files, patch, label) {
  if (files.length === 0) return;
  const rows = files.map(rowForFile);
  const snaps = rows.map((row) => snapshotFields(row, Object.keys(patch)));
  rows.forEach((row, i) => {
    Object.assign(row.record, patch);
    patchRow(row, patch, snaps[i].target);
  });
  pushUndo(label, () => restoreSnapshots(snaps));
}

// Text fields save as you type (debounced, keyed by row + field so stepping
// between files never mixes up whose timer is pending) and become one undo
// step per focus-to-blur, same shape as updateComment/flushComment above.
// No render() while typing — nothing else on screen depends on a text field
// mid-edit, and the blur's pushUndo re-renders once it's done.
const recordSaveDebounce = {};

function scheduleRowSave(row, field, value) {
  const key = `${row.key}|${field}`;
  if (recordSaveDebounce[key]) clearTimeout(recordSaveDebounce[key].timer);
  recordSaveDebounce[key] = {
    timer: setTimeout(() => flushRowSave(key), 400),
    flush: () => patchRow(row, { [field]: value }),
  };
}

function flushRowSave(key) {
  const pending = recordSaveDebounce[key];
  if (!pending) return;
  clearTimeout(pending.timer);
  delete recordSaveDebounce[key];
  pending.flush();
}

function flushPendingRecordSaves() {
  Object.keys(recordSaveDebounce).forEach((key) => flushRowSave(key));
}

const RECORD_FIELD_LABELS = { name: "name", memberId: "member ID" };

function wireRecordTextInput(input, row, field) {
  let before = null;
  input.addEventListener("focus", () => {
    before = snapshotFields(row, [field]);
  });
  input.addEventListener("input", () => {
    row.record[field] = input.value;
    scheduleRowSave(row, field, input.value);
  });
  input.addEventListener("blur", () => {
    flushRowSave(`${row.key}|${field}`);
    const snap = before;
    before = null;
    if (!snap || snap.data[field] === input.value) return;
    pushUndo(`Edit ${RECORD_FIELD_LABELS[field] || field}`, () => restoreSnapshots([snap]));
  });
  // Enter commits a single-line cell the way a spreadsheet does.
  if (input.tagName === "INPUT") {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") input.blur();
    });
  }
}

// Captured when a comment textarea gains focus (see renderPreview), keyed by
// index, as the undo boundary for that field: whatever's typed before the next
// blur becomes one undo step, rather than one per keystroke.
const commentEditSnapshot = {};

// Signature line auto-appended as line two of every newly-created comment, so
// whoever reads it later knows who wrote it and when. Uses commenterName as
// typed/stored in settings.json (see main.js) rather than any OS-level
// account name, since one device can be shared and the name is meant to be
// whatever the person answered the "Your name for comments" prompt with —
// unless someone's signed in to AB Apps, whose name wins (see commentSignerName).
function commentAttributionLine() {
  const name = commentSignerName() || "Unknown";
  const stamp = new Date().toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  return `— ${name} · ${stamp}`;
}

function addComment() {
  const file = getSelectedFiles()[0];
  if (!file) return;
  const prevComments = [...file.comments];
  const path = file.path;
  // Blank first line is where the user types; the signature is pre-filled as
  // line two so it's there even if they close the app before typing anything.
  file.comments = [...file.comments, `\n${commentAttributionLine()}`];
  render();
  saveFileMeta(state.folder, path, { comments: file.comments });
  const areas = document.querySelectorAll(".bm-comment-area");
  const last = areas[areas.length - 1];
  if (last) {
    last.focus();
    last.setSelectionRange(0, 0); // cursor at the very start, ahead of the signature
  }
  pushUndo("Add comment", () => saveFileMeta(state.folder, path, { comments: prevComments }));
}

function removeComment(idx) {
  const file = getSelectedFiles()[0];
  if (!file) return;
  const prevComments = [...file.comments];
  const path = file.path;
  if (commentDebounce[idx]) clearTimeout(commentDebounce[idx].timer);
  delete commentDebounce[idx];
  file.comments = file.comments.filter((_, i) => i !== idx);
  render();
  saveFileMeta(state.folder, path, { comments: file.comments });
  pushUndo("Remove comment", () => saveFileMeta(state.folder, path, { comments: prevComments }));
}

// Appends `text` as a new comment on every selected file at once — the
// multi-select preview's equivalent of "Add comment", since editing each
// file's own comment list individually isn't practical once more than one
// file is selected.
async function addCommentToSelected(text) {
  const comment = (text || "").trim();
  if (!comment) return;
  const signed = `${comment}\n${commentAttributionLine()}`;
  const files = getSelectedFiles();
  if (files.length === 0) return;
  const prev = files.map((f) => ({ path: f.path, comments: [...f.comments] }));
  files.forEach((f) => {
    f.comments = [...f.comments, signed];
  });
  render();
  await Promise.all(files.map((f) => saveFileMeta(state.folder, f.path, { comments: f.comments })));
  pushUndo(`Add comment to ${files.length} files`, () =>
    Promise.all(prev.map((p) => saveFileMeta(state.folder, p.path, { comments: p.comments })))
  );
}

async function openFile(relPath) {
  if (!state.folder) return;
  const error = await window.api.openFile(state.folder, relPath);
  if (error) alert(`Couldn't open "${relPath}":\n${error}`);
}

// Deletes every selected file in one action. Each file is trashed
// independently, so one locked/in-use file doesn't block the rest, and Undo
// brings the whole batch back as one step.
async function deleteSelected() {
  const files = getSelectedFiles();
  if (files.length === 0 || !state.folder) return;
  const paths = files.map((f) => f.path);
  const label = files.length === 1 ? `"${files[0].name}"` : `${files.length} files`;
  if (!confirm(`Delete ${label} from disk? You can undo this with Ctrl+Z until you close the app.`)) return;
  let deleted = [];
  let errors = [];
  try {
    const result = await window.api.deleteFiles(state.folder, paths);
    deleted = (result && result.deleted) || [];
    errors = (result && result.errors) || [];
  } catch (e) {
    errors = paths.map((p) => ({ path: p, error: e.message || String(e) }));
  } finally {
    state.selected = new Set();
    await refreshFiles();
  }
  if (deleted.length > 0) {
    pushUndo(`Delete ${deleted.length} file${deleted.length === 1 ? "" : "s"}`, () => undoBulkDelete(deleted));
  }
  if (errors.length > 0) {
    alert(
      `Deleted ${deleted.length} of ${paths.length} file(s). ${errors.length} failed:\n\n` +
        errors.map((e) => `• ${e.path}: ${e.error}`).join("\n")
    );
  }
}

// Restores every file in `deleted` (each a { path, trashPath } pair from
// delete-files-batch) back to where it was. Collisions since the delete (a
// same-named file having reappeared at the old spot) are reported together
// rather than aborting the rest of the batch.
async function undoBulkDelete(deleted) {
  const errors = [];
  for (const { path: relPath, trashPath } of deleted) {
    const result = await window.api.restoreFile(trashPath, state.folder, relPath);
    if (result && result.error) errors.push(`${relPath}: ${result.error}`);
  }
  if (errors.length > 0) {
    throw new Error(`Some files couldn't be restored:\n${errors.join("\n")}`);
  }
}

// Cancels the selected applications (moves them into Canceled) or, with
// `canceled` false, restores them to Entered or Inbox (see main.js's
// set-canceled). Nothing is deleted, so no confirm: Ctrl+Z, or Restore,
// moves them back.
async function setSelectedCanceled(canceled) {
  const files = getSelectedFiles().filter((f) => isCanceled(f) !== canceled);
  if (files.length === 0 || !state.folder) return;
  flushPendingComments();
  flushPendingRecordSaves();
  await Promise.all([...pendingMetaWrites]);
  let moved = [];
  let errors = [];
  try {
    const result = await window.api.setCanceled(state.folder, files.map((f) => f.path), canceled);
    moved = result.moved;
    errors = result.errors;
  } catch (e) {
    errors = files.map((f) => ({ path: f.path, error: e.message || String(e) }));
  } finally {
    state.selected = new Set();
    state.selectAnchor = null;
    await refreshFiles();
  }
  if (moved.length > 0) {
    const n = moved.length;
    const what = n === 1 ? "application" : `${n} applications`;
    pushUndo(`${canceled ? "Cancel" : "Restore"} ${what}`, async () => {
      const result = await window.api.setCanceled(state.folder, moved.map((m) => m.to), !canceled);
      if (result.errors.length > 0) throw new Error(result.errors.map((e) => `${e.path}: ${e.error}`).join("\n"));
    });
  }
  if (errors.length > 0) {
    alert(
      `${canceled ? "Canceled" : "Restored"} ${moved.length} of ${files.length}. ${errors.length} failed:\n\n` +
        errors.map((e) => `• ${e.path}: ${e.error}`).join("\n")
    );
  }
}

// ---- Drag-and-drop import from the OS file explorer ----

// `absPaths` are the dropped items' resolved absolute OS paths (see the
// drop handler in renderGridInto, which resolves each File via
// window.api.getPathForFile before calling this). Always imports into Inbox,
// whichever folder is being viewed — a new file hasn't been entered yet, and
// setting its entry date is what moves it on to Entered (see main.js's
// fileByEntryStatus). Copies rather than moves (see
// importOneFile in main.js), so the newly-added files land selected and
// undoing sends them to trash — deleteSelected's own undo path, run
// forward instead of back.
async function importDroppedFiles(absPaths) {
  if (!state.folder || absPaths.length === 0) return;
  const destDir = "Inbox";
  let imported = [];
  let errors = [];
  try {
    const result = await window.api.importFiles(state.folder, absPaths, destDir);
    imported = (result && result.imported) || [];
    errors = (result && result.errors) || [];
  } catch (e) {
    errors = absPaths.map((p) => ({ path: p, error: e.message || String(e) }));
  } finally {
    if (imported.length > 0) {
      state.selected = new Set(imported);
      state.selectAnchor = imported[imported.length - 1];
    }
    await refreshFiles();
  }
  if (imported.length > 0) {
    pushUndo(`Import ${imported.length} file${imported.length === 1 ? "" : "s"}`, async () => {
      const r = await window.api.deleteFiles(state.folder, imported);
      if (r && r.errors && r.errors.length > 0) {
        throw new Error(r.errors.map((e) => `${e.path}: ${e.error}`).join("; "));
      }
      await refreshFiles();
    });
  }
  if (errors.length > 0) {
    const total = imported.length + errors.length;
    alert(
      `Imported ${imported.length} of ${total} file(s). ${errors.length} skipped:\n\n` +
        errors.map((e) => `• ${e.path}: ${e.error}`).join("\n")
    );
  }
}

// ---- Predefined tags (dropdown vocabulary + keyboard shortcuts) ----

function comboFromEvent(e) {
  if (["Control", "Meta", "Alt", "Shift"].includes(e.key)) return null;
  const parts = [];
  if (e.ctrlKey) parts.push("Ctrl");
  if (e.metaKey) parts.push("Cmd");
  if (e.altKey) parts.push("Alt");
  if (e.shiftKey) parts.push("Shift");
  let key = e.key;
  if (key === " ") key = "Space";
  else if (key.length === 1) key = key.toUpperCase();
  parts.push(key);
  return parts.join("+");
}

function isEditableTarget(elm) {
  return !!elm && (elm.tagName === "INPUT" || elm.tagName === "TEXTAREA" || elm.isContentEditable);
}

async function savePredefinedTags(tags) {
  state.predefinedTags = tags;
  if (!state.folder) return;
  try {
    await window.api.saveTagConfig(state.folder, tags);
  } catch (e) {
    const msg = String((e && e.message) || e).replace(/^Error invoking remote method '[^']+': (Error: )?/, "");
    alert(`Couldn't save the tag list:
${msg}`);
  }
}

function openTagManager() {
  if (state.aboutOpen) closeAbout();
  // origName tracks each row's starting name so a save can tell a rename (row kept,
  // name changed) apart from a brand-new row (origName ""), and detect deletions
  // (an origName with no surviving row) — see computeTagChanges.
  state.tagModalDraft = state.predefinedTags.map((t) => ({ ...t, origName: t.name }));
  state.tagModalOpen = true;
  render();
}

// Diffs the draft against the predefined-tag list it started from, returning what
// changed in terms of actual tag *names* so those edits can be mirrored onto every
// file that carries them: a name edit becomes a rename, a row that disappeared
// (removed, or cleared to blank — which save() drops anyway) becomes a removal.
function computeTagChanges(before, draft) {
  const renameMap = new Map(); // origName -> new name
  const keptOrigNames = new Set();
  draft.forEach((t) => {
    if (!t.origName) return; // brand-new row, no existing file tags reference it
    const trimmed = (t.name || "").trim();
    if (!trimmed) return; // name cleared — treated as a removal below
    keptOrigNames.add(t.origName);
    if (trimmed !== t.origName) renameMap.set(t.origName, trimmed);
  });
  const removedNames = before.map((t) => t.name).filter((name) => !keptOrigNames.has(name));
  return { renameMap, removedNames };
}

// Mirrors a tag rename/removal onto every file's own tags, matching what the tag
// manager just did to the predefined vocabulary. Writes are fired off without
// waiting — state.files is mutated in place first, so the grid/sidebar reflect the
// change immediately regardless of how long the metadata writes take. Returns
// each touched file's pre-change tags, so the caller can build an undo entry.
function applyTagChangesToFiles(renameMap, removedNames) {
  const snapshots = [];
  if (renameMap.size === 0 && removedNames.length === 0) return snapshots;
  const removedSet = new Set(removedNames);
  state.files.forEach((file) => {
    if (!file.tags.some((t) => renameMap.has(t) || removedSet.has(t))) return;
    snapshots.push({ path: file.path, prevTags: [...file.tags] });
    const seen = new Set();
    const newTags = [];
    file.tags.forEach((t) => {
      if (removedSet.has(t)) return;
      const mapped = renameMap.get(t) || t;
      if (!seen.has(mapped)) {
        seen.add(mapped);
        newTags.push(mapped);
      }
    });
    file.tags = newTags;
    saveFileMeta(state.folder, file.path, { tags: newTags });
  });
  return snapshots;
}

// Undoes a tag-manager save: restores the previous predefined-tag vocabulary and
// every file's pre-change tags. Doesn't try to restore activeTags filter chips —
// a rename/removal already reconciled those going forward; unwinding that too
// would be one more thing to keep in sync for a cosmetic edge case.
async function undoTagManagerSave(prevPredefinedTags, fileTagSnapshots) {
  await savePredefinedTags(prevPredefinedTags);
  for (const { path, prevTags } of fileTagSnapshots) {
    await saveFileMeta(state.folder, path, { tags: prevTags });
  }
}

// Keeps the active tag-filter selection in sync so a rename doesn't silently drop
// a filter chip and a removal doesn't leave a chip pointing at a tag that's gone.
function reconcileActiveTags(renameMap, removedNames) {
  if (renameMap.size === 0 && removedNames.length === 0) return;
  const removedSet = new Set(removedNames);
  const next = new Set();
  state.activeTags.forEach((t) => {
    if (removedSet.has(t)) return;
    next.add(renameMap.get(t) || t);
  });
  state.activeTags = next;
}

function closeTagManager(save) {
  stopRecordingShortcut();
  closeColorPicker();
  if (save) {
    const { renameMap, removedNames } = computeTagChanges(state.predefinedTags, state.tagModalDraft);
    const prevPredefinedTags = state.predefinedTags.map((t) => ({ ...t }));
    const fileTagSnapshots = applyTagChangesToFiles(renameMap, removedNames);
    reconcileActiveTags(renameMap, removedNames);
    const cleaned = state.tagModalDraft
      .map((t) => ({ name: t.name.trim(), shortcut: t.shortcut || "", color: t.color || "" }))
      .filter((t) => t.name);
    savePredefinedTags(cleaned);
    if (fileTagSnapshots.length > 0 || renameMap.size > 0 || removedNames.length > 0) {
      pushUndo("Edit predefined tags", () => undoTagManagerSave(prevPredefinedTags, fileTagSnapshots));
    }
  }
  state.tagModalOpen = false;
  state.tagModalDraft = null;
  state.recordingShortcutIdx = null;
  render();
}

function addDraftTagRow() {
  const color = TAG_COLOR_PALETTE[state.tagModalDraft.length % TAG_COLOR_PALETTE.length];
  state.tagModalDraft.push({ name: "", shortcut: "", color, origName: "" });
  render();
}

function removeDraftTagRow(idx) {
  if (state.recordingShortcutIdx === idx) stopRecordingShortcut();
  if (state.colorPicker && state.colorPicker.idx === idx) closeColorPicker();
  state.tagModalDraft.splice(idx, 1);
  render();
}

function clearDraftShortcut(idx) {
  state.tagModalDraft[idx].shortcut = "";
  render();
}

let activeShortcutHandler = null;

function stopRecordingShortcut() {
  if (activeShortcutHandler) {
    document.removeEventListener("keydown", activeShortcutHandler, true);
    activeShortcutHandler = null;
  }
  state.recordingShortcutIdx = null;
}

function startRecordingShortcut(idx) {
  stopRecordingShortcut();
  state.recordingShortcutIdx = idx;
  render();
  const handler = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.key === "Escape") {
      stopRecordingShortcut();
      render();
      return;
    }
    const combo = comboFromEvent(e);
    if (!combo) return; // a bare modifier key — keep listening
    state.tagModalDraft.forEach((t, i) => {
      if (i !== idx && t.shortcut === combo) t.shortcut = "";
    });
    state.tagModalDraft[idx].shortcut = combo;
    stopRecordingShortcut();
    render();
  };
  activeShortcutHandler = handler;
  document.addEventListener("keydown", handler, true);
}

// ---- Tag row color picker (SV field + hue slider + RGB inputs) ----

let colorPickerOutsideHandler = null;

function attachColorPickerOutsideHandler() {
  detachColorPickerOutsideHandler();
  colorPickerOutsideHandler = (e) => {
    if (e.target.closest(".bm-color-popover") || e.target.closest(".bm-tagrow-swatch")) return;
    closeColorPicker();
  };
  // Bubble phase, not capture: a click on e.g. "Save changes" should still reach
  // that button's own handler before this closes the popover out from under it.
  document.addEventListener("click", colorPickerOutsideHandler);
}

function detachColorPickerOutsideHandler() {
  if (colorPickerOutsideHandler) {
    document.removeEventListener("click", colorPickerOutsideHandler);
    colorPickerOutsideHandler = null;
  }
}

function openColorPicker(idx) {
  const hex = state.tagModalDraft[idx].color || "#006D46";
  const { r, g, b } = hexToRgb(hex);
  state.colorPicker = { idx, ...rgbToHsv(r, g, b) };
  attachColorPickerOutsideHandler();
  render();
}

function closeColorPicker() {
  if (!state.colorPicker) return;
  state.colorPicker = null;
  detachColorPickerOutsideHandler();
  render();
}

function toggleColorPicker(idx) {
  if (state.colorPicker && state.colorPicker.idx === idx) closeColorPicker();
  else openColorPicker(idx);
}

// Generic press-drag-release helper: listens on `document` (not the element
// itself) for the duration of the drag, same pattern as the shortcut recorder
// above, so it survives the full re-render every move triggers.
function beginPointerDrag(onMove) {
  const move = (ev) => onMove(ev);
  const up = () => {
    document.removeEventListener("mousemove", move);
    document.removeEventListener("mouseup", up);
  };
  document.addEventListener("mousemove", move);
  document.addEventListener("mouseup", up);
}

// Ctrl+Z (Cmd+Z on macOS, though this app targets Windows) mirrors the toolbar
// Undo button. Skipped while focus is in a text field so the browser's own
// native undo-within-a-field still works for in-progress typing — same guard
// the predefined-tag shortcut dispatch below uses.
document.addEventListener("keydown", (e) => {
  if (isEditableTarget(document.activeElement)) return;
  const combo = comboFromEvent(e);
  if (combo !== "Ctrl+Z" && combo !== "Cmd+Z") return;
  e.preventDefault();
  performUndo();
});

// Ctrl+A (Cmd+A on macOS, though this app targets Windows) selects every file
// in the current view — same result as checking the rule row's "Select all"
// box. Skipped in a text field so native select-all-text still works there
// (same guard Ctrl+Z uses), and while a modal's open, matching the arrow-key
// nav guard — selecting files behind an open tag manager/about/color picker
// would be a confusing side effect the user can't even see happen.
document.addEventListener("keydown", (e) => {
  if (isEditableTarget(document.activeElement)) return;
  const combo = comboFromEvent(e);
  if (combo !== "Ctrl+A" && combo !== "Cmd+A") return;
  if (!state.folder || state.reviewMode || state.tagModalOpen || state.aboutOpen || state.colorPicker || state.commenterModalOpen || state.settingsModalOpen || state.apiSetupModalOpen || state.apiMappingModalOpen || state.apiImportModalOpen || state.apiHubOpen || state.plansModalOpen || state.mainView !== "files") return;
  e.preventDefault();
  const filtered = getFiltered();
  if (filtered.length === 0) return;
  selectAllFiltered(filtered);
  state.navCursor = state.selectAnchor;
  render();
});

// Electron's default behavior for an unhandled drop is to navigate the whole
// window to the dropped file — never wanted here. #grid-wrap's own
// dragover/drop (see renderGridInto) already prevents this and imports;
// this is the fallback for anywhere else in the window (rail, preview,
// titlebar), where a drop should just do nothing rather than break the app.
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", (e) => e.preventDefault());

// Escape closes whichever modal is open (color picker first, since it's "inside"
// the tag manager), mirroring the ✕/Cancel/Close affordances each already has.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (state.colorPicker) closeColorPicker();
  else if (state.tagModalOpen) closeTagManager(false);
  else if (state.aboutOpen) closeAbout();
  else if (state.commenterModalOpen) closeCommenterNameModal();
  else if (state.settingsModalOpen) closeSettingsModal();
  else if (state.plansModalOpen) closePlansModal();
  else if (state.apiMappingModalOpen) closeApiMappingModal();
  else if (state.apiHubOpen) closeApiHub();
  else if (state.reviewMode) exitReviewMode();
});

// Global shortcut dispatch: toggles the matching predefined tag on every
// selected file. If every selected file already has it, the shortcut removes
// it from all of them; otherwise it adds it to whichever ones are missing it.
document.addEventListener("keydown", (e) => {
  if (state.tagModalOpen || isEditableTarget(document.activeElement)) return;
  if (state.mainView !== "files" && !state.reviewMode) return; // the selection isn't on screen in the Tracker/Summary views
  const files = getSelectedFiles();
  if (files.length === 0 || state.predefinedTags.length === 0) return;
  const combo = comboFromEvent(e);
  if (!combo) return;
  const match = state.predefinedTags.find((t) => t.shortcut && t.shortcut === combo);
  if (!match) return;
  e.preventDefault();
  if (files.every((f) => f.tags.includes(match.name))) removeTag(match.name);
  else addTag(match.name);
});

// Groups the on-screen cards into visual rows by comparing offsetTop, since the
// grid's column count is responsive (CSS auto-fill) and isn't known in JS. Bails
// out (returns the same index unmoved) if the live DOM doesn't match `filtered`
// one-for-one, which can only happen mid-render.
function moveGridRow(filtered, idx, dir) {
  const cards = document.querySelectorAll("#grid-wrap .bm-grid .bm-card");
  if (cards.length !== filtered.length) return idx;
  const rows = [];
  let lastTop = null;
  cards.forEach((card, i) => {
    const top = card.offsetTop;
    if (lastTop === null || Math.abs(top - lastTop) > 1) {
      rows.push([]);
      lastTop = top;
    }
    rows[rows.length - 1].push(i);
  });
  const rowIdx = rows.findIndex((r) => r.includes(idx));
  if (rowIdx === -1) return idx;
  const col = rows[rowIdx].indexOf(idx);
  const targetRow = rows[rowIdx + dir];
  if (!targetRow) return idx;
  return targetRow[Math.min(col, targetRow.length - 1)];
}

function scrollCardIntoView(path) {
  const card = document.querySelector(`#grid-wrap .bm-grid .bm-card[data-path="${CSS.escape(path)}"]`);
  if (card) card.scrollIntoView({ block: "nearest" });
}

// Arrow-key grid navigation. Left/Right step to the previous/next file in the
// current sort order; Up/Down step to the same column in the previous/next row
// (see moveGridRow). A plain arrow press collapses to a single selection and
// resets the anchor, mirroring a plain click; Shift+arrow instead extends the
// selection from the fixed anchor while the cursor keeps moving, mirroring
// shift-click. With nothing selected, any arrow key selects the first file.
document.addEventListener("keydown", (e) => {
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
  if (isEditableTarget(document.activeElement)) return;
  if (state.reviewMode) return; // the grid isn't even on screen — see the review-mode arrow handler below instead
  if (state.tagModalOpen || state.aboutOpen || state.colorPicker || state.commenterModalOpen || state.settingsModalOpen || state.recordingShortcutIdx !== null || state.apiSetupModalOpen || state.apiMappingModalOpen || state.apiImportModalOpen || state.apiHubOpen || state.plansModalOpen || state.mainView !== "files") return;
  const filtered = getFiltered();
  if (filtered.length === 0) return;

  const cursorPath = state.navCursor || state.selectAnchor;
  const idx = cursorPath ? filtered.findIndex((f) => f.path === cursorPath) : -1;
  if (idx === -1) {
    e.preventDefault();
    const target = filtered[0];
    state.selected = new Set([target.path]);
    state.selectAnchor = target.path;
    state.navCursor = target.path;
    render();
    scrollCardIntoView(target.path);
    return;
  }

  let newIdx = idx;
  if (e.key === "ArrowLeft") newIdx = Math.max(0, idx - 1);
  else if (e.key === "ArrowRight") newIdx = Math.min(filtered.length - 1, idx + 1);
  else newIdx = moveGridRow(filtered, idx, e.key === "ArrowUp" ? -1 : 1);
  if (newIdx === idx) return; // already at an edge — let the key event through

  e.preventDefault();
  const target = filtered[newIdx];
  if (e.shiftKey) {
    if (!state.selectAnchor) state.selectAnchor = cursorPath;
    const anchorIdx = filtered.findIndex((f) => f.path === state.selectAnchor);
    const [from, to] = anchorIdx < newIdx ? [anchorIdx, newIdx] : [newIdx, anchorIdx];
    state.selected = new Set(filtered.slice(from, to + 1).map((f) => f.path));
  } else {
    state.selected = new Set([target.path]);
    state.selectAnchor = target.path;
  }
  state.navCursor = target.path;
  render();
  scrollCardIntoView(target.path);
});

// ---- Review mode ----
// A focused, one-file-at-a-time view: the rail and file grid give way to a
// big preview (see renderReviewMain) while the right-hand pane keeps its
// normal tags/comments/location/delete controls, still driven by
// state.selected exactly as it is outside review mode — entering/moving
// through review just keeps state.selected pinned to state.reviewCursor
// (see setReviewCursorState) so renderPreviewSingle needs no other changes.

// Same idea as isEditableTarget, plus <select> — arrow keys are also how a
// focused dropdown's own value changes, so review-mode navigation needs to
// stay out of the way of both a text field *and* an open tag/location select.
function isEditableOrDropdownTarget(elm) {
  return isEditableTarget(elm) || (!!elm && elm.tagName === "SELECT");
}

function enterReviewMode() {
  if (!state.folder) return;
  const filtered = getFiltered();
  if (filtered.length === 0) return;
  state.preReviewSelected = new Set(state.selected);
  state.preReviewAnchor = state.selectAnchor;
  state.reviewMode = true;
  // Start from whatever's currently selected (navCursor tracks the most
  // recent click/arrow-nav target, selectAnchor a plain/ctrl-click without
  // subsequent arrow nav) if it's still in the filtered list, else the top.
  const startPath = state.navCursor || state.selectAnchor;
  const startIdx = startPath ? filtered.findIndex((f) => f.path === startPath) : -1;
  const idx = startIdx === -1 ? 0 : startIdx;
  state.reviewLastIndex = idx;
  setReviewCursorState(filtered[idx].path);
  render();
}

// Pure state mutation, no render() — shared by exitReviewMode (a user action,
// which does need to render) and maybeAdvanceReview (called from inside
// render() itself, where a nested render() would recurse). Selects whichever
// file was actually on screen when review mode ended (state.reviewCursor) —
// not preReviewSelected/preReviewAnchor's original pre-review selection —
// since Prev/Next during review can leave the reviewer several files away
// from where they started; that snapshot only serves as a fallback for when
// there's no reviewCursor to return to (e.g. the filtered list went empty).
function exitReviewModeState() {
  const exitedPath = state.reviewCursor;
  state.reviewMode = false;
  if (exitedPath) {
    state.selected = new Set([exitedPath]);
    state.selectAnchor = exitedPath;
  } else {
    state.selected = state.preReviewSelected || new Set();
    state.selectAnchor = state.preReviewAnchor || null;
  }
  state.navCursor = state.selectAnchor;
  state.reviewCursor = null;
  state.preReviewSelected = null;
  state.preReviewAnchor = null;
}

function exitReviewMode() {
  flushPendingRecordSaves();
  flushPendingComments();
  const exitedPath = state.reviewCursor;
  exitReviewModeState();
  render();
  // Highlighting it (done above) is not enough if it was scrolled out of view
  // while the grid was hidden behind review mode's full-screen plate.
  if (exitedPath) scrollCardIntoView(exitedPath);
}

// Points review at `path`, keeping state.selected (and hence the right-hand
// preview pane) in lockstep — see the file-level comment above.
function setReviewCursorState(path) {
  state.reviewCursor = path;
  state.selected = new Set([path]);
  state.selectAnchor = path;
  state.navCursor = path;
}

// Previous/next buttons and arrow keys — pure navigation within the current
// filtered order, never touching the file's tags/folder/etc.
function reviewStep(dir) {
  if (!state.reviewMode) return;
  flushPendingRecordSaves();
  flushPendingComments();
  const filtered = getFiltered();
  const idx = filtered.findIndex((f) => f.path === state.reviewCursor);
  if (idx === -1) return; // maybeAdvanceReview (below) handles a vanished current file
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= filtered.length) return; // already at an edge
  setReviewCursorState(filtered[newIdx].path);
  state.reviewLastIndex = newIdx;
  render();
}

// Called at the top of render(): when the file under review stops matching
// the active search/tag/folder filter — tagged into a different bucket,
// moved to another folder, deleted, or (in the "no tag" filter) given its
// first tag — review is done with it, so it steps on to whatever now sits at
// about the same spot in the list, same as if Next had been clicked.
// Centralized here (rather than threaded through addTag/removeTag/
// deleteSelected/refreshFiles) since render() already runs
// after every one of those.
function maybeAdvanceReview() {
  if (!state.reviewMode) return;
  const filtered = getFiltered();
  const idx = filtered.findIndex((f) => f.path === state.reviewCursor);
  if (idx !== -1) {
    state.reviewLastIndex = idx;
    return;
  }
  if (filtered.length === 0) {
    exitReviewModeState();
    return;
  }
  const nextIdx = Math.min(state.reviewLastIndex, filtered.length - 1);
  setReviewCursorState(filtered[nextIdx].path);
  state.reviewLastIndex = nextIdx;
}

// Up/Left = previous, Down/Right = next — a distinct convention from the
// grid's own Left/Right-along-Up/Down-by-row scheme (see the arrow-key
// handler above), specific to review mode's linear, one-at-a-time flow.
document.addEventListener("keydown", (e) => {
  if (!state.reviewMode) return;
  if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
  if (isEditableOrDropdownTarget(document.activeElement)) return;
  e.preventDefault();
  reviewStep(e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 1);
});

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstChild;
}

// Tracks which file's #review-plate is currently live in the DOM (and at what
// rotation), so render() can tell whether the plate it's about to rebuild is
// actually still showing the same thing. Reset to null whenever the plate is
// torn down (leaving review mode, or a full rebuild for any other reason) so
// a later match can't be mistaken for a stale one.
let liveReviewPlate = null;

// render() normally tears down and rebuilds the entire #app subtree, which
// for review mode means destroying and recreating #review-plate's <embed>/
// <img> — for a PDF that kills Chromium's PDF viewer plugin instance and
// with it whatever zoom/scroll the reviewer had set, resetting to "fit page"
// at the top on every unrelated action (adding a comment, toggling a tag,
// rotating the view). When the file under review — and its rotation, unless
// this call is the rotate itself — hasn't changed since the plate now on
// screen was built, refresh everything else that might have changed (the
// topbar's counter/prev-next state, the right-hand tags/comments pane) in
// place instead, and leave the plate untouched. Returns true if it handled
// the render this way, false if the caller still needs to do a full rebuild
// (entering review mode, stepping to another file, or exiting it).
function updateReviewInPlace() {
  if (state.tagModalOpen || state.aboutOpen || state.settingsModalOpen || state.commenterModalOpen || state.plansModalOpen) return false;
  if (!liveReviewPlate) return false;
  const plateEl = document.getElementById("review-plate");
  if (!plateEl) return false;
  const filtered = getFiltered();
  const idx = filtered.findIndex((f) => f.path === state.reviewCursor);
  const file = filtered[idx];
  if (!file || file.path !== liveReviewPlate.path) return false;

  const topbar = document.querySelector(".bm-review-topbar");
  if (topbar) {
    const scope = topbar.querySelector(".bm-review-scope");
    if (scope) scope.textContent = `Currently reviewing: ${reviewFilterSummary()}`;
    const counter = topbar.querySelector(".bm-review-counter");
    if (counter) counter.textContent = `${idx + 1} of ${filtered.length}`;
    const prevBtn = topbar.querySelector("#review-prev-btn");
    if (prevBtn) prevBtn.disabled = idx === 0;
    const nextBtn = topbar.querySelector("#review-next-btn");
    if (nextBtn) nextBtn.disabled = idx === filtered.length - 1;
  }
  // Rotation is just a CSS transform on the frame around the plate's actual
  // media element (see mountRotatedPlate), so reapplying it in place doesn't
  // need to touch — and doesn't reset — that media element either.
  if (file.rotation !== liveReviewPlate.rotation) {
    mountRotatedPlate(plateEl, file.rotation);
    liveReviewPlate.rotation = file.rotation;
  }

  const body = document.querySelector(".bm-body");
  const oldPreview = body ? body.querySelector(":scope > .bm-preview") : null;
  // The application form/tags/comments pane scrolls independently of the
  // rest of the window (see .bm-preview-scroll in renderPreviewSingle) --
  // with a long form, tabbing or editing a field re-renders this pane on
  // every keystroke's worth of side effects, so without carrying this over
  // the reviewer would get snapped back to the top of the form constantly.
  const oldPreviewScroll = oldPreview ? oldPreview.querySelector(".bm-preview-scroll") : null;
  const previewScrollTop = oldPreviewScroll ? oldPreviewScroll.scrollTop : 0;
  const newPreview = renderPreview();
  if (body) {
    if (oldPreview) body.replaceChild(newPreview, oldPreview);
    else body.appendChild(newPreview);
  }
  const newPreviewScroll = newPreview.querySelector(".bm-preview-scroll");
  if (newPreviewScroll) newPreviewScroll.scrollTop = previewScrollTop;
  return true;
}

// Captures which element (if any) inside #app has focus, so a render() that's
// about to tear down and rebuild that element's subtree can hand focus back to
// its replacement afterward — see restoreFocus. Without this, a field's own
// change/input handler re-rendering synchronously (e.g. picking a tag,
// changing the plan select) detaches the focused element mid-edit, and a
// detached element's focus falls back to <body>; the very next Tab then starts
// over from the top of the page instead of continuing to the next field.
function captureFocus() {
  const focused = document.activeElement;
  if (!focused || focused === document.body || !app.contains(focused)) return null;
  return {
    id: focused.id || null,
    dataIdx: focused.dataset && focused.dataset.idx !== undefined ? focused.dataset.idx : null,
    firstClass: focused.classList && focused.classList[0] ? focused.classList[0] : null,
    selectionStart: "selectionStart" in focused ? focused.selectionStart : null,
    selectionEnd: "selectionEnd" in focused ? focused.selectionEnd : null,
  };
}

// Hands focus back to whatever replaced the element captureFocus() saw —
// matched by id where the rebuilt element has a stable one (selects, inputs),
// or by its first class plus data-idx for the repeated per-row elements
// (comment textareas) that don't.
function restoreFocus(info) {
  if (!info) return;
  let target = null;
  if (info.id) target = document.getElementById(info.id);
  if (!target && info.firstClass && info.dataIdx != null) {
    target = app.querySelector(`.${info.firstClass}[data-idx="${info.dataIdx}"]`);
  }
  if (!target || target === document.activeElement) return;
  target.focus();
  if (info.selectionStart != null && "setSelectionRange" in target) {
    try {
      target.setSelectionRange(info.selectionStart, info.selectionEnd);
    } catch {
      // Not a text-selectable input at the replacement (e.g. focus landed on a
      // <select> instead) — nothing to restore.
    }
  }
}

function render() {
  // render() tears down and rebuilds the entire #app subtree on every call —
  // including the file grid and the rail's nav list — so their scroll
  // containers would otherwise snap back to the top on every single
  // selection, tag toggle, move, etc. Carry each one's scroll position over
  // to its freshly-rebuilt replacement. (Safe across a folder switch too:
  // refreshFiles() always renders once while the new folder's file list is
  // still empty, which clamps scrollTop back near 0 before the real content
  // — and its own render() — lands.)
  const prevGridWrap = document.getElementById("grid-wrap");
  const gridScrollTop = prevGridWrap ? prevGridWrap.scrollTop : 0;
  const prevRailScroll = document.querySelector(".bm-rail-scroll");
  const railScrollTop = prevRailScroll ? prevRailScroll.scrollTop : 0;
  // Same reasoning, for the Tracker table and the Summary view -- every
  // cell edit re-renders, which would otherwise jump back to the first row.
  const prevTrackerWrap = document.getElementById("tracker-wrap");
  const trackerScrollTop = prevTrackerWrap ? prevTrackerWrap.scrollTop : 0;
  const prevSummaryWrap = document.getElementById("summary-wrap");
  const summaryScrollTop = prevSummaryWrap ? prevSummaryWrap.scrollTop : 0;
  // Same reasoning, for the preview pane's own scroll region (the
  // application form/tags/comments -- see .bm-preview-scroll in
  // renderPreviewSingle). A long application form otherwise loses its scroll
  // position on every keystroke-adjacent re-render (see pushUndo).
  const prevPreviewScroll = document.querySelector(".bm-preview-scroll");
  const previewScrollTop = prevPreviewScroll ? prevPreviewScroll.scrollTop : 0;
  const focusInfo = captureFocus();

  if (!state.loadingInitial) maybeAdvanceReview(); // may flip state.reviewMode/reviewCursor off before anything below reads them

  // See updateReviewInPlace() above — try it first so review mode's plate
  // survives an unrelated re-render. Only a genuine full rebuild (entering/
  // exiting review, stepping to another file, a modal opening) falls through.
  if (state.reviewMode && updateReviewInPlace()) {
    restoreFocus(focusInfo);
    return;
  }
  liveReviewPlate = null;

  app.innerHTML = "";
  app.appendChild(renderHeader());
  // While the startup last-folder lookup and its first file scan are in flight,
  // show a single loading screen instead of the rail/main/preview. Rendering the
  // rail mid-scan (folder set, but files/tags still empty) briefly shows "0
  // folders"/"no tags", then a moment later the real ones — that content-height
  // jump toggles the rail's vertical scrollbar on and off, which is what reads
  // as a horizontal-scrollbar "blink" during startup. Skipping straight to the
  // fully-loaded UI in one paint avoids that jump entirely.
  if (state.loadingInitial) {
    app.appendChild(renderLoadingScreen());
    return;
  }
  const banners = renderDailyImportBanners();
  if (banners) app.appendChild(banners);
  // The Tracker and Summary views need the room the preview pane would
  // take — a selected file's details don't apply to them anyway.
  const wideView = !state.reviewMode && state.folder && state.mainView !== "files";
  const body = el(`<div class="bm-body${state.reviewMode ? " bm-body-review" : ""}${wideView ? " bm-body-wide" : ""}"></div>`);
  if (state.reviewMode) {
    body.style.setProperty("--review-preview-width", `${state.reviewPreviewWidth}px`);
    body.appendChild(renderReviewMain());
    const filtered = getFiltered();
    const file = filtered.find((f) => f.path === state.reviewCursor);
    if (file) liveReviewPlate = { path: file.path, rotation: file.rotation };
  } else {
    body.appendChild(renderRail());
    body.appendChild(renderMain());
  }
  if (!wideView) body.appendChild(renderPreview());
  app.appendChild(body);
  const newTrackerWrap = document.getElementById("tracker-wrap");
  if (newTrackerWrap) newTrackerWrap.scrollTop = trackerScrollTop;
  const newSummaryWrap = document.getElementById("summary-wrap");
  if (newSummaryWrap) newSummaryWrap.scrollTop = summaryScrollTop;
  const newGridWrap = document.getElementById("grid-wrap");
  if (newGridWrap) newGridWrap.scrollTop = gridScrollTop;
  const newRailScroll = document.querySelector(".bm-rail-scroll");
  if (newRailScroll) newRailScroll.scrollTop = railScrollTop;
  const newPreviewScroll = document.querySelector(".bm-preview-scroll");
  if (newPreviewScroll) newPreviewScroll.scrollTop = previewScrollTop;
  if (state.tagModalOpen) {
    const overlay = renderTagManager();
    app.appendChild(overlay);
    // Needs real layout (getBoundingClientRect), so this only makes sense once
    // the overlay is actually attached — hence the separate pass after append.
    if (state.colorPicker) positionColorPopover(overlay);
  }
  if (state.aboutOpen) app.appendChild(renderAbout());
  if (state.settingsModalOpen) app.appendChild(renderSettingsModal());
  if (state.commenterModalOpen) app.appendChild(renderCommenterNameModal());
  if (state.apiSetupModalOpen) app.appendChild(renderApiSetupModal());
  if (state.apiMappingModalOpen) app.appendChild(renderApiMappingModal());
  if (state.apiHubOpen) app.appendChild(renderApiHubModal());
  if (state.apiImportModalOpen) app.appendChild(renderApiImportModal());
  if (state.plansModalOpen) app.appendChild(renderPlansModal());
  restoreFocus(focusInfo);
}

// Full-window loading state shown only during the startup sequence in init()
// (see the loadingInitial comment on render() above). Reuses the same spinning
// arrows icon/animation as the rail's refresh button.
function renderLoadingScreen() {
  return el(`
    <div class="bm-loading-screen">
      <div class="bm-loading-spinner">${ICONS.refresh}</div>
      <div class="bm-loading-text">Loading…</div>
    </div>
  `);
}

// ---- Header ----
// The same header as AB Apps and the other newer apps: the logo lockup, the
// app's name, and on the right whose name new comments are signed with (see
// commentSignerName) -- AB Apps' sign-in when there is one.
function renderHeader() {
  const name = commentSignerName();
  const who = !name
    ? ""
    : state.abAppsName
      ? `Signed in as <strong>${escapeHtml(name)}</strong>`
      : `Comments signed as <strong>${escapeHtml(name)}</strong>`;
  return el(`
    <header class="bm-header">
      <div class="bm-header-brand">
        <img class="bm-logo" src="assets/logo-primary-lockup.jpg" alt="Anabaptist Brotherhood" />
        <span class="bm-header-app">ApplicationManager</span>
      </div>
      <div class="bm-header-who">${who}</div>
    </header>
  `);
}

// ---- Updates ----
// The main process owns autoUpdater and only reports status back over
// "update-status" — nothing here talks to GitHub directly. Each handler just
// mirrors that status into state and re-renders.
//
// "not-available" is shown only briefly (see NOT_AVAILABLE_DISPLAY_MS below):
// after the startup auto-check confirms there's nothing new, sitting on "Up to
// date" forever would be a permanent, slightly odd fixture in the footer — it
// reverts back to the normal "Check for updates" button on its own instead.
// Every other status (available/downloading/downloaded/error) is left as-is,
// since those need a person to actually do something about them.
const NOT_AVAILABLE_DISPLAY_MS = 4000;
let notAvailableResetTimer = null;

function setUpdateStatus(status) {
  if (notAvailableResetTimer) {
    clearTimeout(notAvailableResetTimer);
    notAvailableResetTimer = null;
  }
  state.updateStatus = status;
  render();
  if (status.state === "not-available") {
    notAvailableResetTimer = setTimeout(() => {
      notAvailableResetTimer = null;
      state.updateStatus = { state: "idle" };
      render();
    }, NOT_AVAILABLE_DISPLAY_MS);
  }
}

async function checkForUpdates() {
  setUpdateStatus({ state: "checking" });
  await window.api.checkForUpdates();
}

async function downloadUpdate() {
  setUpdateStatus({ ...state.updateStatus, state: "downloading", percent: 0 });
  await window.api.downloadUpdate();
}

function restartToInstall() {
  window.api.quitAndInstall();
}

// Mac builds can't silently install (see main.js's IS_MAC comment), so an
// available update there just opens the GitHub release page for the user to
// download and install by hand instead.
function openReleasesPage() {
  window.api.openReleasesPage();
}

// One line of caption text summarizing update state — used in both the sidebar
// footer and the About window (which shows it next to the version number).
function updateStatusLabel() {
  const s = state.updateStatus;
  if (s.state === "checking") return "Checking for updates…";
  if (s.state === "available" || s.state === "available-manual") return "Update available";
  if (s.state === "downloading") return `Downloading… ${s.percent ?? 0}%`;
  if (s.state === "downloaded") return "Update ready to install";
  if (s.state === "not-available") return "Up to date";
  if (s.state === "error") return "Update check failed";
  return "";
}

function renderRailFooter() {
  const s = state.updateStatus;
  let action;
  if (s.state === "checking") {
    action = `<span class="bm-rail-update-row">${ICONS.refresh} Checking for updates…</span>`;
  } else if (s.state === "available") {
    action = `<button class="bm-btn bm-btn-primary bm-btn-maroon bm-btn-sm bm-btn-block" id="update-download">${ICONS.download} Download update ${s.version}</button>`;
  } else if (s.state === "available-manual") {
    action = `<button class="bm-btn bm-btn-primary bm-btn-maroon bm-btn-sm bm-btn-block" id="update-manual">${ICONS.download} Get update ${s.version}</button>`;
  } else if (s.state === "downloading") {
    action = `<span class="bm-rail-update-row">${ICONS.download} Downloading… ${s.percent ?? 0}%</span>`;
  } else if (s.state === "downloaded") {
    action = `<button class="bm-btn bm-btn-secondary bm-btn-sm bm-btn-block" id="update-restart">${ICONS.check} Restart to install</button>`;
  } else if (s.state === "not-available") {
    action = `<span class="bm-rail-update-row bm-rail-update-clickable" id="update-recheck">${ICONS.check} Up to date</span>`;
  } else if (s.state === "error") {
    action = `<span class="bm-rail-update-row bm-rail-update-error bm-rail-update-clickable" id="update-recheck" title="${(s.message || "").replace(/"/g, "&quot;")}">Update check failed</span>`;
  } else {
    action = `<button class="bm-btn bm-btn-secondary bm-btn-sm bm-btn-block" id="update-check">Check for updates</button>`;
  }

  const footer = el(`
    <div class="bm-rail-footer">
      <div class="bm-rail-footer-row">
        <span>Version ${state.appVersion}</span>
        <div class="bm-rail-footer-links">
          <button class="bm-rail-link" id="options-link">Options</button>
          <button class="bm-rail-link" id="about-link">About</button>
        </div>
      </div>
      ${action}
    </div>
  `);

  footer.querySelector("#options-link").addEventListener("click", openSettingsModal);
  footer.querySelector("#about-link").addEventListener("click", openAbout);
  const checkBtn = footer.querySelector("#update-check");
  if (checkBtn) checkBtn.addEventListener("click", checkForUpdates);
  const downloadBtn = footer.querySelector("#update-download");
  if (downloadBtn) downloadBtn.addEventListener("click", downloadUpdate);
  const manualBtn = footer.querySelector("#update-manual");
  if (manualBtn) manualBtn.addEventListener("click", openReleasesPage);
  const restartBtn = footer.querySelector("#update-restart");
  if (restartBtn) restartBtn.addEventListener("click", restartToInstall);
  const recheckBtn = footer.querySelector("#update-recheck");
  if (recheckBtn) recheckBtn.addEventListener("click", checkForUpdates);

  return footer;
}

// Counts for the rail's Plans list: every application file and record-only
// row in total, per plan, and with no plan yet (where a fresh scan sits
// until someone assigns it).
function railPlanCounts() {
  const rows = allRows();
  const named = rows.filter((r) => r.record.plan);
  const extra = [...new Set(named.map((r) => r.record.plan))].filter((p) => !state.plans.includes(p)); // a plan since removed from the list, still on some rows
  return {
    all: rows.length,
    plans: [...state.plans, ...extra].map((name) => ({ name, count: named.filter((r) => r.record.plan === name).length })),
    none: rows.filter((r) => !r.record.plan).length,
  };
}

function renderRail() {
  const tags = getAllTags();
  const untaggedCount = state.files.filter((f) => f.tags.length === 0).length;
  const planCounts = railPlanCounts();
  const rail = el(`
    <aside class="bm-rail">
      <div class="bm-rail-scroll">
        <div class="bm-choose-folder-wrap">
          ${
            state.abAppsFolder?.reason === "ab-apps"
              ? ""
              : `<button class="bm-btn bm-btn-secondary bm-btn-block" id="choose-folder">${ICONS.upload} Choose folder</button>`
          }
          ${
            state.folder
              ? `<div class="bm-rail-path-row">
                   <div class="bm-rail-path">${state.folder}</div>
                   <button class="bm-refresh-btn ${state.refreshing ? "spinning" : ""}" id="refresh-folder-btn" title="Refresh — rescan this folder for changes" ${state.refreshing ? "disabled" : ""}>${ICONS.refresh}</button>
                 </div>`
              : `<div class="bm-rail-hint">Pick a folder to browse its PDFs, JPGs, and PNGs.</div>`
          }
          ${
            state.abAppsFolder?.reason === "not-moved" && state.folder
              ? `<div class="bm-rail-hint">The applications belong in the AB Apps folder now, where every computer opens them by itself.
                   ${state.abAppsFolder.canMove ? "" : "A manager can move them."}</div>
                 ${state.abAppsFolder.canMove ? `<button class="bm-btn bm-btn-primary bm-btn-sm bm-btn-block" id="move-to-ab-apps-btn">Move to the AB Apps folder</button>` : ""}`
              : ""
          }
        </div>
        ${
          state.folder
            ? `
        <div class="bm-rail-label-row">
          <div class="bm-rail-label">Plans</div>
          <button class="bm-rail-link" id="manage-plans-btn" title="Add or remove plans, or import the old tracker spreadsheet">Manage</button>
        </div>
        <div class="bm-plan-nav-list">
          <div class="bm-nav-item ${state.activePlan === null ? "active" : ""}" data-plan-filter="__all__">
            <span class="bm-nav-name"><span class="bm-nav-name-text">All plans</span></span>
            <span class="bm-nav-count">${planCounts.all}</span>
          </div>
          ${planCounts.plans
            .map(
              (p) => `
          <div class="bm-nav-item ${state.activePlan === p.name ? "active" : ""}" data-plan-filter="${escapeAttr(p.name)}">
            <span class="bm-nav-name"><span class="bm-plan-dot"></span><span class="bm-nav-name-text">${escapeHtml(p.name)}</span></span>
            <span class="bm-nav-count">${p.count}</span>
          </div>`
            )
            .join("")}
          <div class="bm-nav-item dim ${state.activePlan === NO_PLAN ? "active" : ""}" data-plan-filter="${NO_PLAN}">
            <span class="bm-nav-name"><span class="bm-nav-name-text">No plan</span></span>
            <span class="bm-nav-count">${planCounts.none}</span>
          </div>
        </div>
        <div class="bm-rail-label">Folders</div>
        <div class="bm-folder-nav-list">
          <div class="bm-nav-item ${state.activeTags.size === 0 && !state.activeFolder && !state.untaggedOnly ? "active" : ""}" id="nav-all">
            <span class="bm-nav-name">${ICONS.folder}<span class="bm-nav-name-text">All files</span></span>
            <span class="bm-nav-count">${state.files.length}</span>
          </div>
          ${railFolders(state.files)
            .map(
              (f) => `
          <div class="bm-nav-item ${state.activeFolder === f.name ? "active" : ""}" data-folder="${escapeAttr(f.name)}">
            <span class="bm-nav-name">${ICONS.folder}<span class="bm-nav-name-text">${escapeHtml(f.name)}</span></span>
            <span class="bm-nav-count">${f.count}</span>
          </div>`
            )
            .join("")}
        </div>
        <div class="bm-rail-label-row">
          <div class="bm-rail-label">Tags</div>
          <button class="bm-rail-link" id="manage-tags-btn" title="Manage predefined tags">Manage</button>
        </div>
        <div class="bm-tag-nav-list" id="tag-nav-list">
          <div class="bm-tag-nav dim ${state.untaggedOnly ? "active" : ""}" id="nav-untagged">
            <span class="bm-tag-nav-name">No tags</span>
            <span class="bm-nav-count">${untaggedCount}</span>
          </div>
          ${
            tags.length === 0
              ? `<div class="bm-rail-empty">No tags yet</div>`
              : tags
                  .map(([tag, count]) => {
                    return `
              <div class="bm-tag-nav bm-tag-nav-pilled ${state.activeTags.has(tag) ? "active" : ""}" data-tag="${tag}">
                <span class="bm-tag-nav-pill-wrap"><span class="bm-tag"${tagStyleAttr(tag)}>${tag}</span></span>
                <span class="bm-nav-count">${count}</span>
              </div>`;
                  })
                  .join("")
          }
        </div>
        <div class="bm-rail-label-row bm-rail-label-row-wrap">
          <div class="bm-rail-label">Online Applications</div>
          ${
            state.apiConfig
              ? `<button class="bm-rail-link" id="api-hub-btn" title="The daily import, importing by hand, the field mapping, and the connection">Settings</button>`
              : `<button class="bm-rail-link" id="api-connect-btn" title="Connect to your Gravity Forms API">Connect</button>`
          }
        </div>`
            : ""
        }
      </div>
    </aside>
  `);

  rail.querySelector("#choose-folder")?.addEventListener("click", chooseFolder);
  rail.querySelector("#move-to-ab-apps-btn")?.addEventListener("click", moveToAbAppsFolder);
  const refreshBtn = rail.querySelector("#refresh-folder-btn");
  if (refreshBtn) refreshBtn.addEventListener("click", refreshFiles);
  const manageBtn = rail.querySelector("#manage-tags-btn");
  if (manageBtn) manageBtn.addEventListener("click", openTagManager);
  const managePlansBtn = rail.querySelector("#manage-plans-btn");
  if (managePlansBtn) managePlansBtn.addEventListener("click", openPlansModal);
  rail.querySelectorAll("[data-plan-filter]").forEach((elm) => {
    elm.addEventListener("click", () => {
      const value = elm.dataset.planFilter;
      state.activePlan = value === "__all__" || state.activePlan === value ? null : value;
      render();
    });
  });
  rail.querySelector("#api-connect-btn")?.addEventListener("click", openApiSetupModal);
  rail.querySelector("#api-hub-btn")?.addEventListener("click", openApiHub);
  const navAll = rail.querySelector("#nav-all");
  if (navAll) navAll.addEventListener("click", () => { state.activeTags = new Set(); state.activeFolder = null; state.untaggedOnly = false; render(); });
  const navUntagged = rail.querySelector("#nav-untagged");
  if (navUntagged) navUntagged.addEventListener("click", () => {
    state.untaggedOnly = !state.untaggedOnly;
    if (state.untaggedOnly) state.activeTags = new Set();
    render();
  });
  rail.querySelectorAll(".bm-nav-item[data-folder]").forEach((elm) => {
    elm.addEventListener("click", () => {
      const p = elm.dataset.folder;
      state.activeFolder = state.activeFolder === p ? null : p;
      render();
    });
  });
  rail.querySelectorAll(".bm-tag-nav[data-tag]").forEach((elm) => {
    elm.addEventListener("click", () => {
      const t = elm.dataset.tag;
      state.untaggedOnly = false;
      if (state.activeTags.has(t)) state.activeTags.delete(t);
      else state.activeTags.add(t);
      render();
    });
  });

  rail.appendChild(renderRailFooter());

  return rail;
}

function renderMain() {
  if (state.folder && state.mainView === "tracker") return renderTrackerMain();
  if (state.folder && state.mainView === "summary") return renderSummaryMain();
  return renderFilesMain();
}

// The Files / Tracker / Summary tab strip across the top of the main area.
function renderMainTabsHtml() {
  if (!state.folder) return "";
  const tabs = [
    { key: "files", label: "Files" },
    { key: "tracker", label: "Tracker" },
    { key: "summary", label: "Summary" },
  ];
  return `
    <div class="bm-main-tabs" role="tablist">
      ${tabs.map((t) => `<button class="bm-main-tab${state.mainView === t.key ? " active" : ""}" data-main-view="${t.key}" role="tab">${t.label}</button>`).join("")}
      ${state.activePlan !== null ? `<span class="bm-main-tabs-scope">${state.activePlan === NO_PLAN ? "No plan" : escapeHtml(state.activePlan)}</span>` : ""}
    </div>`;
}

function setMainView(view) {
  if (view === state.mainView) return;
  flushPendingRecordSaves();
  flushPendingComments();
  state.mainView = view;
  saveMainView(view);
  render();
}

function wireMainTabs(main) {
  main.querySelectorAll("[data-main-view]").forEach((btn) => {
    btn.addEventListener("click", () => setMainView(btn.dataset.mainView));
  });
}

function renderFilesMain() {
  const filtered = state.folder ? getFiltered() : [];
  const main = el(`
    <main class="bm-main">
      ${renderMainTabsHtml()}
      <div class="bm-toolbar">
        <button class="bm-btn bm-btn-primary bm-btn-sm bm-toolbar-review" id="review-mode-btn" ${state.folder && filtered.length > 0 ? "" : "disabled"}
          title="${filtered.length > 0 ? "Step through these files one at a time in a focused, full-size view" : "Nothing to review"}">
          ${ICONS.eye} Review mode
        </button>
        <div class="bm-field bm-toolbar-search">
          <label class="bm-field-label" for="search-input">Search</label>
          <div class="bm-search-input-wrap">
            ${ICONS.search}
            <input class="bm-input" id="search-input" placeholder="Search files by name…" value="${state.search.replace(/"/g, "&quot;")}" ${state.folder ? "" : "disabled"} />
            <button type="button" class="bm-search-clear" id="search-clear" title="Clear search" aria-label="Clear search" ${state.search ? "" : "hidden"}>${ICONS.x}</button>
          </div>
        </div>
        <div class="bm-field bm-toolbar-sort">
          <label class="bm-field-label" for="sort-select">Sort</label>
          <select class="bm-select" id="sort-select" ${state.folder ? "" : "disabled"}>
            <option value="name" ${state.sortBy === "name" && state.sortDir === "asc" ? "selected" : ""}>Name (A–Z)</option>
            <option value="date" ${state.sortBy === "date" && state.sortDir === "desc" ? "selected" : ""}>Newest first</option>
            <option value="tag" ${state.sortBy === "tag" && state.sortDir === "asc" ? "selected" : ""}>Tag (A–Z)</option>
          </select>
        </div>
        <div class="bm-view-toggle bm-toolbar-view" role="group" aria-label="View">
          <button class="bm-view-toggle-btn ${state.viewMode === "grid" ? "active" : ""}" id="view-grid-btn" title="Thumbnail view" ${state.folder ? "" : "disabled"}>${ICONS.grid}</button>
          <button class="bm-view-toggle-btn ${state.viewMode === "list" ? "active" : ""}" id="view-list-btn" title="List view" ${state.folder ? "" : "disabled"}>${ICONS.list}</button>
        </div>
        <button class="bm-btn bm-btn-ghost bm-btn-sm bm-toolbar-undo" id="undo-btn" ${undoStack.length === 0 ? "disabled" : ""}
          title="${undoStack.length > 0 ? `Undo: ${undoStack[undoStack.length - 1].label} (Ctrl+Z)` : "Nothing to undo"}">
          ${ICONS.undo} Undo
        </button>
      </div>
      <div class="bm-active-filters">
        ${
          state.activeFolder
            ? `<div class="bm-active-filter">${ICONS.folder} ${state.activeFolder} <button id="clear-folder">${ICONS.x}</button></div>`
            : ""
        }
        ${
          state.untaggedOnly
            ? `<div class="bm-active-filter">${ICONS.tag} No tags <button id="clear-untagged">${ICONS.x}</button></div>`
            : ""
        }
        ${[...state.activeTags]
          .map(
            (t) =>
              `<div class="bm-active-filter"${tagStyleAttr(t)}>${ICONS.tag} ${t} <button class="bm-clear-tag-btn" data-tag="${t.replace(/"/g, "&quot;")}">${ICONS.x}</button></div>`
          )
          .join("")}
      </div>
      <div class="bm-rule-row">
        <label class="bm-checkbox-label"><input type="checkbox" id="select-all-checkbox" disabled /> Select all ${filtered.length}</label>
        <div class="bm-rule-row-meta" id="rule-row-meta"></div>
      </div>
      <div class="bm-grid-wrap" id="grid-wrap"></div>
    </main>
  `);

  wireMainTabs(main);
  main.querySelector("#review-mode-btn").addEventListener("click", enterReviewMode);
  const searchInput = main.querySelector("#search-input");
  const searchClear = main.querySelector("#search-clear");
  // Typing only refreshes the grid and rule row (not the toolbar), so the
  // clear button's visibility is toggled here rather than by a re-render.
  const applySearch = (value) => {
    state.search = value;
    searchClear.hidden = !value;
    const nowFiltered = getFiltered();
    renderRuleRowInto(main, nowFiltered);
    renderGridInto(main.querySelector("#grid-wrap"), nowFiltered);
  };
  searchInput.addEventListener("input", (e) => applySearch(e.target.value));
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchInput.value) {
      e.preventDefault();
      e.stopPropagation();
      searchInput.value = "";
      applySearch("");
    }
  });
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    applySearch("");
    searchInput.focus();
  });
  main.querySelector("#sort-select").addEventListener("change", (e) => {
    setSortBy(e.target.value); // dropdown always names a different column than whatever's active, so this always takes the "switch" branch (that column's natural default direction) — never the toggle branch
    const nowFiltered = getFiltered();
    renderRuleRowInto(main, nowFiltered);
    renderGridInto(main.querySelector("#grid-wrap"), nowFiltered);
  });
  main.querySelector("#view-grid-btn").addEventListener("click", () => {
    if (state.viewMode === "grid") return;
    state.viewMode = "grid";
    saveViewMode("grid");
    render();
  });
  main.querySelector("#view-list-btn").addEventListener("click", () => {
    if (state.viewMode === "list") return;
    state.viewMode = "list";
    saveViewMode("list");
    render();
  });
  main.querySelector("#undo-btn").addEventListener("click", performUndo);
  const clearFolderBtn = main.querySelector("#clear-folder");
  if (clearFolderBtn) clearFolderBtn.addEventListener("click", () => { state.activeFolder = null; render(); });
  const clearUntaggedBtn = main.querySelector("#clear-untagged");
  if (clearUntaggedBtn) clearUntaggedBtn.addEventListener("click", () => { state.untaggedOnly = false; render(); });
  main.querySelectorAll(".bm-clear-tag-btn").forEach((btn) => {
    btn.addEventListener("click", () => { state.activeTags.delete(btn.dataset.tag); render(); });
  });

  renderRuleRowInto(main, filtered);
  renderGridInto(main.querySelector("#grid-wrap"), filtered);
  return main;
}

// ---- Tracker view ----
// The old Member Tracker spreadsheet, live: one row per application (file-
// backed or record-only, see rowForFile/rowForRecord) in the plan the rail
// has selected, every cell editable in place through the same
// setRecordFields/wireRecordTextInput path the preview pane uses.

const TRACKER_COLUMNS = [
  { key: "plan", label: "Plan" },
  { key: "name", label: "Name" },
  { key: "memberId", label: "Member ID" },
  { key: "entryDate", label: "Entry date", defaultDir: "desc" },
  { key: "startDate", label: "Start date", defaultDir: "desc" },
  { key: "cardSent", label: "Card sent" },
  { key: "status", label: "Status" },
  { key: "file", label: "File" },
];

// Rows in the rail's plan scope. Under "All plans", an application file
// that hasn't been given a plan yet is left out — it isn't tracked until
// someone assigns it one (the "No plan" filter is where those are found);
// a record-only row was added on purpose, so it always counts.
function trackerRowsInScope() {
  return allRows().filter((row) => (state.activePlan === null ? !!row.record.plan || !row.file : recordMatchesPlan(row.record)));
}

function trackerFilteredRows() {
  const q = state.trackerSearch.trim().toLowerCase();
  const rows = trackerRowsInScope().filter((row) => {
    if (state.trackerStatus !== "all" && recordStatus(row.record) !== state.trackerStatus) return false;
    if (state.trackerDuplicatesOnly && duplicatesOfRow(row).length === 0) return false;
    if (!q) return true;
    const r = row.record;
    return [r.name, r.memberId, row.file && row.file.name, ...rowComments(row)].some((s) => s && String(s).toLowerCase().includes(q));
  });
  const sorted = sortTrackerRows(rows);
  // Showing only possible duplicates: keep each set of matching names
  // together (in the chosen order within a set), so they can be compared.
  if (!state.trackerDuplicatesOnly) return sorted;
  const order = new Map(sorted.map((row, i) => [row.key, i]));
  const key = (row) => nameMatchKey(row.record.name);
  return sorted.sort((a, b) => key(a).localeCompare(key(b)) || order.get(a.key) - order.get(b.key));
}

const TRACKER_STATUS_ORDER = { awaiting: 0, pending: 1, complete: 2 };

function sortTrackerRows(rows) {
  const { key, dir } = state.trackerSort;
  const dm = dir === "desc" ? -1 : 1;
  const text = (s) => String(s || "").toLowerCase();
  const value = (row) => {
    const r = row.record;
    if (key === "entryDate" || key === "startDate") return r[key] || "9999-99-99"; // blank (not entered yet) sorts as newest
    if (key === "cardSent") return r.cardSent ? `1${r.cardSentDate}` : "0"; // sent rows ordered by their sent date
    if (key === "status") return TRACKER_STATUS_ORDER[recordStatus(r)];
    if (key === "file") return text(row.file ? row.file.name : "");
    if (key === "name") return text(r.name || (row.file ? row.file.name : ""));
    return text(r[key]);
  };
  return [...rows].sort((a, b) => {
    const va = value(a);
    const vb = value(b);
    const cmp = va < vb ? -1 : va > vb ? 1 : 0;
    return dm * cmp || text(a.record.name).localeCompare(text(b.record.name));
  });
}

function setTrackerSort(key) {
  const col = TRACKER_COLUMNS.find((c) => c.key === key);
  if (state.trackerSort.key === key) state.trackerSort = { key, dir: state.trackerSort.dir === "asc" ? "desc" : "asc" };
  else state.trackerSort = { key, dir: (col && col.defaultDir) || "asc" };
  render();
}

// `selected` null means nothing is selected (a multi-selection with mixed
// plans, which supplies its own placeholder option).
function planOptionsHtml(selected) {
  const plans = [...state.plans];
  if (selected && !plans.includes(selected)) plans.push(selected);
  return `<option value="" ${selected === NO_PLAN ? "selected" : ""}>No plan</option>${plans
    .map((p) => `<option value="${escapeAttr(p)}" ${selected === p ? "selected" : ""}>${escapeHtml(p)}</option>`)
    .join("")}`;
}

function trackerCellId(row, field) {
  return `trk:${row.key}:${field}`;
}

function renderTrackerRowHtml(row, showPlanCol) {
  const r = row.record;
  const status = recordStatus(r);
  const id = (field) => escapeAttr(trackerCellId(row, field));
  return `
    <tr data-row-key="${escapeAttr(row.key)}">
      ${showPlanCol ? `<td><select class="bm-cell-select" id="${id("plan")}" data-cell="plan">${planOptionsHtml(r.plan)}</select></td>` : ""}
      <td><div class="bm-cell-name-wrap"><input class="bm-cell-input" id="${id("name")}" data-cell="name" data-kind="text" value="${escapeAttr(r.name)}" placeholder="${escapeAttr(row.file ? row.file.name : "Name")}" />${duplicateFlagHtml(row)}</div></td>
      <td><input class="bm-cell-input" id="${id("memberId")}" data-cell="memberId" data-kind="text" value="${escapeAttr(r.memberId)}" /></td>
      <td>
        <div class="bm-cell-date-wrap">
          <input class="bm-cell-input bm-cell-date${r.entryDate ? "" : " is-empty"}" type="date" id="${id("entryDate")}" data-cell="entryDate" data-kind="date" value="${escapeAttr(r.entryDate)}" />
          ${r.entryDate ? "" : `<button class="bm-cell-today" data-action="entry-today" title="Set the entry date to today">Today</button>`}
        </div>
      </td>
      <td><input class="bm-cell-input bm-cell-date${r.startDate ? "" : " is-empty"}" type="date" id="${id("startDate")}" data-cell="startDate" data-kind="date" value="${escapeAttr(r.startDate)}" /></td>
      <td>
        <div class="bm-cell-date-wrap">
          <input type="checkbox" class="bm-cell-check" id="${id("cardSent")}" data-cell="cardSent" ${r.cardSent ? "checked" : ""} title="Member card sent" />
          ${
            r.cardSent
              ? `<input class="bm-cell-input bm-cell-date${r.cardSentDate ? "" : " is-empty"}" type="date" id="${id("cardSentDate")}" data-cell="cardSentDate" data-kind="date" aria-label="Date the card was sent" value="${escapeAttr(r.cardSentDate)}" />`
              : ""
          }
        </div>
      </td>
      <td><span class="bm-status bm-status--${status}">${statusLabel(status)}</span></td>
      <td class="bm-cell-file">
        ${
          row.file
            ? `<button class="bm-cell-file-link" data-action="review" title="Review ${escapeAttr(row.file.path)}">${escapeHtml(row.file.name)}</button>
               <button class="bm-cell-icon" data-action="open" title="Open in default app">${ICONS.open}</button>`
            : `<span class="bm-cell-nofile">No file</span>
               <button class="bm-cell-icon bm-cell-icon-danger" data-action="delete-row" title="Delete this row">${ICONS.trash}</button>`
        }
      </td>
    </tr>`;
}

function renderTrackerMain() {
  const scoped = trackerRowsInScope();
  const rows = trackerFilteredRows();
  const showPlanCol = state.activePlan === null;
  const cols = TRACKER_COLUMNS.filter((c) => showPlanCol || c.key !== "plan");
  const counts = { all: scoped.length };
  STATUSES.forEach((s) => (counts[s.key] = scoped.filter((r) => recordStatus(r.record) === s.key).length));
  const unassigned = state.activePlan === null ? state.files.filter((f) => !f.appForm.plan).length : 0;
  const duplicateCount = scoped.filter((row) => duplicatesOfRow(row).length > 0).length;
  const sort = state.trackerSort;

  const main = el(`
    <main class="bm-main">
      ${renderMainTabsHtml()}
      <div class="bm-toolbar">
        <div class="bm-field bm-toolbar-search">
          <label class="bm-field-label" for="tracker-search">Search</label>
          <div class="bm-search-input-wrap">
            ${ICONS.search}
            <input class="bm-input" id="tracker-search" placeholder="Name, member ID, comments, or file…" value="${escapeAttr(state.trackerSearch)}" />
            <button type="button" class="bm-search-clear" id="tracker-search-clear" title="Clear search" aria-label="Clear search" ${state.trackerSearch ? "" : "hidden"}>${ICONS.x}</button>
          </div>
        </div>
        <div class="bm-field">
          <span class="bm-field-label">Status</span>
          <div class="bm-segmented" role="group" aria-label="Status">
            ${[{ key: "all", label: "All" }, ...STATUSES]
              .map(
                (s) =>
                  `<button class="bm-segmented-btn ${state.trackerStatus === s.key ? "active" : ""}" data-status-filter="${s.key}">${s.label}<span class="bm-segmented-count">${counts[s.key]}</span></button>`
              )
              .join("")}
          </div>
        </div>
        ${
          duplicateCount || state.trackerDuplicatesOnly
            ? `<button class="bm-btn bm-btn-sm bm-toolbar-btn ${state.trackerDuplicatesOnly ? "bm-btn-primary" : "bm-btn-secondary"}" id="tracker-duplicates" aria-pressed="${state.trackerDuplicatesOnly}"
                title="${state.trackerDuplicatesOnly ? "Show every row again" : "Show only rows whose first and last name match another application's"}">${ICONS.alert} Possible duplicates<span class="bm-segmented-count">${duplicateCount}</span></button>`
            : ""
        }
        <button class="bm-btn bm-btn-secondary bm-btn-sm bm-toolbar-btn" id="tracker-add-row" title="Add a row with no application file behind it">${ICONS.plus} Add row</button>
        <button class="bm-btn bm-btn-primary bm-btn-sm bm-toolbar-btn" id="tracker-export" ${summaryPlansInScope().length ? "" : "disabled"} title="Save this plan's tracker and summary as an Excel workbook">${ICONS.download} Export to Excel</button>
        <button class="bm-btn bm-btn-ghost bm-btn-sm bm-toolbar-btn" id="undo-btn" ${undoStack.length === 0 ? "disabled" : ""}
          title="${undoStack.length > 0 ? escapeAttr(`Undo: ${undoStack[undoStack.length - 1].label} (Ctrl+Z)`) : "Nothing to undo"}">
          ${ICONS.undo} Undo
        </button>
      </div>
      ${
        unassigned
          ? `<div class="bm-tracker-hint">${unassigned} application file${unassigned === 1 ? " has" : "s have"} no plan yet, so ${unassigned === 1 ? "it isn't" : "they aren't"} tracked. <button class="bm-inline-link" id="tracker-show-unassigned">Show ${unassigned === 1 ? "it" : "them"}</button></div>`
          : ""
      }
      <div class="bm-tracker-wrap" id="tracker-wrap">
        ${
          rows.length === 0
            ? `<div class="bm-empty">
                ${ICONS.emptyFolder}
                <div class="bm-empty-title">${scoped.length === 0 ? "Nothing tracked here yet" : "Nothing matches"}</div>
                <div class="bm-empty-sub">${
                  scoped.length === 0
                    ? `Give an application a plan in the Files view, add a row, or <button class="bm-inline-link" id="tracker-import-xlsx">import the old tracker spreadsheet</button>.`
                    : "Try a different search, or a different status."
                }</div>
              </div>`
            : `<table class="bm-tracker">
                <thead><tr>
                  ${cols
                    .map(
                      (c) => `<th class="bm-tracker-th-${c.key}"><button class="bm-tracker-sort ${sort.key === c.key ? "active" : ""}" data-sort-key="${c.key}">${c.label}${
                        sort.key === c.key ? (sort.dir === "desc" ? ICONS.sortDesc : ICONS.sortAsc) : ""
                      }</button></th>`
                    )
                    .join("")}
                </tr></thead>
                <tbody>${rows.map((row) => renderTrackerRowHtml(row, showPlanCol)).join("")}</tbody>
              </table>`
        }
      </div>
      <div class="bm-rule-row bm-tracker-footer"><div class="bm-rule-row-meta">${rows.length} of ${scoped.length} rows</div></div>
    </main>
  `);

  wireMainTabs(main);
  const search = main.querySelector("#tracker-search");
  // Filtering re-renders the whole view; the search box keeps its focus and
  // caret through that via render()'s captureFocus/restoreFocus.
  search.addEventListener("input", () => {
    state.trackerSearch = search.value;
    render();
  });
  // Clearing re-renders too; the click leaves focus on the (now rebuilt)
  // button, so hand it to the fresh search box explicitly.
  const clearTrackerSearch = () => {
    state.trackerSearch = "";
    render();
    document.getElementById("tracker-search")?.focus();
  };
  search.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && search.value) {
      e.preventDefault();
      e.stopPropagation();
      clearTrackerSearch();
    }
  });
  main.querySelector("#tracker-search-clear").addEventListener("click", clearTrackerSearch);
  main.querySelectorAll("[data-status-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.trackerStatus = btn.dataset.statusFilter;
      render();
    });
  });
  main.querySelector("#tracker-duplicates")?.addEventListener("click", () => {
    state.trackerDuplicatesOnly = !state.trackerDuplicatesOnly;
    render();
  });
  main.querySelector("#tracker-add-row").addEventListener("click", addTrackerRow);
  main.querySelector("#tracker-export").addEventListener("click", exportTracker);
  main.querySelector("#undo-btn").addEventListener("click", performUndo);
  main.querySelector("#tracker-show-unassigned")?.addEventListener("click", () => {
    state.activePlan = NO_PLAN;
    render();
  });
  main.querySelector("#tracker-import-xlsx")?.addEventListener("click", importTrackerSpreadsheet);
  main.querySelectorAll("[data-sort-key]").forEach((btn) => btn.addEventListener("click", () => setTrackerSort(btn.dataset.sortKey)));

  const byKey = new Map(rows.map((r) => [r.key, r]));
  main.querySelectorAll("tr[data-row-key]").forEach((tr) => {
    const row = byKey.get(tr.dataset.rowKey);
    if (!row) return;
    tr.querySelectorAll('[data-kind="text"]').forEach((input) => wireRecordTextInput(input, row, input.dataset.cell));
    tr.querySelectorAll('[data-kind="date"], select[data-cell]').forEach((input) => {
      input.addEventListener("change", () => setRecordFields(row, { [input.dataset.cell]: input.value }));
    });
    tr.querySelector('[data-cell="cardSent"]').addEventListener("change", (e) => setCardSent(row, e.target.checked));
    tr.querySelector('[data-action="entry-today"]')?.addEventListener("click", () => setRecordFields(row, { entryDate: todayIso() }));
    tr.querySelector('[data-action="review"]')?.addEventListener("click", () => reviewFileFromTracker(row.file.path));
    tr.querySelector('[data-action="open"]')?.addEventListener("click", () => openFile(row.file.path));
    tr.querySelector('[data-action="delete-row"]')?.addEventListener("click", () => deleteTrackerRecord(row));
  });
  return main;
}

// Jumps from a tracker row to its file in review mode, clearing whatever
// Files-view filters could otherwise hide it (the plan filter stays — the
// row was only listed because it matches).
function reviewFileFromTracker(path) {
  flushPendingRecordSaves();
  state.mainView = "files";
  saveMainView("files");
  state.search = "";
  state.activeTags = new Set();
  state.untaggedOnly = false;
  state.activeFolder = null;
  state.selected = new Set([path]);
  state.selectAnchor = path;
  state.navCursor = path;
  enterReviewMode();
}

// A row with no application file behind it — for an application that came
// in some other way. Lands at the top (blank entry dates sort newest) with
// its name cell focused.
async function addTrackerRow() {
  const rec = makeBlankRecord(state.activePlan || "");
  rec.meta = { source: "manual", createdBy: commentSignerName() || "Unknown", createdAt: new Date().toISOString() };
  let saved;
  try {
    saved = normalizeRecord(await window.api.saveRecord(state.folder, null, rec));
  } catch (e) {
    alert(`Couldn't add a row:\n${e.message || e}`);
    return;
  }
  state.records.push(saved);
  state.trackerSearch = "";
  state.trackerStatus = "all";
  pushUndo("Add tracker row", () => window.api.deleteRecord(state.folder, saved.id));
  setTimeout(() => document.getElementById(trackerCellId(rowForRecord(saved), "name"))?.focus(), 0); // after pushUndo's own deferred render
}

async function deleteTrackerRecord(row) {
  if (!confirm(`Delete the row for "${row.record.name || "(no name)"}"? You can undo this with Ctrl+Z.`)) return;
  const id = row.record.id;
  const data = JSON.parse(JSON.stringify(row.record));
  try {
    await window.api.deleteRecord(state.folder, row.record.id);
  } catch (e) {
    alert(`Couldn't delete that row:\n${e.message || e}`);
    return;
  }
  state.records = state.records.filter((r) => r.id !== row.record.id);
  pushUndo("Delete tracker row", () => trackWrite(window.api.saveRecord(state.folder, id, data)));
}

// The plans a report covers: the rail's selected plan, or every plan under
// "All plans" (plus any plan since removed from the list that some rows
// still carry). "No plan" isn't a plan, so it has no report.
function summaryPlansInScope() {
  if (state.activePlan === NO_PLAN) return [];
  if (state.activePlan !== null) return [state.activePlan];
  const extra = [...new Set(allRows().map((r) => r.record.plan).filter(Boolean))].filter((p) => !state.plans.includes(p));
  return [...state.plans, ...extra];
}

function planRecords(plan) {
  return allRows()
    .filter((r) => r.record.plan === plan)
    .map((r) => r.record);
}

async function exportTracker() {
  flushPendingRecordSaves();
  const plans = summaryPlansInScope().map((name) => ({
    name,
    records: allRows()
      .filter((r) => r.record.plan === name)
      .map(({ record: r, file }) => ({
        plan: r.plan,
        name: r.name || (file ? file.name : ""),
        memberId: r.memberId,
        entryDate: r.entryDate,
        startDate: r.startDate,
        cardSent: r.cardSent,
        cardSentDate: r.cardSentDate,
        comments: rowComments({ record: r, file }),
        file: file ? file.path : "",
      })),
  }));
  if (plans.length === 0) return;
  const scope = state.activePlan === null ? "All plans" : state.activePlan;
  try {
    await window.api.exportTrackerXlsx(plans, state.summaryYear, `Member Tracker - ${scope} - ${todayIso()}.xlsx`);
  } catch (e) {
    alert(`Couldn't export:\n${e.message || e}`);
  }
}

// ---- Summary view ----
// The old spreadsheet's "<Plan> Summary" sheets: per plan in scope, the
// running totals and a line chart each of the monthly and weekly numbers
// from buildPlanSummary. The chart is for the shape; the exact numbers are
// in its hover readout, each period's aria-label, and a collapsible table
// under it.

// The chart's lines, bottom to top. New applications is the other two
// summed, so it's the neutral-ink line underneath and the status lines draw
// over it wherever they coincide (Complete == New whenever nothing's
// pending). Colors are styles.css's --series-* (see .bm-series--*).
const SUMMARY_SERIES = [
  { key: "newApps", label: "New applications", cls: "new" },
  { key: "complete", label: "Complete", cls: "complete" },
  { key: "pending", label: "Pending card", cls: "pending" },
];
// Plot height in px. Only the width is fluid (x is laid out in %), so every
// y position -- and the end-label collision check -- can be done in px.
const SUMMARY_CHART_HEIGHT = 180;
const SUMMARY_END_LABEL_GAP = 14; // px between two end-of-line value labels before the lower-priority one is dropped

// Chart id -> { rows, n, top } for the hover layer (wireSummaryCharts), rebuilt every render.
let summaryCharts = new Map();

// The y-axis: a clean top and a 1/2/5 step giving about four gridlines.
// Small counts get 0..4 by ones rather than a squashed 0..1.
function summaryAxis(max) {
  if (max <= 4) return { step: 1, top: 4 };
  const raw = max / 4;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw);
  return { step, top: Math.ceil(max / step) * step };
}

function summaryRowText(r) {
  return `${r.label}: ${r.newApps} new (${r.complete} complete, ${r.pending} pending card)`;
}

// One line chart. `slots` is every period on the x-axis with its short tick
// label; only the first `plotted` get lines and hover targets (the rest of
// the current year hasn't happened yet). `labelEvery` thins the tick labels,
// always keeping the last plotted one.
function renderSummaryChartHtml(id, rows, shortLabels, plotted, highlightKey, labelEvery = 1) {
  const n = rows.length;
  const shown = rows.slice(0, plotted);
  const { step, top } = summaryAxis(Math.max(0, ...shown.map((r) => r.newApps)));
  summaryCharts.set(id, { rows: shown, n, top });
  const xPct = (i) => ((i + 0.5) / n) * 100;
  const yPx = (v) => SUMMARY_CHART_HEIGHT * (1 - v / top);
  const ticks = [];
  for (let v = 0; v <= top; v += step) ticks.push(v);

  // End-of-line value labels, highest priority first; one that would sit on
  // top of an already-placed label is dropped (its dot stays -- the legend
  // and hover readout still carry it).
  const last = shown[shown.length - 1];
  const placed = [];
  if (last) {
    SUMMARY_SERIES.forEach((s) => {
      const y = yPx(last[s.key]);
      if (placed.every((p) => Math.abs(p.y - y) >= SUMMARY_END_LABEL_GAP)) placed.push({ s, y });
    });
  }
  const anyApps = shown.some((r) => r.newApps > 0);

  return `
    <figure class="bm-chart">
      <div class="bm-chart-legend">
        ${SUMMARY_SERIES.map((s) => `<span class="bm-chart-legend-item"><span class="bm-chart-key bm-series--${s.cls}"></span>${s.label}</span>`).join("")}
      </div>
      <div class="bm-chart-plot" data-chart="${id}" style="height:${SUMMARY_CHART_HEIGHT}px">
        ${ticks
          .map(
            (v) => `
          <div class="bm-chart-grid" style="top:${yPx(v)}px"></div>
          <div class="bm-chart-ytick" style="top:${yPx(v)}px">${v}</div>`
          )
          .join("")}
        <svg class="bm-chart-lines" viewBox="0 0 100 ${SUMMARY_CHART_HEIGHT}" preserveAspectRatio="none" aria-hidden="true">
          ${SUMMARY_SERIES.map(
            (s) =>
              `<polyline class="bm-chart-line bm-series--${s.cls}" vector-effect="non-scaling-stroke" points="${shown.map((r, i) => `${xPct(i).toFixed(2)},${yPx(r[s.key]).toFixed(1)}`).join(" ")}" />`
          ).join("")}
        </svg>
        ${
          last
            ? SUMMARY_SERIES.map((s) => `<span class="bm-chart-dot bm-series--${s.cls}" style="left:${xPct(shown.length - 1)}%;top:${yPx(last[s.key])}px"></span>`).join("") +
              placed.map((p) => `<span class="bm-chart-end-label" style="left:${xPct(shown.length - 1)}%;top:${p.y}px">${last[p.s.key]}</span>`).join("")
            : ""
        }
        ${anyApps ? "" : `<div class="bm-chart-empty">No applications entered in this period</div>`}
        <div class="bm-chart-crosshair bm-chart-hover"></div>
        ${SUMMARY_SERIES.map((s) => `<span class="bm-chart-dot bm-chart-hover bm-series--${s.cls}" data-series="${s.key}"></span>`).join("")}
        <div class="bm-chart-tip bm-chart-hover" role="presentation"></div>
        ${shown
          .map(
            (r, i) =>
              `<div class="bm-chart-hit" tabindex="0" data-i="${i}" style="left:${(i / n) * 100}%;width:${100 / n}%" aria-label="${escapeAttr(summaryRowText(r))}"></div>`
          )
          .join("")}
      </div>
      <div class="bm-chart-x" aria-hidden="true">
        ${rows
          .map((r, i) =>
            (plotted - 1 - i) % labelEvery === 0 || i >= plotted
              ? `<span class="bm-chart-xtick${r.key === highlightKey ? " is-current" : ""}" style="left:${xPct(i)}%">${escapeHtml(shortLabels[i])}</span>`
              : ""
          )
          .join("")}
      </div>
    </figure>`;
}

function renderSummaryTableHtml(firstHeader, rows, totals, highlightKey) {
  return `
    <table class="bm-summary-table">
      <thead><tr>
        <th>${firstHeader}</th><th class="bm-num">Complete</th><th class="bm-num">Pending card</th><th class="bm-num">New applications</th>
      </tr></thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr class="${r.key === highlightKey ? "bm-summary-current" : ""}">
            <td>${escapeHtml(r.label)}</td>
            <td class="bm-num">${r.complete}</td>
            <td class="bm-num">${r.pending}</td>
            <td class="bm-num bm-num-strong">${r.newApps}</td>
          </tr>`
          )
          .join("")}
      </tbody>
      <tfoot><tr>
        <td>Total</td><td class="bm-num">${totals.complete}</td><td class="bm-num">${totals.pending}</td><td class="bm-num bm-num-strong">${totals.newApps}</td>
      </tr></tfoot>
    </table>`;
}

// A chart with its numbers table folded away underneath it.
function renderSummaryPeriodHtml({ id, tableKey, title, firstHeader, rows, totals, shortLabels, plotted, highlightKey, labelEvery }) {
  return `
    <div class="bm-summary-period">
      <div class="bm-section-label">${title}</div>
      ${renderSummaryChartHtml(id, rows, shortLabels, plotted, highlightKey, labelEvery)}
      <details class="bm-summary-details" data-table-key="${escapeAttr(tableKey)}" ${state.summaryOpenTables.has(tableKey) ? "open" : ""}>
        <summary>Show numbers</summary>
        ${renderSummaryTableHtml(firstHeader, rows, totals, highlightKey)}
      </details>
    </div>`;
}

function renderPlanSummaryHtml(plan, planIdx, year) {
  const s = buildPlanSummary(planRecords(plan), year);
  const today = todayIso();
  const thisYear = Number(today.slice(0, 4));
  const tiles = [
    { label: "Total", value: s.totals.total },
    { label: "Awaiting entry", value: s.totals.awaiting, status: "awaiting" },
    { label: "Pending card", value: s.totals.pending, status: "pending" },
    { label: "Complete", value: s.totals.complete, status: "complete" },
  ];
  return `
    <section class="bm-summary-plan">
      <h2 class="bm-summary-title">${escapeHtml(plan)}</h2>
      <div class="bm-summary-tiles">
        ${tiles
          .map(
            (t) => `
          <div class="bm-summary-tile">
            <div class="bm-summary-tile-label">${t.status ? `<span class="bm-status-dot bm-status-dot--${t.status}"></span>` : ""}${t.label}</div>
            <div class="bm-summary-tile-value">${t.value}</div>
          </div>`
          )
          .join("")}
      </div>
      <div class="bm-summary-tables">
        ${renderSummaryPeriodHtml({
          id: `${planIdx}-month`,
          tableKey: `${plan}|month`,
          title: `Monthly · ${year}`,
          firstHeader: "Month",
          rows: s.months,
          totals: s.monthTotals,
          shortLabels: MONTH_NAMES,
          plotted: year === thisYear ? Number(today.slice(5, 7)) : 12,
          highlightKey: today.slice(0, 7),
        })}
        ${renderSummaryPeriodHtml({
          id: `${planIdx}-week`,
          tableKey: `${plan}|week`,
          title: `Weekly · last ${s.weeks.length} weeks`,
          firstHeader: "Week of",
          rows: s.weeks,
          totals: s.weekTotals,
          shortLabels: s.weeks.map((w) => isoToLocalDate(w.key).toLocaleDateString("en-US", { month: "short", day: "numeric" })),
          plotted: s.weeks.length,
          highlightKey: weekStartIso(today),
          labelEvery: 2,
        })}
      </div>
    </section>`;
}

// The hover layer: a crosshair that snaps to the period under the pointer
// (or the focused period, from the keyboard), a dot on every line there,
// and one readout listing all three values.
function wireSummaryCharts(main) {
  main.querySelectorAll(".bm-chart-plot").forEach((plot) => {
    const chart = summaryCharts.get(plot.dataset.chart);
    if (!chart) return;
    const { n } = chart;
    const crosshair = plot.querySelector(".bm-chart-crosshair");
    const tip = plot.querySelector(".bm-chart-tip");
    const show = (i) => {
      const r = chart.rows[i];
      const x = `${((i + 0.5) / n) * 100}%`;
      crosshair.style.left = x;
      plot.querySelectorAll(".bm-chart-dot.bm-chart-hover").forEach((dot) => {
        dot.style.left = x;
        dot.style.top = `${SUMMARY_CHART_HEIGHT * (1 - r[dot.dataset.series] / chart.top)}px`;
      });
      tip.replaceChildren();
      const head = document.createElement("div");
      head.className = "bm-chart-tip-title";
      head.textContent = r.label;
      tip.appendChild(head);
      SUMMARY_SERIES.forEach((s) => {
        const row = document.createElement("div");
        row.className = "bm-chart-tip-row";
        const key = document.createElement("span");
        key.className = `bm-chart-key bm-series--${s.cls}`;
        const value = document.createElement("strong");
        value.textContent = r[s.key];
        const name = document.createElement("span");
        name.textContent = s.label;
        row.append(key, value, name);
        tip.appendChild(row);
      });
      // Keep the readout on the side of the crosshair with more room.
      tip.style.left = x;
      tip.classList.toggle("is-flipped", (i + 0.5) / n > 0.5);
      plot.classList.add("is-hover");
    };
    const hide = () => plot.classList.remove("is-hover");
    plot.querySelectorAll(".bm-chart-hit").forEach((hit) => {
      const i = Number(hit.dataset.i);
      hit.addEventListener("pointerenter", () => show(i));
      hit.addEventListener("focus", () => show(i));
      hit.addEventListener("blur", hide);
    });
    plot.addEventListener("pointerleave", hide);
  });
}

function renderSummaryMain() {
  const plans = summaryPlansInScope();
  const years = summaryYears(plans.flatMap(planRecords));
  if (!years.includes(state.summaryYear)) years.push(state.summaryYear);
  years.sort((a, b) => b - a);
  summaryCharts = new Map();
  const main = el(`
    <main class="bm-main">
      ${renderMainTabsHtml()}
      <div class="bm-toolbar">
        <div class="bm-field bm-toolbar-year">
          <label class="bm-field-label" for="summary-year">Year</label>
          <select class="bm-select" id="summary-year">
            ${years.map((y) => `<option value="${y}" ${y === state.summaryYear ? "selected" : ""}>${y}</option>`).join("")}
          </select>
        </div>
        <div class="bm-summary-note">Counted by application entry date. New applications = complete + pending card.</div>
        <button class="bm-btn bm-btn-primary bm-btn-sm bm-toolbar-btn" id="summary-export" ${plans.length ? "" : "disabled"} title="Save the tracker and this summary as an Excel workbook">${ICONS.download} Export to Excel</button>
      </div>
      <div class="bm-summary-wrap" id="summary-wrap">
        ${
          plans.length === 0
            ? `<div class="bm-empty">
                ${ICONS.emptyFolder}
                <div class="bm-empty-title">No plan selected</div>
                <div class="bm-empty-sub">Applications with no plan aren't part of any plan's summary. Choose a plan, or All plans, in the sidebar.</div>
              </div>`
            : plans.map((p, i) => renderPlanSummaryHtml(p, i, state.summaryYear)).join("")
        }
      </div>
    </main>
  `);
  wireMainTabs(main);
  main.querySelector("#summary-year").addEventListener("change", (e) => {
    state.summaryYear = Number(e.target.value);
    render();
  });
  main.querySelector("#summary-export").addEventListener("click", exportTracker);
  wireSummaryCharts(main);
  main.querySelectorAll(".bm-summary-details").forEach((d) =>
    d.addEventListener("toggle", () => {
      if (d.open) state.summaryOpenTables.add(d.dataset.tableKey);
      else state.summaryOpenTables.delete(d.dataset.tableKey);
    })
  );
  return main;
}

// Selects every file in `filtered` (the current search/sort/tag/folder
// view) — shared by the rule row's "Select all" checkbox and the Ctrl+A
// shortcut below. Caller still owns render()/navCursor, matching every
// other selection helper in this file.
function selectAllFiltered(filtered) {
  filtered.forEach((f) => state.selected.add(f.path));
  state.selectAnchor = filtered.length > 0 ? filtered[filtered.length - 1].path : null;
}

// The "Select all N / N FILES · N FOLDERS" rule row above the grid. Rendered
// into the already-mounted toolbar so search/sort updates can refresh it
// without a full app re-render (see renderMain's input/change listeners).
function renderRuleRowInto(main, filtered) {
  if (!state.folder) {
    main.querySelector("#select-all-checkbox").disabled = true;
    main.querySelector("#select-all-checkbox").checked = false;
    main.querySelector("#rule-row-meta").textContent = "";
    return;
  }
  const selectedInFiltered = filtered.filter((f) => state.selected.has(f.path)).length;
  const allFilteredSelected = filtered.length > 0 && selectedInFiltered === filtered.length;
  const label = main.querySelector(".bm-checkbox-label");
  label.lastChild.textContent = ` Select all ${filtered.length}`;
  const cb = main.querySelector("#select-all-checkbox");
  cb.disabled = filtered.length === 0;
  cb.checked = allFilteredSelected;
  cb.indeterminate = selectedInFiltered > 0 && !allFilteredSelected;
  cb.onchange = () => {
    if (cb.checked) {
      selectAllFiltered(filtered);
    } else {
      filtered.forEach((f) => state.selected.delete(f.path));
    }
    state.navCursor = state.selectAnchor;
    render();
  };
  const folderCount = new Set(filtered.map((f) => f.dir).filter(Boolean)).size;
  main.querySelector("#rule-row-meta").textContent = `${filtered.length} FILES · ${folderCount} FOLDERS`;
}

function renderGridInto(container, filtered) {
  container.innerHTML = "";
  if (!state.folder) {
    container.appendChild(
      el(`
      <div class="bm-empty">
        ${ICONS.emptyFolder}
        <div class="bm-empty-title">No folder open</div>
        <div class="bm-empty-sub">Choose a folder from the sidebar to browse and catalog its PDFs, JPGs, and PNGs.</div>
      </div>
    `)
    );
    return;
  }

  // ---- Drag-and-drop import from the OS file explorer (see importDroppedFiles) ----
  // Wired here, before the empty/no-results branch below, so dropping into a
  // freshly-opened or filtered-to-nothing folder still works — not just a
  // populated grid. Single-slot assignment (not addEventListener) for the
  // same reason container.onclick below is: `container` (#grid-wrap) is
  // reused across partial re-renders, and stacking a new listener on every
  // keystroke would run the import multiple times per drop.
  let dragDepth = 0; // dragenter/dragleave fire once per child boundary crossed, not just the container's own edge — a counter is what tells "still inside" apart from "actually left".
  container.ondragenter = (e) => {
    e.preventDefault();
    dragDepth++;
    container.classList.add("drag-over");
  };
  container.ondragover = (e) => e.preventDefault(); // required for ondrop to fire at all
  container.ondragleave = () => {
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) container.classList.remove("drag-over");
  };
  container.ondrop = (e) => {
    e.preventDefault();
    dragDepth = 0;
    container.classList.remove("drag-over");
    const files = [...e.dataTransfer.files];
    if (files.length === 0) return; // a non-file drag (text, a link, …) — nothing to import
    // webUtils.getPathForFile (exposed via preload) is synchronous — a browser
    // File object carries no filesystem path of its own to read directly.
    const absPaths = files.map((f) => window.api.getPathForFile(f)).filter(Boolean);
    importDroppedFiles(absPaths);
  };

  if (filtered.length === 0) {
    container.appendChild(
      el(`
      <div class="bm-empty">
        ${ICONS.emptyFolder}
        <div class="bm-empty-title">${state.files.length === 0 ? "This folder is empty" : "Nothing matches"}</div>
        <div class="bm-empty-sub">${
          state.files.length === 0
            ? "No PDFs, JPGs, or PNGs found in this folder or its subfolders."
            : "Try a different search term or clear the active tag/folder filter."
        }</div>
      </div>
    `)
    );
    return;
  }

  const isList = state.viewMode === "list";
  // Column widths live as CSS custom properties on #grid-wrap itself (see
  // .bm-list-header/.bm-list-row's shared grid-template-columns in
  // styles.css) — inherited by both the header and every row below it, so a
  // live resize drag only ever has to touch this one element, not each row.
  applyListColWidths(container);
  if (isList) container.appendChild(renderListHeader());

  const grid = el(`<div class="bm-grid ${isList ? "bm-grid-list" : ""}"></div>`);
  filtered.forEach((f) => {
    const isSelected = state.selected.has(f.path);
    const card = isList ? buildListRow(f, isSelected) : buildGridCard(f, isSelected);
    wireFileItem(card, f, filtered);
    grid.appendChild(card);
  });
  // Clicking empty space within the grid (not on a card) clears the
  // selection, same as clicking blank space in a file explorer window.
  // `container` (#grid-wrap) is reused across partial re-renders — e.g. every
  // search keystroke — so this is assigned via .onclick (a single slot) rather
  // than addEventListener, which would otherwise stack a new listener each time.
  // (The list header is a sibling of `grid`, not inside it, so clicking a
  // header cell never satisfies this check — it's handled by its own sort/
  // resize listeners instead.)
  container.onclick = (e) => {
    if (e.target === container || e.target === grid) {
      state.selected = new Set();
      state.selectAnchor = null;
      state.navCursor = null;
      render();
    }
  };
  container.appendChild(grid);
}

function applyListColWidths(container) {
  for (const [key, val] of Object.entries(state.listColWidths)) {
    container.style.setProperty(`--col-${key}`, `${val}px`);
  }
}

// List-view column header: click a column to sort by it (click again to flip
// direction — see setSortBy); drag the handle on a resizable column's right
// edge to resize it. Name has no handle of its own — it's the flexible
// remainder (minmax(_, 1fr) in styles.css), so it just gives/takes space as
// its neighbors are resized, the same way Explorer's list view behaves.
function renderListHeader() {
  const cols = [
    { key: "name", label: "Name" },
    { key: "dir", label: "Folder", resize: "dir" },
    { key: "tag", label: "Tags", resize: "tags" },
    { key: "size", label: "Size", resize: "size" },
    { key: "date", label: "Date", resize: "date" },
  ];
  const header = el(`
    <div class="bm-list-header">
      <div class="bm-list-header-spacer"></div>
      ${cols
        .map(
          (c) => `
        <button class="bm-list-header-sort ${state.sortBy === c.key ? "active" : ""}" data-sort="${c.key}">
          <span>${c.label}</span>
          ${state.sortBy === c.key ? (state.sortDir === "desc" ? ICONS.sortDesc : ICONS.sortAsc) : ""}
          ${c.resize ? `<span class="bm-col-resize" data-col="${c.resize}" title="Drag to resize"></span>` : ""}
        </button>`
        )
        .join("")}
      <div class="bm-list-header-spacer"></div>
    </div>
  `);
  header.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setSortBy(btn.dataset.sort);
      render();
    });
  });
  header.querySelectorAll(".bm-col-resize").forEach((handle) => {
    // Both events matter: mousedown starts the drag itself; click (fired on
    // mouseup, after the drag) must not also reach the parent button's sort
    // click handler — without this every resize would also flip the sort.
    handle.addEventListener("click", (e) => e.stopPropagation());
    handle.addEventListener("mousedown", (e) => {
      e.stopPropagation();
      e.preventDefault();
      startColumnResize(e, handle.dataset.col);
    });
  });
  return header;
}

// Live-resizes one column by writing straight to the --col-<key> custom
// property on #grid-wrap (see applyListColWidths) on every mousemove — no
// render() during the drag, so it stays smooth regardless of file count.
// Clamped so the row can never overflow #grid-wrap: Name (the flexible
// column) is guaranteed at least NAME_MIN, and the dragged column can't grow
// past whatever room that leaves once the other resizable columns' current
// widths are accounted for.
function startColumnResize(e, col) {
  const gridWrap = document.getElementById("grid-wrap");
  if (!gridWrap) return;
  const MIN = 50;
  const NAME_MIN = 80;
  const GRID_WRAP_PADDING = 64; // var(--space-6) on each side, per .bm-grid-wrap in styles.css
  const startX = e.clientX;
  const startWidth = state.listColWidths[col];
  const otherColsTotal = Object.entries(state.listColWidths)
    .filter(([k]) => k !== col)
    .reduce((sum, [, w]) => sum + w, 0);
  const available = gridWrap.clientWidth - GRID_WRAP_PADDING - 28 /* thumb */ - 24 /* open */ - NAME_MIN;
  const maxWidth = Math.max(MIN, available - otherColsTotal);

  let liveWidth = startWidth;
  beginPointerDrag((ev) => {
    liveWidth = clamp(MIN, maxWidth, startWidth + (ev.clientX - startX));
    gridWrap.style.setProperty(`--col-${col}`, `${liveWidth}px`);
  });
  // Runs after beginPointerDrag's own mouseup teardown (added first, so it
  // fires first) — by then liveWidth already holds the drag's final value.
  const commit = () => {
    state.listColWidths[col] = liveWidth;
    saveListColWidths(state.listColWidths);
    document.removeEventListener("mouseup", commit);
  };
  document.addEventListener("mouseup", commit);
}

// Review mode's preview pane, dragged from the handle on its left edge (see
// .bm-preview-resize/renderPreviewSingle) — same live-drag-then-commit shape
// as startColumnResize above, writing straight to a --review-preview-width
// custom property on .bm-body (see .bm-body-review in styles.css) so
// dragging never triggers a render() and stays smooth regardless of how
// heavy the pane's contents are. The handle sits at the pane's left
// edge, so dragging left (negative clientX delta) grows it — the opposite
// sign from a column's right-edge handle.
function startPreviewResize(e) {
  const body = document.querySelector(".bm-body");
  if (!body) return;
  const MIN = 280;
  const MAX_MARGIN = 320; // leaves at least this much room for the plate itself
  const startX = e.clientX;
  const startWidth = state.reviewPreviewWidth;
  const maxWidth = Math.max(MIN, body.clientWidth - MAX_MARGIN);

  let liveWidth = startWidth;
  beginPointerDrag((ev) => {
    liveWidth = clamp(MIN, maxWidth, startWidth - (ev.clientX - startX));
    body.style.setProperty("--review-preview-width", `${liveWidth}px`);
  });
  const commit = () => {
    state.reviewPreviewWidth = liveWidth;
    saveReviewPreviewWidth(liveWidth);
    document.removeEventListener("mouseup", commit);
  };
  document.addEventListener("mouseup", commit);
}

// Thumbnail-view card: big preview plate, name/meta/dir/tags stacked below.
function buildGridCard(f, isSelected) {
  return el(`
    <div class="bm-card ${isSelected ? "selected" : ""}" data-path="${f.path.replace(/"/g, "&quot;")}">
      <div class="bm-card-thumb">
        <div class="bm-card-kind">${extLabel(f.ext)}</div>
        ${f.ext === ".pdf" ? ICONS.filetext : `<img src="${f.url}" />`}
        <button class="bm-card-open" data-open title="Open file">${ICONS.open}</button>
      </div>
      <div class="bm-card-body">
        <div class="bm-card-name">${f.name}</div>
        <div class="bm-card-meta">${formatSize(f.size)} · ${formatDate(f.mtime)}</div>
        ${
          f.appForm.plan
            ? `<div class="bm-card-app"><span class="bm-status-dot bm-status-dot--${recordStatus(f.appForm)}"></span>${escapeHtml(f.appForm.plan)} · ${statusLabel(recordStatus(f.appForm))}</div>`
            : ""
        }
        ${isCanceled(f) ? "" : duplicateFlagHtml(rowForFile(f), { label: true })}
        ${f.dir ? `<div class="bm-card-dir" title="${f.dir.replace(/"/g, "&quot;")}">${ICONS.folder} ${f.dir}</div>` : ""}
        ${
          f.tags.length > 0
            ? `<div class="bm-card-tags">
                ${f.tags
                  .slice(0, 3)
                  .map((t) => `<span class="bm-tag"${tagStyleAttr(t)}>${t}</span>`)
                  .join("")}
                ${f.tags.length > 3 ? `<span class="bm-tag-more">+${f.tags.length - 3}</span>` : ""}
              </div>`
            : ""
        }
      </div>
    </div>
  `);
}

// List-view row: one file per line — small thumb, name, folder, tags and
// size/date as aligned columns, for scanning many files at once. Still a
// `.bm-card` (same class moveGridRow/scrollCardIntoView query for keyboard
// nav) so selection and arrow-key navigation need no view-mode branching —
// each row is its own visual row already, which is exactly what a list is.
function buildListRow(f, isSelected) {
  return el(`
    <div class="bm-card bm-list-row ${isSelected ? "selected" : ""}" data-path="${f.path.replace(/"/g, "&quot;")}">
      <div class="bm-list-thumb">${f.ext === ".pdf" ? ICONS.filetext : `<img src="${f.url}" />`}</div>
      <div class="bm-list-name" title="${f.name.replace(/"/g, "&quot;")}">${isCanceled(f) ? "" : duplicateFlagHtml(rowForFile(f))}${f.name}</div>
      <div class="bm-list-dir" title="${(f.dir || "").replace(/"/g, "&quot;")}">${f.dir ? `${ICONS.folder} ${f.dir}` : ""}</div>
      <div class="bm-list-tags">
        ${f.tags
          .slice(0, 2)
          .map((t) => `<span class="bm-tag"${tagStyleAttr(t)}>${t}</span>`)
          .join("")}
        ${f.tags.length > 2 ? `<span class="bm-tag-more">+${f.tags.length - 2}</span>` : ""}
      </div>
      <div class="bm-list-size">${formatSize(f.size)}</div>
      <div class="bm-list-date">${formatDate(f.mtime)}</div>
      <button class="bm-list-open" data-open title="Open file">${ICONS.open}</button>
    </div>
  `);
}

// Shared selection/open wiring for both a grid card and a list row.
function wireFileItem(card, f, filtered) {
  // File-explorer-style click selection: a plain click selects just this
  // file; Ctrl/Cmd-click toggles it into/out of the selection without
  // touching the rest; Shift-click selects the contiguous range between the
  // last plain/ctrl-clicked file (the anchor) and this one, in the grid's
  // current sort order.
  card.addEventListener("click", (e) => {
    if (e.shiftKey && state.selectAnchor) {
      const anchorIdx = filtered.findIndex((x) => x.path === state.selectAnchor);
      const clickIdx = filtered.findIndex((x) => x.path === f.path);
      if (anchorIdx === -1 || clickIdx === -1) {
        state.selected = new Set([f.path]);
        state.selectAnchor = f.path;
      } else {
        const [from, to] = anchorIdx < clickIdx ? [anchorIdx, clickIdx] : [clickIdx, anchorIdx];
        state.selected = new Set(filtered.slice(from, to + 1).map((x) => x.path));
      }
    } else if (e.ctrlKey || e.metaKey) {
      if (state.selected.has(f.path)) state.selected.delete(f.path);
      else state.selected.add(f.path);
      state.selectAnchor = f.path;
    } else {
      state.selected = new Set([f.path]);
      state.selectAnchor = f.path;
    }
    // Whatever the click did to the selection, the clicked card becomes the
    // keyboard nav cursor so a following arrow key continues from here.
    state.navCursor = f.path;
    render();
  });
  // Double-click jumps straight into review mode on this file, rather than
  // opening it in the OS's default app -- that's what the dedicated "Open"
  // button (wired just below) is for. The two plain clicks a dblclick fires
  // first already select `f` (see the click handler above), so
  // enterReviewMode()'s own "start from whatever's currently selected"
  // logic picks it up -- selecting it again here just makes that explicit
  // rather than relying on click/dblclick ordering.
  card.addEventListener("dblclick", () => {
    state.selected = new Set([f.path]);
    state.selectAnchor = f.path;
    state.navCursor = f.path;
    enterReviewMode();
  });
  card.querySelector("[data-open]").addEventListener("click", (e) => {
    e.stopPropagation();
    openFile(f.path);
  });
}

// The preview pane is now a permanent fixture of the layout (see render()),
// showing one of three things depending on the current selection: nothing
// selected, exactly one file (the original single-file editor), or many files
// (mini thumbnails + batch-aware application/tag/comment controls).
// Plain-language readout of whatever's currently narrowing getFiltered() —
// same underlying pieces as the toolbar's own "active filters" chips (see
// renderMain), just joined into one line for review mode's heading instead of
// individual removable pills, since review mode itself has no toolbar to
// clear them from (Exit review first, then clear a filter, if that's needed).
function reviewFilterSummary() {
  const parts = [];
  if (state.activeFolder) parts.push(state.activeFolder);
  if (state.untaggedOnly) parts.push("No tags");
  parts.push(...[...state.activeTags]);
  if (state.search) parts.push(`"${state.search}"`);
  return parts.length > 0 ? parts.join(" + ") : "All files";
}

// Review mode's big viewer — replaces the rail + file grid (see render()).
// Shows exactly the file at state.reviewCursor, full-size, with Previous/
// Next/Rotate/Exit controls; the right-hand pane alongside it is still the
// normal renderPreview()/renderPreviewSingle() output (with its own plate
// hidden — see renderPreviewSingle's `hidePlate`).
function renderReviewMain() {
  const filtered = getFiltered();
  const idx = filtered.findIndex((f) => f.path === state.reviewCursor);
  const file = filtered[idx];
  if (!file) {
    // Shouldn't happen — maybeAdvanceReview already exits review mode the
    // moment nothing matches — but fall back to something sane rather than
    // reference a file that isn't there.
    return el(`<main class="bm-review-main"></main>`);
  }
  const main = el(`
    <main class="bm-review-main">
      <div class="bm-review-topbar">
        <div class="bm-review-scope">Currently reviewing: ${escapeHtml(reviewFilterSummary())}</div>
        <div class="bm-review-controls-row">
          <button class="bm-btn bm-btn-ghost bm-btn-sm" id="review-exit-btn" title="Exit review mode (Esc)">${ICONS.x} Exit review</button>
          <div class="bm-review-counter">${idx + 1} of ${filtered.length}</div>
          <div class="bm-review-nav">
            <button class="bm-btn bm-btn-secondary bm-btn-sm" id="review-rotate-btn" title="Rotate view 90° — doesn't touch the file itself">${ICONS.rotate} Rotate view</button>
            <button class="bm-btn bm-btn-secondary bm-btn-sm" id="review-prev-btn" title="Previous file (←/↑)" ${idx === 0 ? "disabled" : ""}>${ICONS.chevronLeft} Previous</button>
            <button class="bm-btn bm-btn-secondary bm-btn-sm" id="review-next-btn" title="Next file (→/↓)" ${idx === filtered.length - 1 ? "disabled" : ""}>Next ${ICONS.chevronRight}</button>
          </div>
        </div>
      </div>
      <div class="bm-review-plate" id="review-plate" title="Double-click to open in default app">
        <div class="bm-rotate-frame">${renderMediaHtml(file)}</div>
      </div>
    </main>
  `);
  main.querySelector("#review-exit-btn").addEventListener("click", exitReviewMode);
  main.querySelector("#review-rotate-btn").addEventListener("click", () => rotateFile(file));
  main.querySelector("#review-prev-btn").addEventListener("click", () => reviewStep(-1));
  main.querySelector("#review-next-btn").addEventListener("click", () => reviewStep(1));
  const plate = main.querySelector("#review-plate");
  plate.addEventListener("dblclick", () => openFile(file.path));
  mountRotatedPlate(plate, file.rotation);
  return main;
}

function renderPreview() {
  const files = getSelectedFiles();
  if (files.length === 0) return renderPreviewEmpty();
  // In review mode state.selected is always pinned to exactly the file under
  // review (see setReviewCursorState), so this is always the single-file
  // branch — renderPreviewSingle just leaves its own plate out, since review
  // mode's big viewer (renderReviewMain) shows that file instead.
  if (files.length === 1) return renderPreviewSingle(files[0], { reviewMode: state.reviewMode });
  return renderPreviewMulti(files);
}

// Nothing-selected state. With no folder open there's nothing to report on,
// so it stays the plain centered message; with a folder open it becomes a
// small dashboard instead — a highlighted reminder of what to do, general
// stats about the whole open folder (not just the current search/filter),
// and a feed of recent actions built straight off the undo stack (see
// pushUndo) — every mutating action already funnels through there with a
// human-readable label, which is exactly what a recent-activity list needs.
function renderPreviewEmpty() {
  if (!state.folder) {
    return el(`
      <aside class="bm-preview bm-preview-empty">
        <div class="bm-preview-empty-inner">
          <div class="bm-preview-empty-icon">${ICONS.emptyFolder}</div>
          <div class="bm-preview-empty-title">Nothing selected</div>
          <div class="bm-preview-empty-hint">Choose a folder to get started.</div>
        </div>
      </aside>
    `);
  }

  // Scoped to state.activeFolder — the folder currently selected in the
  // rail's Folders list, or every file/folder in the catalog when it's null
  // ("All files"). Recursive, same as getFiltered's own folder match, so a
  // parent folder's stats include its subfolders' files too. Deliberately
  // NOT further narrowed by search/tag filters (unlike getFiltered) — those
  // are transient view filters, not something "This folder" should describe.
  const inScope = (dir) => !state.activeFolder || dir === state.activeFolder || dir.startsWith(state.activeFolder + "/");
  const filesInFolder = state.files.filter((f) => inScope(f.dir));
  const foldersInFolder = state.activeFolder
    ? state.allFolders.filter((f) => f.startsWith(state.activeFolder + "/"))
    : state.allFolders;
  const totalSize = filesInFolder.reduce((sum, f) => sum + f.size, 0);
  const taggedCount = filesInFolder.filter((f) => f.tags.length > 0).length;
  const untaggedCount = filesInFolder.filter((f) => f.tags.length === 0).length;
  const recent = [...undoStack].reverse().slice(0, 8);

  const panel = el(`
    <aside class="bm-preview bm-preview-empty">
      <div class="bm-preview-empty-highlight">
        <div class="bm-preview-empty-title">Nothing selected</div>
        <div class="bm-preview-empty-hint">Click a file to preview it. Ctrl-click or Shift-click to select more than one.</div>
      </div>
      <div class="bm-preview-scroll">
        <div>
          <div class="bm-section-label">This folder</div>
          <div class="bm-stat-list">
            <div class="bm-stat-row"><span>Files</span><span class="bm-stat-value">${filesInFolder.length}</span></div>
            <div class="bm-stat-row"><span>Folders</span><span class="bm-stat-value">${foldersInFolder.length}</span></div>
            <div class="bm-stat-row"><span>Total size</span><span class="bm-stat-value">${formatSize(totalSize)}</span></div>
            <div class="bm-stat-row"><span>Tagged</span><span class="bm-stat-value">${taggedCount}</span></div>
            <div class="bm-stat-row"><span>Untagged</span><span class="bm-stat-value">${untaggedCount}</span></div>
          </div>
        </div>
        <div>
          <div class="bm-section-label">Recent</div>
          ${
            recent.length === 0
              ? `<span class="bm-tag-hint">No recent activity</span>`
              : `<div class="bm-recent-list">
                  ${recent
                    .map(
                      (a) => `
                    <div class="bm-recent-item">
                      <div class="bm-recent-item-text">
                        <div class="bm-recent-label">${a.label}</div>
                        <div class="bm-recent-time">${formatRelativeTime(a.time)}</div>
                      </div>
                      <button class="bm-recent-undo-btn" data-undo-id="${a.id}" title="Undo: ${a.label}">${ICONS.undo}</button>
                    </div>`
                    )
                    .join("")}
                </div>`
          }
        </div>
      </div>
    </aside>
  `);
  panel.querySelectorAll(".bm-recent-undo-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      undoActionById(Number(btn.dataset.undoId));
    });
  });
  return panel;
}

// Builds the actual <embed>/<img> for a file — shared by the single-file
// preview plate and review mode's big viewer (renderReviewMain), both of
// which wrap this in a .bm-rotate-frame (see mountRotatedPlate) so the
// rotate button's fix applies identically wherever the file shows up.
function renderMediaHtml(file) {
  return file.ext === ".pdf"
    // Chromium's built-in PDF viewer (what <embed type="application/pdf">
    // renders) honors these as URL fragment params: toolbar=0/navpanes=0
    // drop its own download/print/menu bar, and view=Fit zooms the page to
    // fit entirely within the plate instead of showing it at "actual size"
    // with scrollbars — the fix for a badly-formatted/oversized PDF page.
    ? `<embed src="${file.url}#toolbar=0&navpanes=0&view=Fit" type="application/pdf" />`
    : `<img src="${file.url}" alt="${file.name}" />`;
}

// Rotating a portrait scan 90°/270° swaps its effective aspect ratio, so the
// plain img/embed's own max-width/max-height:100% (sized against the plate's
// UN-rotated box) would end up either clipped by the plate's overflow:hidden
// or sitting tiny and off-center. Sizing the inner .bm-rotate-frame to the
// plate's own box swapped, *then* rotating that frame, makes the media fill
// the plate the same way it would if the file were natively that orientation.
// Re-measured via ResizeObserver (not just once) since the plate's box isn't
// known until layout, and can change under the reviewer's feet (window
// resize/maximize). Only one plate is ever on screen at a time, so a single
// tracked observer — disconnected and replaced on every mount — is enough.
let activePlateObserver = null;
function mountRotatedPlate(plateEl, rotation) {
  if (activePlateObserver) {
    activePlateObserver.disconnect();
    activePlateObserver = null;
  }
  const frame = plateEl.querySelector(".bm-rotate-frame");
  if (!frame) return;
  const swapped = rotation === 90 || rotation === 270;
  frame.style.transform = rotation ? `rotate(${rotation}deg)` : "";
  const sync = () => {
    const w = plateEl.clientWidth;
    const h = plateEl.clientHeight;
    frame.style.width = `${swapped ? h : w}px`;
    frame.style.height = `${swapped ? w : h}px`;
  };
  sync();
  activePlateObserver = new ResizeObserver(sync);
  activePlateObserver.observe(plateEl);
}

function saveRotation(folder, relPath, degrees) {
  const promise = window.api.setRotation(folder, relPath, degrees);
  pendingMetaWrites.add(promise); // same in-flight tracking as saveFileMeta, so a refresh can't race ahead of this write
  const forget = () => pendingMetaWrites.delete(promise);
  promise.then(forget, forget);
  return promise;
}

// Rotates `file` a further 90° clockwise for viewing within ApplicationManager —
// see the ROTATIONS_FILE comment in main.js for why this is a display-only
// fix. Not pushed onto the undo stack like every other edit here: a wrong
// turn costs nothing more than three more clicks to undo, so a dedicated
// undo entry (and "Recent" activity clutter) isn't worth it for something
// this cheap to reverse.
async function rotateFile(file) {
  file.rotation = (file.rotation + 90) % 360;
  render();
  try {
    await saveRotation(state.folder, file.path, file.rotation);
  } catch {
    // Cosmetic-only — worst case it just doesn't survive the next refresh.
  }
}

// The Tags/Comments editor — the single-file preview pane's
// second section, under the Application fields (see application-form.js's
// renderApplicationFieldsHtml).
function renderTagsCommentsPaneHtml(file) {
  return `
    <div>
      <div class="bm-section-label">Tags</div>
      <div class="bm-tag-editor" id="tag-editor">
        ${
          file.tags.length === 0
            ? `<span class="bm-tag-hint">No tags yet</span>`
            : file.tags
                .map(
                  (t) => `<span class="bm-tag" data-tag="${t}"${tagStyleAttr(t)}>${t}<button class="bm-tag-remove" data-remove-tag="${t}">${ICONS.x}</button></span>`
                )
                .join("")
        }
      </div>
      <div class="bm-tag-add-row">
        ${(() => {
          const available = state.predefinedTags.filter((t) => !file.tags.includes(t.name));
          if (state.predefinedTags.length === 0) {
            return `<span class="bm-tag-hint">No predefined tags yet — <button class="bm-inline-link" id="open-tag-manager-hint">add some</button>.</span>`;
          }
          return `
            <select class="bm-select" id="tag-select" ${available.length === 0 ? "disabled" : ""}>
              <option value="">${available.length === 0 ? "All tags applied" : "Add a tag…"}</option>
              ${available
                .map(
                  (t) =>
                    `<option value="${t.name.replace(/"/g, "&quot;")}">${t.name}${t.shortcut ? ` (${t.shortcut})` : ""}</option>`
                )
                .join("")}
            </select>`;
        })()}
      </div>
    </div>
    <div>
      <div class="bm-section-label">Comments</div>
      <div class="bm-comments-list" id="comments-list">
        ${
          file.comments.length === 0
            ? `<span class="bm-tag-hint">No comments yet</span>`
            : file.comments
                .map(
                  (c, i) => `
            <div class="bm-comment-row" data-idx="${i}">
              <textarea class="bm-comment-area" data-idx="${i}" placeholder="Write a comment…">
${escapeHtml(c)}</textarea>
              <button class="bm-comment-remove" data-idx="${i}" title="Delete comment">${ICONS.x}</button>
            </div>`
                )
                .join("")
        }
      </div>
      <button class="bm-btn bm-btn-ghost bm-btn-sm" id="add-comment-btn">${ICONS.plus} Add comment</button>
    </div>`;
}

function wireTagsCommentsPane(panel) {
  const tagSelect = panel.querySelector("#tag-select");
  if (tagSelect) {
    tagSelect.addEventListener("change", (e) => {
      if (e.target.value) addTag(e.target.value);
    });
  }
  const openHint = panel.querySelector("#open-tag-manager-hint");
  if (openHint) openHint.addEventListener("click", openTagManager);
  panel.querySelectorAll("[data-remove-tag]").forEach((btn) => {
    btn.addEventListener("click", () => removeTag(btn.dataset.removeTag));
  });
  panel.querySelectorAll(".bm-comment-area").forEach((area) => {
    area.addEventListener("focus", (e) => {
      const idx = Number(e.target.dataset.idx);
      const f = getSelectedFiles()[0];
      if (f) commentEditSnapshot[idx] = { path: f.path, comments: [...f.comments] };
    });
    area.addEventListener("input", (e) => updateComment(Number(e.target.dataset.idx), e.target.value));
    area.addEventListener("blur", (e) => {
      const idx = Number(e.target.dataset.idx);
      const before = commentEditSnapshot[idx];
      delete commentEditSnapshot[idx];
      const f = getSelectedFiles()[0];
      if (!before || !f || f.path !== before.path) return;
      if (JSON.stringify(before.comments) === JSON.stringify(f.comments)) return; // nothing changed since focus
      const path = before.path;
      const prevComments = before.comments;
      pushUndo("Edit comment", () => saveFileMeta(state.folder, path, { comments: prevComments }));
    });
  });
  panel.querySelectorAll(".bm-comment-remove").forEach((btn) => {
    btn.addEventListener("click", () => removeComment(Number(btn.dataset.idx)));
  });
  panel.querySelector("#add-comment-btn").addEventListener("click", addComment);
}

function wireCancelButtons(panel) {
  panel.querySelector("#cancel-app-btn")?.addEventListener("click", () => setSelectedCanceled(true));
  panel.querySelector("#restore-btn")?.addEventListener("click", () => setSelectedCanceled(false));
}

function renderPreviewSingle(file, opts = {}) {
  // Review mode's big viewer (renderReviewMain) shows this file's plate
  // instead — showing it twice at once would be redundant screen space.
  const hidePlate = !!opts.reviewMode;
  const row = rowForFile(file);
  const panel = el(`
    <aside class="bm-preview">
      ${opts.reviewMode ? `<div class="bm-preview-resize" title="Drag to resize"></div>` : ""}
      <div class="bm-preview-header">
        <div class="bm-preview-header-top">
          <div class="bm-preview-name">${file.name}</div>
          <button class="bm-btn bm-btn-secondary bm-btn-sm" id="open-file-btn" title="Open in default app">${ICONS.open} Open</button>
        </div>
        <div class="bm-preview-meta">
          ${extLabel(file.ext)} · ${formatSize(file.size)} · ${formatDate(file.mtime)}${file.dir ? ` · ${file.dir}` : ""}
        </div>
        <div class="bm-preview-delete-row">
          ${
            isCanceled(file)
              ? `<button class="bm-btn bm-btn-secondary bm-btn-sm" id="restore-btn" title="Move back to ${file.appForm.entryDate ? "Entered" : "Inbox"}">${ICONS.undo} Restore application</button>`
              : `<button class="bm-btn bm-btn-secondary bm-btn-sm" id="cancel-app-btn" title="Move to the Canceled folder, keeping the file and its record">${ICONS.x} Cancel application</button>`
          }
          <button class="bm-btn bm-btn-secondary bm-btn-maroon bm-btn-sm" id="delete-btn">${ICONS.trash} Delete file</button>
        </div>
      </div>
      ${
        hidePlate
          ? ""
          : `<div class="bm-preview-plate" id="preview-frame-wrap" title="Double-click to open in default app">
        <div class="bm-rotate-frame">${renderMediaHtml(file)}</div>
      </div>`
      }
      <div class="bm-preview-scroll">
        ${renderApplicationFieldsHtml(row)}
        ${renderTagsCommentsPaneHtml(file)}
      </div>
    </aside>
  `);

  panel.querySelector("#open-file-btn").addEventListener("click", () => openFile(file.path));
  const plate = panel.querySelector("#preview-frame-wrap");
  if (plate) {
    plate.addEventListener("dblclick", () => openFile(file.path));
    mountRotatedPlate(plate, file.rotation);
  }
  const resizeHandle = panel.querySelector(".bm-preview-resize");
  if (resizeHandle) {
    resizeHandle.addEventListener("mousedown", (e) => {
      e.preventDefault();
      startPreviewResize(e);
    });
  }
  wireApplicationFields(panel, row);
  wireTagsCommentsPane(panel);
  wireCancelButtons(panel);
  panel.querySelector("#delete-btn").addEventListener("click", deleteSelected);

  return panel;
}

// The multi-select pane's Application section: the record changes that
// make sense for a whole batch at once — filing a stack of scans under a
// plan, or marking a day's worth entered or their cards sent.
function renderBulkApplicationHtml(files) {
  const plans = new Set(files.map((f) => f.appForm.plan || NO_PLAN));
  const shared = plans.size === 1 ? [...plans][0] : null;
  const allEnteredToday = files.every((f) => f.appForm.entryDate === todayIso());
  const allSent = files.every((f) => f.appForm.cardSent);
  return `
    <div>
      <div class="bm-section-label">Application</div>
      <div class="bm-field">
        <label class="bm-field-label" for="bulk-plan">Plan for all ${files.length}</label>
        <select class="bm-select" id="bulk-plan">
          ${shared === null ? `<option value="__mixed__" selected disabled>Mixed plans</option>` : ""}
          ${planOptionsHtml(shared)}
        </select>
      </div>
      <div class="bm-field-row bm-bulk-actions">
        <button class="bm-btn bm-btn-secondary bm-btn-sm" id="bulk-entry-today" ${allEnteredToday ? "disabled" : ""}>Entered today</button>
        <button class="bm-btn bm-btn-secondary bm-btn-sm" id="bulk-card-sent">${allSent ? "Mark cards not sent" : "Mark cards sent"}</button>
      </div>
    </div>`;
}

function wireBulkApplication(panel, files) {
  panel.querySelector("#bulk-plan").addEventListener("change", (e) => {
    const plan = e.target.value;
    setRecordFieldsForFiles(files, { plan }, `Set plan to ${plan || "No plan"} on ${files.length} files`);
  });
  panel.querySelector("#bulk-entry-today").addEventListener("click", () => {
    setRecordFieldsForFiles(files.filter((f) => f.appForm.entryDate !== todayIso()), { entryDate: todayIso() }, `Set entry date on ${files.length} files`);
  });
  panel.querySelector("#bulk-card-sent").addEventListener("click", () => {
    const send = !files.every((f) => f.appForm.cardSent);
    const changing = files.filter((f) => f.appForm.cardSent !== send);
    setRecordFieldsForFiles(changing, { cardSent: send, cardSentDate: send ? todayIso() : "" }, `Mark ${changing.length} card${changing.length === 1 ? "" : "s"} ${send ? "sent" : "not sent"}`);
  });
}

function renderPreviewMulti(files) {
  const totalSize = files.reduce((sum, f) => sum + f.size, 0);
  const sharedTags = files[0].tags.filter((t) => files.every((f) => f.tags.includes(t)));

  const panel = el(`
    <aside class="bm-preview">
      <div class="bm-preview-header">
        <div class="bm-preview-header-top">
          <div class="bm-preview-name">${files.length} files selected</div>
        </div>
        <div class="bm-preview-meta">${formatSize(totalSize)} total</div>
        <div class="bm-preview-delete-row">
          ${(() => {
            const canceledCount = files.filter(isCanceled).length;
            const activeCount = files.length - canceledCount;
            return [
              canceledCount > 0 ? `<button class="bm-btn bm-btn-secondary bm-btn-sm" id="restore-btn" title="Move back to Entered or Inbox">${ICONS.undo} Restore ${canceledCount}</button>` : "",
              activeCount > 0 ? `<button class="bm-btn bm-btn-secondary bm-btn-sm" id="cancel-app-btn" title="Move to the Canceled folder, keeping the files and their records">${ICONS.x} Cancel ${activeCount}</button>` : "",
            ].join("");
          })()}
          <button class="bm-btn bm-btn-secondary bm-btn-maroon bm-btn-sm" id="delete-btn">${ICONS.trash} Delete ${files.length} files</button>
        </div>
      </div>
      <div class="bm-preview-multi-grid" id="preview-multi-grid">
        ${files
          .map(
            (f) => `
          <div class="bm-mini-card" data-path="${f.path.replace(/"/g, "&quot;")}" title="${f.name.replace(/"/g, "&quot;")}">
            <div class="bm-mini-thumb">${f.ext === ".pdf" ? ICONS.filetext : `<img src="${f.url}" alt="" />`}</div>
            <div class="bm-mini-name">${f.name}</div>
          </div>`
          )
          .join("")}
      </div>
      <div class="bm-preview-scroll">
        ${renderBulkApplicationHtml(files)}
        <div>
          <div class="bm-section-label">Tags shared by all ${files.length}</div>
          <div class="bm-tag-editor" id="tag-editor">
            ${
              sharedTags.length === 0
                ? `<span class="bm-tag-hint">No shared tags</span>`
                : sharedTags
                    .map(
                      (t) => `<span class="bm-tag" data-tag="${t}"${tagStyleAttr(t)}>${t}<button class="bm-tag-remove" data-remove-tag="${t}">${ICONS.x}</button></span>`
                    )
                    .join("")
            }
          </div>
          <div class="bm-tag-add-row">
            ${(() => {
              const available = state.predefinedTags.filter((t) => !sharedTags.includes(t.name));
              if (state.predefinedTags.length === 0) {
                return `<span class="bm-tag-hint">No predefined tags yet — <button class="bm-inline-link" id="open-tag-manager-hint">add some</button>.</span>`;
              }
              return `
                <select class="bm-select" id="tag-select" ${available.length === 0 ? "disabled" : ""}>
                  <option value="">${available.length === 0 ? "All tags applied" : "Add a tag to all…"}</option>
                  ${available
                    .map(
                      (t) =>
                        `<option value="${t.name.replace(/"/g, "&quot;")}">${t.name}${t.shortcut ? ` (${t.shortcut})` : ""}</option>`
                    )
                    .join("")}
                </select>`;
            })()}
          </div>
        </div>
        <div>
          <div class="bm-section-label">Comments</div>
          <div class="bm-comment-row">
            <textarea class="bm-comment-area" id="bulk-comment-area" placeholder="Write a comment to add to all ${files.length} files…"></textarea>
          </div>
          <button class="bm-btn bm-btn-ghost bm-btn-sm" id="add-comment-btn">${ICONS.plus} Add to ${files.length} files</button>
        </div>
      </div>
    </aside>
  `);

  wireCancelButtons(panel);
  panel.querySelector("#delete-btn").addEventListener("click", deleteSelected);
  panel.querySelectorAll(".bm-mini-card").forEach((card) => {
    card.addEventListener("click", () => {
      const p = card.dataset.path;
      state.selected = new Set([p]);
      state.selectAnchor = p;
      render();
    });
  });
  wireBulkApplication(panel, files);
  const tagSelect = panel.querySelector("#tag-select");
  if (tagSelect) {
    tagSelect.addEventListener("change", (e) => {
      if (e.target.value) addTag(e.target.value);
    });
  }
  const openHint = panel.querySelector("#open-tag-manager-hint");
  if (openHint) openHint.addEventListener("click", openTagManager);
  panel.querySelectorAll("[data-remove-tag]").forEach((btn) => {
    btn.addEventListener("click", () => removeTag(btn.dataset.removeTag));
  });
  panel.querySelector("#add-comment-btn").addEventListener("click", () => {
    const area = panel.querySelector("#bulk-comment-area");
    addCommentToSelected(area.value);
  });

  return panel;
}

function renderTagManager() {
  const draft = state.tagModalDraft;
  const overlay = el(`
    <div class="bm-modal-overlay" id="tag-modal-overlay">
      <div class="bm-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">Manage predefined tags</div>
          <div class="bm-modal-sub">Curate the tag vocabulary and assign a keyboard shortcut to toggle each tag on the selected file. Renaming or deleting a tag here updates every file that has it.</div>
        </div>
        <div class="bm-modal-body">
          ${
            draft.length === 0
              ? `<div class="bm-tag-hint" style="padding-bottom:8px;">No predefined tags yet. Add one below.</div>`
              : `<div class="bm-tagrow-list">
              ${draft
                .map((t, i) => {
                  const recording = state.recordingShortcutIdx === i;
                  return `
                <div class="bm-tagrow" data-idx="${i}">
                  <button class="bm-tagrow-swatch" data-idx="${i}" style="background:${t.color || "#006D46"}" title="Tag color"></button>
                  <input class="bm-input bm-tagrow-name" data-idx="${i}" placeholder="Tag name" value="${t.name.replace(/"/g, "&quot;")}" />
                  <button class="bm-shortcut-btn ${recording ? "recording" : ""}" data-idx="${i}">
                    ${recording ? "Press a key…" : t.shortcut || "Set shortcut"}
                  </button>
                  <button class="bm-tagrow-remove" data-idx="${i}" title="Delete tag">${ICONS.x}</button>
                  ${state.colorPicker && state.colorPicker.idx === i ? renderColorPopoverHtml() : ""}
                </div>`;
                })
                .join("")}
            </div>`
          }
          <button class="bm-add-tagrow-btn" id="add-tagrow-btn">${ICONS.plus} Add tag</button>
        </div>
        <div class="bm-modal-footer">
          <button class="bm-btn bm-btn-ghost bm-btn-sm" id="tag-modal-cancel">Cancel</button>
          <button class="bm-btn bm-btn-primary bm-btn-maroon bm-btn-sm" id="tag-modal-save">Save changes</button>
        </div>
      </div>
    </div>
  `);

  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeTagManager(false);
  });
  overlay.querySelector("#tag-modal-cancel").addEventListener("click", () => closeTagManager(false));
  overlay.querySelector("#tag-modal-save").addEventListener("click", () => closeTagManager(true));
  overlay.querySelector("#add-tagrow-btn").addEventListener("click", addDraftTagRow);
  overlay.querySelectorAll(".bm-tagrow-name").forEach((input) => {
    input.addEventListener("input", (e) => {
      draft[Number(e.target.dataset.idx)].name = e.target.value;
    });
  });
  overlay.querySelectorAll(".bm-tagrow-swatch").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleColorPicker(Number(btn.dataset.idx));
    });
  });
  overlay.querySelectorAll(".bm-shortcut-btn").forEach((btn) => {
    btn.addEventListener("click", () => startRecordingShortcut(Number(btn.dataset.idx)));
  });
  overlay.querySelectorAll(".bm-tagrow-remove").forEach((btn) => {
    btn.addEventListener("click", () => removeDraftTagRow(Number(btn.dataset.idx)));
  });

  if (state.colorPicker) wireColorPopover(overlay);

  return overlay;
}

// Markup for the color picker popover — only rendered under the tag row whose
// swatch is currently toggled open (see renderTagManager).
function renderColorPopoverHtml() {
  const { h, s, v } = state.colorPicker;
  const { r, g, b, hex } = popoverRgbHex();
  const hueColor = `hsl(${h}, 100%, 50%)`;
  return `
    <div class="bm-color-popover" id="color-popover">
      <div class="bm-sv-field" id="sv-field" style="background: linear-gradient(to top, #000, rgba(0,0,0,0)), linear-gradient(to right, #fff, ${hueColor});">
        <div class="bm-sv-handle" id="sv-handle" style="left:${s * 100}%; top:${(1 - v) * 100}%; background:${hex};"></div>
      </div>
      <div class="bm-hue-row">
        <div class="bm-hue-chip" style="background:${hex};"></div>
        <div class="bm-hue-slider" id="hue-slider">
          <div class="bm-hue-handle" id="hue-handle" style="left:${(h / 360) * 100}%;"></div>
        </div>
      </div>
      <div class="bm-rgb-grid">
        <div class="bm-field">
          <label class="bm-field-label">R</label>
          <input class="bm-input" id="rgb-r" type="number" min="0" max="255" value="${r}" />
        </div>
        <div class="bm-field">
          <label class="bm-field-label">G</label>
          <input class="bm-input" id="rgb-g" type="number" min="0" max="255" value="${g}" />
        </div>
        <div class="bm-field">
          <label class="bm-field-label">B</label>
          <input class="bm-input" id="rgb-b" type="number" min="0" max="255" value="${b}" />
        </div>
      </div>
      <div class="bm-picker-footer">
        <span class="bm-hex-readout">${hex}</span>
        <button class="bm-btn bm-btn-ghost bm-btn-sm" id="color-picker-done">Done</button>
      </div>
    </div>
  `;
}

// Derives {r,g,b,hex} from the current state.colorPicker h/s/v.
function popoverRgbHex() {
  const { h, s, v } = state.colorPicker;
  const { r, g, b } = hsvToRgb(h, s, v);
  return { r: Math.round(r), g: Math.round(g), b: Math.round(b), hex: rgbToHex(r, g, b) };
}

// Patches the popover's own DOM (handle positions, hue-dependent gradient, hex
// readout, RGB inputs) and the swatch button back on the tag row — without a
// full render(). A drag can fire many mousemove events per second; re-running
// render() (which rebuilds the whole app, file grid included) on each one would
// be visibly janky, and re-rendering the RGB inputs on every keystroke would
// wipe focus/cursor mid-type. Skips writing into whichever RGB input currently
// has focus so typing in it isn't clobbered by its own change.
function patchColorPopover(overlay, idx) {
  const popover = overlay.querySelector("#color-popover");
  if (!popover) return;
  const { h, s, v } = state.colorPicker;
  const { r, g, b, hex } = popoverRgbHex();

  const svHandle = popover.querySelector("#sv-handle");
  svHandle.style.left = `${s * 100}%`;
  svHandle.style.top = `${(1 - v) * 100}%`;
  svHandle.style.background = hex;
  popover.querySelector("#sv-field").style.background =
    `linear-gradient(to top, #000, rgba(0,0,0,0)), linear-gradient(to right, #fff, hsl(${h}, 100%, 50%))`;
  popover.querySelector("#hue-handle").style.left = `${(h / 360) * 100}%`;
  popover.querySelector(".bm-hue-chip").style.background = hex;
  popover.querySelector(".bm-hex-readout").textContent = hex;

  [
    ["#rgb-r", r],
    ["#rgb-g", g],
    ["#rgb-b", b],
  ].forEach(([sel, value]) => {
    const input = popover.querySelector(sel);
    if (document.activeElement !== input) input.value = value;
  });

  const swatch = overlay.querySelector(`.bm-tagrow-swatch[data-idx="${idx}"]`);
  if (swatch) swatch.style.background = hex;
}

// Anchors the (position: fixed) popover under its tag row's swatch, using the
// swatch's real on-screen position now that the modal is attached to the DOM.
// Clamped so it can't run off the right edge on a narrower window.
function positionColorPopover(overlay) {
  const popover = overlay.querySelector("#color-popover");
  const swatch = overlay.querySelector(`.bm-tagrow-swatch[data-idx="${state.colorPicker.idx}"]`);
  if (!popover || !swatch) return;
  const rect = swatch.getBoundingClientRect();
  const left = Math.max(8, Math.min(rect.left, window.innerWidth - 300 - 8));
  popover.style.top = `${rect.bottom + 6}px`;
  popover.style.left = `${left}px`;
}

// Wires interaction for the popover markup renderColorPopoverHtml() just emitted.
// Called after renderTagManager mounts the modal, only while a picker is open.
function wireColorPopover(overlay) {
  const idx = state.colorPicker.idx;
  const popover = overlay.querySelector("#color-popover");
  if (!popover) return;

  popover.addEventListener("mousedown", (e) => e.stopPropagation());

  function applyHsvFromEvent(ev, rect, axis) {
    if (axis === "sv") {
      state.colorPicker.s = clamp(0, 1, (ev.clientX - rect.left) / rect.width);
      state.colorPicker.v = 1 - clamp(0, 1, (ev.clientY - rect.top) / rect.height);
    } else {
      state.colorPicker.h = clamp(0, 1, (ev.clientX - rect.left) / rect.width) * 360;
    }
    state.tagModalDraft[idx].color = popoverRgbHex().hex;
    patchColorPopover(overlay, idx);
  }

  const svField = popover.querySelector("#sv-field");
  svField.addEventListener("mousedown", (e) => {
    const rect = svField.getBoundingClientRect();
    applyHsvFromEvent(e, rect, "sv");
    beginPointerDrag((ev) => applyHsvFromEvent(ev, rect, "sv"));
  });

  const hueSlider = popover.querySelector("#hue-slider");
  hueSlider.addEventListener("mousedown", (e) => {
    const rect = hueSlider.getBoundingClientRect();
    applyHsvFromEvent(e, rect, "hue");
    beginPointerDrag((ev) => applyHsvFromEvent(ev, rect, "hue"));
  });

  function applyRgbFromInputs() {
    const r = clamp(0, 255, parseInt(popover.querySelector("#rgb-r").value, 10) || 0);
    const g = clamp(0, 255, parseInt(popover.querySelector("#rgb-g").value, 10) || 0);
    const b = clamp(0, 255, parseInt(popover.querySelector("#rgb-b").value, 10) || 0);
    state.tagModalDraft[idx].color = rgbToHex(r, g, b);
    state.colorPicker = { idx, ...rgbToHsv(r, g, b) };
    patchColorPopover(overlay, idx);
  }
  popover.querySelector("#rgb-r").addEventListener("input", applyRgbFromInputs);
  popover.querySelector("#rgb-g").addEventListener("input", applyRgbFromInputs);
  popover.querySelector("#rgb-b").addEventListener("input", applyRgbFromInputs);
  popover.querySelector("#color-picker-done").addEventListener("click", () => closeColorPicker());
}

// ---- About window ----
function openAbout() {
  if (state.tagModalOpen) closeTagManager(false);
  state.aboutOpen = true;
  render();
}

function closeAbout() {
  state.aboutOpen = false;
  render();
}

function renderAbout() {
  const status = updateStatusLabel();
  const overlay = el(`
    <div class="bm-modal-overlay" id="about-overlay">
      <div class="bm-about-modal">
        <div class="bm-about-chrome">
          <span class="bm-about-chrome-title">About ApplicationManager</span>
          <button class="bm-about-close" id="about-close-x">${ICONS.x}</button>
        </div>
        <div class="bm-about-band">
          ${appMark(72, true)}
          <div>
            <div class="bm-about-title">ApplicationManager</div>
            <div class="bm-about-tagline">Anabaptist Brotherhood internal software</div>
            <div class="bm-about-version">Version ${state.appVersion}${status ? ` · ${status}` : ""}</div>
          </div>
        </div>
        <div class="bm-about-body">
          <div class="bm-about-desc">ApplicationManager keeps the Brotherhood's applications and related correspondence in one reviewed archive. It is used by office staff only and is not distributed to members.</div>
          <div>
            <div class="bm-about-credits-label">Credits</div>
            <div class="bm-about-credits-grid">
              <span class="bm-credit-name">Kevin Beachy</span><span class="bm-credit-role">Project lead</span>
              <span class="bm-credit-name">Ethan Zook</span><span class="bm-credit-role">Debugging</span>
              <span class="bm-credit-name">Dominic Yoder</span><span class="bm-credit-role">Debugging</span>
              <span class="bm-credit-name">Claude Code</span><span class="bm-credit-role">Development assistance</span>
              <span class="bm-credit-name">Claude Design</span><span class="bm-credit-role">UI/UX design</span>
            </div>
          </div>
          <div class="bm-about-footer">
            <a href="#" class="bm-about-repo-link" id="about-repo-link">github.com/AB-Kevin/ApplicationManager</a>
            <button class="bm-btn bm-btn-primary bm-btn-sm" id="about-close-btn">Close</button>
          </div>
        </div>
      </div>
    </div>
  `);

  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeAbout();
  });
  overlay.querySelector("#about-close-x").addEventListener("click", closeAbout);
  overlay.querySelector("#about-close-btn").addEventListener("click", closeAbout);
  overlay.querySelector("#about-repo-link").addEventListener("click", (e) => {
    e.preventDefault();
    window.api.openRepo();
  });

  return overlay;
}

// ---- Options (device settings) ----
// Home for per-device settings — right now just the comment name, but a
// natural place to add more later without cluttering the rail footer with a
// growing row of links.
function openSettingsModal() {
  if (state.tagModalOpen) closeTagManager(false);
  if (state.aboutOpen) closeAbout();
  state.settingsModalOpen = true;
  render();
}

function closeSettingsModal() {
  state.settingsModalOpen = false;
  render();
}

const THEME_CHOICES = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

// "system" (the default -- see init()'s getTheme() fallback) has no CSS
// palette of its own -- it maps 1:1 onto plain light or dark, matching the
// OS's own preference. matchMedia's "prefers-color-scheme: dark"
// is the renderer-side read of that OS preference -- see main.js's
// nativeTheme.shouldUseDarkColors for the equivalent used pre-paint, in the
// main process, before this window (and so this API) exists yet.
function resolveTheme(pref) {
  if (pref === "system" || !pref) return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  return pref;
}

// Sets the <html data-theme> attribute the whole stylesheet keys off of (see
// the [data-theme="dark"] block at the top of
// styles.css) — resolved "light" matches no block, which is exactly right
// since :root already *is* the light theme. Takes the raw preference
// (including "system") and resolves it -- state.theme itself keeps the raw
// preference, so the toggle can still show "System" as the active choice
// rather than whichever theme it happened to resolve to.
function applyTheme(pref) {
  document.documentElement.setAttribute("data-theme", resolveTheme(pref));
}

async function setTheme(theme) {
  if (theme === state.theme) return;
  state.theme = theme;
  applyTheme(theme);
  render();
  await window.api.setTheme(theme);
}

function renderSettingsModal() {
  const overlay = el(`
    <div class="bm-modal-overlay" id="settings-modal-overlay">
      <div class="bm-modal bm-settings-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">Options</div>
          <div class="bm-modal-sub">Settings here are stored on this device only, separate from the catalog folder — each computer can have its own.</div>
        </div>
        <div class="bm-modal-body">
          <div class="bm-settings-row">
            <div>
              <div class="bm-settings-row-label">Appearance</div>
              <div class="bm-settings-row-value">Applies immediately on this device.</div>
            </div>
            <div class="bm-theme-toggle" role="group">
              ${THEME_CHOICES.map(
                (t) =>
                  `<button class="bm-theme-toggle-btn ${state.theme === t.value ? "active" : ""}" data-theme-choice="${t.value}">${t.label}</button>`
              ).join("")}
            </div>
          </div>
          <div class="bm-settings-row">
            ${
              state.abAppsName
                ? `<div>
              <div class="bm-settings-row-label">Comment name</div>
              <div class="bm-settings-row-value">${escapeHtml(state.abAppsName)}</div>
              <div class="bm-settings-row-value">From AB Apps. A manager can change it in AB Apps.</div>
            </div>`
                : `<div>
              <div class="bm-settings-row-label">Comment name</div>
              <div class="bm-settings-row-value">${escapeHtml(state.commenterName || "Not set")}</div>
            </div>
            <button class="bm-btn bm-btn-secondary bm-btn-sm" id="settings-change-name-btn">Change</button>`
            }
          </div>
        </div>
        <div class="bm-modal-footer">
          <button class="bm-btn bm-btn-primary bm-btn-maroon bm-btn-sm" id="settings-modal-close">Close</button>
        </div>
      </div>
    </div>
  `);

  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeSettingsModal();
  });
  overlay.querySelector("#settings-modal-close").addEventListener("click", closeSettingsModal);
  overlay.querySelectorAll(".bm-theme-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => setTheme(btn.dataset.themeChoice));
  });
  // Absent while the name comes from AB Apps -- it can't be changed here then.
  overlay.querySelector("#settings-change-name-btn")?.addEventListener("click", () => {
    state.settingsModalOpen = false;
    openCommenterNameModal();
  });

  return overlay;
}

// ---- Gravity Forms API import ----
// Three small modals, opened in sequence the first time a folder connects:
// credentials + form picker (this one) -> field mapping -> (any time after)
// the import picker. All three save into the folder's .api-config.json (see
// main.js), not per-device settings, so every computer pointed at the same
// folder sees the same connection -- that's the whole point of storing it
// there instead of in settings.json alongside commenterName/theme/etc.

async function openApiSetupModal() {
  state.abAppsWebsite = await window.api.getAbAppsWebsite();
  if (state.tagModalOpen) closeTagManager(false);
  if (state.aboutOpen) closeAbout();
  if (state.settingsModalOpen) closeSettingsModal();
  state.apiSetupDraft = {
    siteUrl: state.apiConfig?.siteUrl || "",
    consumerKey: state.apiConfig?.consumerKey || "",
    consumerSecret: state.apiConfig?.consumerSecret || "",
  };
  state.apiSetupStep = "credentials";
  state.apiSetupForms = [];
  state.apiSetupError = null;
  state.apiSetupBusy = false;
  state.apiSetupModalOpen = true;
  render();
}

function closeApiSetupModal() {
  state.apiSetupModalOpen = false;
  state.apiSetupDraft = null;
  render();
}

async function testApiConnection() {
  const { siteUrl, consumerKey, consumerSecret } = state.apiSetupDraft;
  if (!state.abAppsWebsite && (!siteUrl.trim() || !consumerKey.trim() || !consumerSecret.trim())) {
    state.apiSetupError = "Site URL, consumer key, and consumer secret are all required.";
    render();
    return;
  }
  state.apiSetupBusy = true;
  state.apiSetupError = null;
  render();
  try {
    state.apiSetupForms = await window.api.testGfConnection(siteUrl.trim(), consumerKey.trim(), consumerSecret.trim());
    state.apiSetupStep = "pickForm";
  } catch (e) {
    state.apiSetupError = e.message || String(e);
  } finally {
    state.apiSetupBusy = false;
    render();
  }
}

// Picking a form saves the connection immediately (formId included) and
// moves straight into field mapping -- a connection with no mapping yet
// isn't useful on its own, so there's no reason to make this two separate
// steps from the user's point of view. Switching to a *different* form than
// whatever was previously configured resets the mapping/import history,
// since Gravity Forms field ids are specific to one form.
async function pickApiForm(formId) {
  const sameForm = state.apiConfig?.formId === formId;
  // Spreads the previous config first ({} if there wasn't one yet -- a
  // brand-new connection) so anything not explicitly listed below survives
  // every trip back through "Settings" instead of being silently wiped by a
  // config object that only ever named the fields known about when this
  // function was first written.
  const config = {
    ...state.apiConfig,
    siteUrl: state.apiSetupDraft.siteUrl.trim(),
    consumerKey: state.apiSetupDraft.consumerKey.trim(),
    consumerSecret: state.apiSetupDraft.consumerSecret.trim(),
    formId,
    fieldMapping: sameForm ? state.apiConfig.fieldMapping || [] : [],
    recordMapping: sameForm ? state.apiConfig.recordMapping : undefined, // field ids are specific to one form
    importedEntries: sameForm ? state.apiConfig.importedEntries || {} : {},
  };
  state.apiConfig = await window.api.saveApiConfig(state.folder, config);
  closeApiSetupModal();
  await openApiMappingModal();
}

function renderApiSetupModal() {
  const d = state.apiSetupDraft;
  const overlay = el(`
    <div class="bm-modal-overlay" id="api-setup-overlay">
      <div class="bm-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">Connect to the Gravity Forms API</div>
          <div class="bm-modal-sub">${
            state.abAppsWebsite
              ? `Uses the website and key a manager set in AB Apps, <strong>${escapeHtml(state.abAppsWebsite.siteUrl)}</strong>. Which form, and how its fields map, are saved into this folder (a hidden .api-config.json) for every computer pointed at it.`
              : "Saved into this folder (a hidden .api-config.json), so every computer pointed at it picks up the same connection automatically -- not just this device. Anyone with the folder can read the key, so use one with Read permission only."
          }</div>
        </div>
        <div class="bm-modal-body">
          ${
            state.apiSetupStep === "credentials" && state.abAppsWebsite
              ? `<p class="bm-modal-sub">A manager changes the website and key on AB Apps' Mail and website page. Test & Continue to choose the form.</p>
            ${state.apiSetupError ? `<div class="bm-appform-badge">${escapeHtml(state.apiSetupError)}</div>` : ""}`
              : state.apiSetupStep === "credentials"
              ? `
            <div class="bm-field">
              <label class="bm-field-label" for="api-site-url">Site URL</label>
              <input class="bm-input" id="api-site-url" placeholder="https://example.org" value="${escapeHtml(d.siteUrl)}" />
            </div>
            <div class="bm-field">
              <label class="bm-field-label" for="api-consumer-key">Consumer key</label>
              <input class="bm-input" id="api-consumer-key" value="${escapeHtml(d.consumerKey)}" />
            </div>
            <div class="bm-field">
              <label class="bm-field-label" for="api-consumer-secret">Consumer secret</label>
              <input class="bm-input" id="api-consumer-secret" type="password" value="${escapeHtml(d.consumerSecret)}" />
            </div>
            ${state.apiSetupError ? `<div class="bm-appform-badge">${escapeHtml(state.apiSetupError)}</div>` : ""}
          `
              : `
            <div class="bm-field-label">Which form is the Member Application?</div>
            <div class="bm-api-list">
              ${state.apiSetupForms
                .map((f) => `<button class="bm-api-list-row" data-form-id="${f.id}">${escapeHtml(f.title)}</button>`)
                .join("")}
            </div>
          `
          }
        </div>
        <div class="bm-modal-footer">
          <button class="bm-btn bm-btn-secondary bm-btn-sm" id="api-setup-cancel">Cancel</button>
          ${
            state.apiSetupStep === "credentials"
              ? `<button class="bm-btn bm-btn-primary bm-btn-sm" id="api-setup-test" ${state.apiSetupBusy ? "disabled" : ""}>${state.apiSetupBusy ? "Testing…" : "Test & Continue"}</button>`
              : ""
          }
        </div>
      </div>
    </div>
  `);

  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeApiSetupModal();
  });
  overlay.querySelector("#api-setup-cancel").addEventListener("click", closeApiSetupModal);
  if (state.apiSetupStep === "credentials" && state.abAppsWebsite) {
    overlay.querySelector("#api-setup-test").addEventListener("click", testApiConnection);
  } else if (state.apiSetupStep === "credentials") {
    overlay.querySelector("#api-site-url").addEventListener("input", (e) => {
      state.apiSetupDraft.siteUrl = e.target.value;
    });
    overlay.querySelector("#api-consumer-key").addEventListener("input", (e) => {
      state.apiSetupDraft.consumerKey = e.target.value;
    });
    overlay.querySelector("#api-consumer-secret").addEventListener("input", (e) => {
      state.apiSetupDraft.consumerSecret = e.target.value;
    });
    overlay.querySelector("#api-setup-test").addEventListener("click", testApiConnection);
  } else {
    overlay.querySelectorAll(".bm-api-list-row").forEach((btn) => {
      btn.addEventListener("click", () => pickApiForm(btn.dataset.formId));
    });
  }
  return overlay;
}

// The only online answers that need mapping: the ones that fill in the
// record's name (first + last, or one full-name field), member ID, and
// member start date. Everything else the applicant answered is in the
// imported PDF, straight off the form (see application-pdf.js). Also where
// imported applications' plan is chosen — only one plan takes applications
// online.
const MAPPED_RECORD_FIELDS = [
  { key: "firstName", label: "First name", hint: "Or the whole name, if the form asks for it in one field" },
  { key: "lastName", label: "Last name" },
  { key: "memberId", label: "Member ID" },
  { key: "startDate", label: "Member start date" },
];

async function openApiMappingModal() {
  if (state.tagModalOpen) closeTagManager(false);
  if (state.aboutOpen) closeAbout();
  if (state.settingsModalOpen) closeSettingsModal();
  const mapping = (await window.api.getRecordMapping(state.folder)) || {};
  state.apiMappingDraft = {
    firstName: mapping.firstName || "",
    lastName: mapping.lastName || "",
    memberId: mapping.memberId || "",
    startDate: mapping.startDate || "",
    plan: state.apiConfig.plan !== undefined ? state.apiConfig.plan : state.plans[0] || "",
  };
  state.apiMappingModalOpen = true;
  state.apiMappingBusy = true;
  state.apiMappingError = null;
  state.apiMappingFields = [];
  render();
  try {
    const { siteUrl, consumerKey, consumerSecret, formId } = state.apiConfig;
    state.apiMappingFields = await window.api.getGfFormFields(siteUrl, consumerKey, consumerSecret, formId);
  } catch (e) {
    state.apiMappingError = e.message || String(e);
  } finally {
    state.apiMappingBusy = false;
    render();
  }
}

function closeApiMappingModal() {
  state.apiMappingModalOpen = false;
  state.apiMappingDraft = null;
  render();
}

// Saves the mapping, then fills in any already-imported application that's
// missing one of the mapped values (see main.js's apply-mapping-to-imported
// — it never overwrites anything already there).
async function saveApiMapping() {
  const { plan, ...recordMapping } = state.apiMappingDraft;
  state.apiMappingBusy = true;
  render();
  try {
    state.apiConfig = await window.api.saveApiConfig(state.folder, { ...state.apiConfig, recordMapping, plan });
  } catch (e) {
    state.apiMappingError = e.message || String(e);
    state.apiMappingBusy = false;
    render();
    return;
  }
  closeApiMappingModal();
  if (Object.keys(state.apiConfig.importedEntries || {}).length === 0) return;
  try {
    const { updated } = await window.api.applyMappingToImported(state.folder);
    if (updated > 0) {
      await refreshFiles();
      alert(`Filled in the name, member ID, start date, or plan on ${updated} already-imported application${updated === 1 ? "" : "s"}. Nothing that was already filled in was changed.`);
    }
  } catch (e) {
    alert(`The mapping was saved, but already-imported applications couldn't be updated:\n${e.message || e}`);
  }
}

function renderApiMappingModal() {
  const d = state.apiMappingDraft;
  const fields = state.apiMappingFields;
  const fieldOptions = (selected) => {
    const known = fields.some((f) => f.gfFieldId === selected);
    return `
      <option value="" ${selected ? "" : "selected"}>Not mapped</option>
      ${selected && !known ? `<option value="${escapeAttr(selected)}" selected>Field ${escapeHtml(selected)} (no longer on the form)</option>` : ""}
      ${fields.map((f) => `<option value="${escapeAttr(f.gfFieldId)}" ${f.gfFieldId === selected ? "selected" : ""}>${escapeHtml(f.label)}</option>`).join("")}`;
  };
  const overlay = el(`
    <div class="bm-modal-overlay" id="api-mapping-overlay">
      <div class="bm-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">Online application mapping</div>
          <div class="bm-modal-sub">Which answers on the online form fill in each imported application's name, member ID, and start date. Every other answer is in the imported PDF as submitted.</div>
        </div>
        <div class="bm-modal-body">
          ${
            state.apiMappingError
              ? `<div class="bm-appform-badge">${escapeHtml(state.apiMappingError)}</div>`
              : state.apiMappingBusy && fields.length === 0
                ? `<div class="bm-tag-hint">Loading the form's fields…</div>`
                : `<div class="bm-mapping-grid">
                    ${MAPPED_RECORD_FIELDS.map(
                      (m) => `
                      <div class="bm-field">
                        <label class="bm-field-label" for="map-${m.key}">${m.label}</label>
                        <select class="bm-select" id="map-${m.key}" data-map-key="${m.key}">${fieldOptions(d[m.key])}</select>
                        ${m.hint ? `<div class="bm-field-hint">${m.hint}</div>` : ""}
                      </div>`
                    ).join("")}
                    <div class="bm-field">
                      <label class="bm-field-label" for="map-plan">File imported applications under</label>
                      <select class="bm-select" id="map-plan">${planOptionsHtml(d.plan)}</select>
                    </div>
                  </div>`
          }
        </div>
        <div class="bm-modal-footer">
          <button class="bm-btn bm-btn-secondary bm-btn-sm" id="api-mapping-cancel">Cancel</button>
          <button class="bm-btn bm-btn-primary bm-btn-sm" id="api-mapping-save" ${state.apiMappingBusy ? "disabled" : ""}>Save mapping</button>
        </div>
      </div>
    </div>
  `);
  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeApiMappingModal();
  });
  overlay.querySelector("#api-mapping-cancel").addEventListener("click", closeApiMappingModal);
  overlay.querySelector("#api-mapping-save").addEventListener("click", saveApiMapping);
  overlay.querySelectorAll("[data-map-key]").forEach((sel) => {
    sel.addEventListener("change", () => (state.apiMappingDraft[sel.dataset.mapKey] = sel.value));
  });
  overlay.querySelector("#map-plan")?.addEventListener("change", (e) => (state.apiMappingDraft.plan = e.target.value));
  return overlay;
}

// ---- Plans ----
// The rail's Plans > Manage: add a plan, remove one nothing uses any more,
// and the one-time import of the old Member Tracker spreadsheet. The list
// lives in the folder's .plans.json (see main.js's readPlans); which plan
// an application belongs to is its own record's `plan`.

function openPlansModal() {
  if (state.tagModalOpen) closeTagManager(false);
  if (state.aboutOpen) closeAbout();
  if (state.settingsModalOpen) closeSettingsModal();
  state.plansDraft = [...state.plans];
  state.plansNewName = "";
  state.plansModalOpen = true;
  render();
}

function closePlansModal() {
  state.plansModalOpen = false;
  state.plansDraft = null;
  render();
}

function addDraftPlan() {
  const name = state.plansNewName.trim();
  if (!name) return;
  if (state.plansDraft.some((p) => p.toLowerCase() === name.toLowerCase())) {
    alert(`There's already a plan named "${name}".`);
    return;
  }
  state.plansDraft.push(name);
  state.plansNewName = "";
  render();
  document.getElementById("plans-new-name")?.focus();
}

async function savePlansDraft() {
  const prev = [...state.plans];
  const next = [...state.plansDraft];
  closePlansModal();
  if (JSON.stringify(prev) === JSON.stringify(next)) return;
  state.plans = await window.api.savePlans(state.folder, next);
  if (state.activePlan && !state.plans.includes(state.activePlan) && planRecords(state.activePlan).length === 0) state.activePlan = null;
  pushUndo("Edit plans", () => window.api.savePlans(state.folder, prev));
}

async function importTrackerSpreadsheet() {
  if (state.plansModalOpen) closePlansModal();
  let result;
  try {
    result = await window.api.importTrackerXlsx(state.folder);
  } catch (e) {
    alert(`Couldn't import that spreadsheet:\n${e.message || e}`);
    return;
  }
  if (!result) return; // picker canceled
  await refreshFiles();
  if (result.addedIds.length > 0) {
    pushUndo(`Import ${result.addedIds.length} rows from ${result.file}`, () =>
      Promise.all(result.addedIds.map((id) => window.api.deleteRecord(state.folder, id)))
    );
  }
  const lines = result.perPlan.map(
    (p) => `• ${p.plan}: ${p.added} added${p.duplicates ? `, ${p.duplicates} already here (skipped)` : ""}`
  );
  if (result.perPlan.length === 0) lines.push("No member sheets were found — the workbook needs a sheet with a Name column.");
  if (result.futureDated > 0) {
    lines.push(
      "",
      `${result.futureDated} row${result.futureDated === 1 ? " had" : "s had"} an entry date in the future — taken to be the member start date, with the entry date set to today.`
    );
  }
  alert(`Imported ${result.file}:\n\n${lines.join("\n")}`);
}

function renderPlansModal() {
  const draft = state.plansDraft;
  const counts = new Map(draft.map((p) => [p, planRecords(p).length]));
  const overlay = el(`
    <div class="bm-modal-overlay" id="plans-modal-overlay">
      <div class="bm-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">Plans</div>
          <div class="bm-modal-sub">The plans an application can be filed under. Saved into this folder, so every computer pointed at it sees the same list.</div>
        </div>
        <div class="bm-modal-body">
          <div class="bm-plan-list">
            ${draft
              .map((p, i) => {
                const n = counts.get(p) || 0;
                return `
              <div class="bm-plan-row">
                <span class="bm-plan-row-name">${escapeHtml(p)}</span>
                <span class="bm-plan-row-count">${n} application${n === 1 ? "" : "s"}</span>
                <button class="bm-icon-btn" data-remove-plan="${i}" ${n > 0 ? "disabled" : ""} title="${n > 0 ? "Only a plan no application uses can be removed" : "Remove this plan"}">${ICONS.x}</button>
              </div>`;
              })
              .join("")}
          </div>
          <div class="bm-field-row bm-plan-add-row">
            <input class="bm-input" id="plans-new-name" placeholder="New plan name" value="${escapeAttr(state.plansNewName)}" />
            <button class="bm-btn bm-btn-secondary bm-btn-sm" id="plans-add-btn">${ICONS.plus} Add plan</button>
          </div>
          <div class="bm-plan-import">
            <div class="bm-section-label">Old tracker spreadsheet</div>
            <div class="bm-tag-hint">Brings each "&lt;Plan&gt; Members" sheet of the old Member Tracker workbook in as tracker rows (with no file attached). Rows already here are skipped, so it's safe to run again.</div>
            <button class="bm-btn bm-btn-secondary bm-btn-sm" id="plans-import-xlsx">${ICONS.upload} Import spreadsheet…</button>
          </div>
        </div>
        <div class="bm-modal-footer">
          <button class="bm-btn bm-btn-secondary bm-btn-sm" id="plans-cancel">Cancel</button>
          <button class="bm-btn bm-btn-primary bm-btn-sm" id="plans-save">Save</button>
        </div>
      </div>
    </div>
  `);
  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closePlansModal();
  });
  overlay.querySelector("#plans-cancel").addEventListener("click", closePlansModal);
  overlay.querySelector("#plans-save").addEventListener("click", savePlansDraft);
  overlay.querySelector("#plans-import-xlsx").addEventListener("click", importTrackerSpreadsheet);
  const input = overlay.querySelector("#plans-new-name");
  input.addEventListener("input", () => (state.plansNewName = input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addDraftPlan();
  });
  overlay.querySelector("#plans-add-btn").addEventListener("click", addDraftPlan);
  overlay.querySelectorAll("[data-remove-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.plansDraft.splice(Number(btn.dataset.removePlan), 1);
      render();
    });
  });
  return overlay;
}

async function openApiImportModal() {
  state.apiImportModalOpen = true;
  state.apiImportBusy = true;
  state.apiImportError = null;
  state.apiImportEntries = [];
  state.apiImportSelected = new Set();
  render();
  try {
    const result = await window.api.listGfEntries(state.folder);
    state.apiImportTotalFetched = result.totalFetched;
    state.apiImportEntries = result.entries;
  } catch (e) {
    state.apiImportError = e.message || String(e);
  } finally {
    state.apiImportBusy = false;
    render();
  }
}

function closeApiImportModal() {
  state.apiImportModalOpen = false;
  render();
}

function toggleApiImportSelected(id) {
  if (state.apiImportSelected.has(id)) state.apiImportSelected.delete(id);
  else state.apiImportSelected.add(id);
  render();
}

async function runApiImport() {
  if (state.apiImportSelected.size === 0) return;
  state.apiImportBusy = true;
  render();
  try {
    const result = await window.api.importGfEntries(state.folder, [...state.apiImportSelected]);
    if (result.errors.length > 0) {
      alert(
        `Imported ${result.imported.length}, but ${result.errors.length} failed:\n` +
          result.errors.map((e) => `#${e.id}: ${e.error}`).join("\n")
      );
    }
    // The import records each entry's imported file (importedEntries) --
    // pick that back up.
    state.apiConfig = await window.api.getApiConfig(state.folder);
    closeApiImportModal();
    await refreshFiles();
  } catch (e) {
    state.apiImportError = e.message || String(e);
    state.apiImportBusy = false;
    render();
  }
}

// Each waiting submission that shares a first and last name with an
// application already here -- one typed in by hand from paper, say -- or
// with another waiting submission: entry id -> what it matches.
function apiImportDuplicates() {
  const entries = state.apiImportEntries.map((e) => ({ entry: e }));
  const found = findPossibleDuplicates([...allRows(), ...entries], (item) => (item.entry ? item.entry.name : item.record.name));
  const byId = new Map();
  for (const item of entries) {
    const others = found.get(item);
    if (!others) continue;
    byId.set(
      item.entry.id,
      others.map((o) => (o.entry ? `${o.entry.name} (another submission waiting here, #${o.entry.id})` : describeDuplicateRow(o)))
    );
  }
  return byId;
}

function renderApiImportModal() {
  const duplicates = apiImportDuplicates();
  const overlay = el(`
    <div class="bm-modal-overlay" id="api-import-overlay">
      <div class="bm-modal bm-api-import-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">Import by hand</div>
          <div class="bm-modal-sub">
            ${
              state.apiImportBusy
                ? "Checking for new submissions…"
                : `${state.apiImportTotalFetched} submission${state.apiImportTotalFetched === 1 ? "" : "s"} on the form, ${state.apiImportEntries.length} not yet imported.`
            }
          </div>
        </div>
        <div class="bm-modal-body">
          ${
            state.apiImportError
              ? `<div class="bm-appform-badge">${escapeHtml(state.apiImportError)}</div>`
              : state.apiImportEntries.length === 0 && !state.apiImportBusy
                ? `<div class="bm-tag-hint">Nothing new to import.</div>`
                : `<div class="bm-api-import-list">
                    ${state.apiImportEntries
                      .map(
                        (e) => `
                      <label class="bm-checkbox-label bm-api-import-row">
                        <input type="checkbox" data-entry-id="${e.id}" ${state.apiImportSelected.has(e.id) ? "checked" : ""} />
                        <span class="bm-api-import-name">
                          ${escapeHtml(e.name || `Entry #${e.id}`)}
                          ${
                            duplicates.has(e.id)
                              ? `<span class="bm-dup-note bm-dup-note--inline">${ICONS.alert}<span><strong>Possible duplicate</strong> of ${duplicates
                                  .get(e.id)
                                  .map(escapeHtml)
                                  .join("; ")}</span></span>`
                              : ""
                          }
                        </span>
                        <span class="bm-api-import-date">${escapeHtml(e.date || "")}</span>
                      </label>`
                      )
                      .join("")}
                  </div>`
          }
        </div>
        <div class="bm-modal-footer">
          <button class="bm-btn bm-btn-secondary bm-btn-sm" id="api-import-cancel">Cancel</button>
          <button class="bm-btn bm-btn-primary bm-btn-sm" id="api-import-run" ${
            state.apiImportBusy || state.apiImportSelected.size === 0 ? "disabled" : ""
          }>Import selected (${state.apiImportSelected.size})</button>
        </div>
      </div>
    </div>
  `);

  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeApiImportModal();
  });
  overlay.querySelector("#api-import-cancel").addEventListener("click", closeApiImportModal);
  overlay.querySelectorAll("[data-entry-id]").forEach((cb) => {
    cb.addEventListener("change", () => toggleApiImportSelected(cb.dataset.entryId));
  });
  const runBtn = overlay.querySelector("#api-import-run");
  if (runBtn) runBtn.addEventListener("click", runApiImport);
  return overlay;
}

// ---- The daily import ----
// See daily-import.js for how it works. This computer runs it only while
// it's the one ticked in Online Applications > Settings; main.js does the
// checking and importing, and this side asks for a run after every refresh
// and shows how it's going.

let dailyImportInFlight = false;

async function maybeRunDailyImport(force = false) {
  const folder = state.folder;
  if (!folder || dailyImportInFlight) return;
  if (!force && !dailyImportDue(state.apiConfig?.dailyImport, state.computerName, Date.now())) return;
  dailyImportInFlight = true;
  state.dailyImportBusy = true;
  if (state.apiHubOpen) render();
  let result;
  try {
    result = await window.api.runDailyImport(folder, force);
  } catch (e) {
    result = { ran: true, imported: 0, error: e.message || String(e) };
  } finally {
    dailyImportInFlight = false;
    state.dailyImportBusy = false;
  }
  if (state.folder !== folder) return;
  state.apiConfig = await window.api.getApiConfig(folder);
  if (result.imported > 0) {
    state.dailyImportNotice = `The daily import brought in ${result.imported} new online application${result.imported === 1 ? "" : "s"}. They're in the Inbox.`;
    await refreshFiles(true);
    // Flagged once they're loaded -- the same check as everywhere else.
    const flagged = (result.importedPaths || []).filter((p) => duplicatesOfRow({ key: `f:${p}` }).length > 0).length;
    if (flagged > 0) {
      state.dailyImportNotice += ` ${flagged === result.imported ? (flagged === 1 ? "It" : "All of them") : flagged} ${
        flagged === 1 ? "has" : "have"
      } the same first and last name as another application -- look for the Possible duplicate flag in the Inbox.`;
      render();
    }
  } else {
    render();
  }
}

function formatWhen(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

// "Mary Martin's computer (DESKTOP-8F3K2L)", or just the computer's name.
function dailyImportWho(daily) {
  if (!daily?.computer) return "";
  if (daily.computer === state.computerName) return `this computer (${daily.computer})`;
  return daily.person ? `${daily.person}'s computer (${daily.computer})` : daily.computer;
}

// Up to two strips under the header: a warning from dailyImportWarning
// (nobody runs the daily import, it's failing here, or nothing has been
// checked for two days), and a dismissible note after this computer's daily
// import brought something in.
function renderDailyImportBanners() {
  if (!state.folder || !state.apiConfig?.formId) return null;
  const daily = state.apiConfig.dailyImport;
  const warning = dailyImportWarning(daily, state.computerName, Date.now());
  let warningText = "";
  if (warning?.kind === "unassigned") {
    warningText = "No computer is set to import online applications each day.";
  } else if (warning?.kind === "failing") {
    warningText = `The daily import couldn't finish its last check (${formatWhen(warning.at)}): ${warning.message}`;
  } else if (warning?.kind === "late") {
    warningText =
      `Online applications haven't been checked ${warning.lastCheckAt ? `since ${formatWhen(warning.lastCheckAt)}` : "yet"}. ` +
      `The daily import runs on ${dailyImportWho(daily)}, which may be off or not running ApplicationManager.` +
      (warning.message ? ` Its last error: ${warning.message}` : "");
  }
  if (!warningText && !state.dailyImportNotice) return null;
  const wrap = el(`
    <div class="bm-banners">
      ${
        warningText
          ? `<div class="bm-banner bm-banner-warning" role="status">
              <span class="bm-banner-text">${escapeHtml(warningText)}</span>
              <button class="bm-btn bm-btn-secondary bm-btn-sm" id="banner-api-hub">Online application settings</button>
            </div>`
          : ""
      }
      ${
        state.dailyImportNotice
          ? `<div class="bm-banner bm-banner-info" role="status">
              <span class="bm-banner-text">${escapeHtml(state.dailyImportNotice)}</span>
              <button class="bm-icon-btn" id="banner-dismiss-notice" title="Dismiss">${ICONS.x}</button>
            </div>`
          : ""
      }
    </div>
  `);
  wrap.querySelector("#banner-api-hub")?.addEventListener("click", openApiHub);
  wrap.querySelector("#banner-dismiss-notice")?.addEventListener("click", () => {
    state.dailyImportNotice = null;
    render();
  });
  return wrap;
}

// ---- Online Applications > Settings ----
// One place for the daily import, importing by hand (kept out of the rail
// so it isn't clicked by accident -- the daily import is the usual way in),
// and the existing mapping and connection modals.

async function openApiHub() {
  if (state.tagModalOpen) closeTagManager(false);
  if (state.aboutOpen) closeAbout();
  if (state.settingsModalOpen) closeSettingsModal();
  state.apiHubOpen = true;
  render();
  // Whatever another computer's daily import has done since the last refresh.
  state.apiConfig = await window.api.getApiConfig(state.folder);
  render();
}

function closeApiHub() {
  state.apiHubOpen = false;
  render();
}

async function setDailyImportHere(on) {
  const daily = state.apiConfig?.dailyImport || {};
  if (on && daily.computer && daily.computer !== state.computerName) {
    if (!confirm(`The daily import runs on ${dailyImportWho(daily)}. Move it to this computer? That computer will stop running it.`)) return render();
  }
  if (!on && !confirm("Stop running the daily import on this computer? Until another computer is set to run it, online applications will only come in when someone imports them by hand.")) {
    return render();
  }
  try {
    state.apiConfig = await window.api.setDailyImportHere(state.folder, on);
  } catch (e) {
    alert(`Couldn't change the daily import:\n${e.message || e}`);
  }
  render();
  if (on) maybeRunDailyImport();
}

function renderApiHubModal() {
  const daily = state.apiConfig?.dailyImport || {};
  const here = !!daily.computer && daily.computer === state.computerName;
  const status = [];
  status.push(daily.computer ? `Runs on ${escapeHtml(dailyImportWho(daily))}.` : "No computer runs it.");
  if (state.dailyImportBusy) status.push("Checking the website now…");
  else if (daily.lastAutoCheckAt) {
    const n = daily.lastImported || 0;
    status.push(`Last checked ${escapeHtml(formatWhen(daily.lastAutoCheckAt))}, and imported ${n} application${n === 1 ? "" : "s"}.`);
  } else if (daily.computer) status.push("It hasn't checked yet.");
  if (daily.since) status.push(`It imports submissions from ${escapeHtml(formatWhen(daily.since))} on. Older ones can be imported by hand.`);
  const overlay = el(`
    <div class="bm-modal-overlay" id="api-hub-overlay">
      <div class="bm-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">Online applications</div>
          <div class="bm-modal-sub">Submissions to the Member Application form on the website come in as applications in the Inbox.</div>
        </div>
        <div class="bm-modal-body">
          <div class="bm-hub-section">
            <div class="bm-section-label">Daily import</div>
            <div class="bm-tag-hint">${status.join(" ")}</div>
            ${daily.lastError ? `<div class="bm-hub-error">Last check failed (${escapeHtml(formatWhen(daily.lastError.at))}): ${escapeHtml(daily.lastError.message)}</div>` : ""}
            <label class="bm-checkbox-label">
              <input type="checkbox" id="hub-daily-here" ${here ? "checked" : ""} ${state.dailyImportBusy ? "disabled" : ""} />
              Run the daily import on this computer
            </label>
            <div class="bm-tag-hint">Once a day, while ApplicationManager is open here, it checks the website and imports every new submission. Only one computer runs it, so ticking this moves it here.</div>
            ${here ? `<button class="bm-btn bm-btn-secondary bm-btn-sm" id="hub-check-now" ${state.dailyImportBusy ? "disabled" : ""}>${state.dailyImportBusy ? "Checking…" : "Check now"}</button>` : ""}
          </div>
          <div class="bm-hub-section">
            <div class="bm-section-label">Import by hand</div>
            <div class="bm-tag-hint">For when the daily import's computer is off for a while, or to bring back an application that was deleted. It lists the submissions that aren't here, and you choose which to import.</div>
            <button class="bm-btn bm-btn-secondary bm-btn-sm" id="hub-import">${ICONS.download} Import by hand…</button>
          </div>
          <div class="bm-hub-section">
            <div class="bm-section-label">Setup</div>
            <div class="bm-hub-buttons">
              <button class="bm-btn bm-btn-secondary bm-btn-sm" id="hub-mapping" title="Which online fields fill in the name, member ID, and start date, and which plan imports go to">Field mapping…</button>
              <button class="bm-btn bm-btn-secondary bm-btn-sm" id="hub-connection" title="The website and which form">Connection…</button>
            </div>
          </div>
        </div>
        <div class="bm-modal-footer">
          <button class="bm-btn bm-btn-primary bm-btn-maroon bm-btn-sm" id="hub-close">Close</button>
        </div>
      </div>
    </div>
  `);
  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeApiHub();
  });
  overlay.querySelector("#hub-close").addEventListener("click", closeApiHub);
  overlay.querySelector("#hub-daily-here").addEventListener("change", (e) => setDailyImportHere(e.target.checked));
  overlay.querySelector("#hub-check-now")?.addEventListener("click", () => maybeRunDailyImport(true));
  overlay.querySelector("#hub-import").addEventListener("click", () => {
    state.apiHubOpen = false;
    openApiImportModal();
  });
  overlay.querySelector("#hub-mapping").addEventListener("click", () => {
    state.apiHubOpen = false;
    openApiMappingModal();
  });
  overlay.querySelector("#hub-connection").addEventListener("click", () => {
    state.apiHubOpen = false;
    openApiSetupModal();
  });
  return overlay;
}

// ---- Commenting name ----
// Per-device name (see main.js's settings.json) that commentAttributionLine
// signs onto every new comment. Shown unskippably on first launch — there's
// no Cancel/✕/backdrop-close/Escape until a name has actually been saved —
// and reopenable any time after that from the Options dialog to change it.
// Both are skipped while someone's signed in to AB Apps, whose name takes
// over (see main.js's readAbAppsName) without ever replacing commenterName.
function commentSignerName() {
  return state.abAppsName || state.commenterName;
}

// Pushed from main.js whenever AB Apps signs someone in or out (or renames
// them) while the app is open. Signing in closes the name prompt — it's moot
// now; signing out with no device name to fall back on reopens it, just like
// first launch. Opened directly rather than via openCommenterNameModal so it
// stacks over (instead of discarding) anything else that's open.
function setAbAppsName(name) {
  state.abAppsName = name || "";
  if (state.abAppsName) state.commenterModalOpen = false;
  else if (!state.commenterName && !state.commenterModalOpen) {
    state.commenterNameDraft = "";
    state.commenterModalOpen = true;
  }
  render();
}

function openCommenterNameModal() {
  if (state.tagModalOpen) closeTagManager(false);
  if (state.aboutOpen) closeAbout();
  if (state.settingsModalOpen) closeSettingsModal();
  state.commenterNameDraft = state.commenterName;
  state.commenterModalOpen = true;
  render();
}

function closeCommenterNameModal() {
  if (!state.commenterName) return; // first-run prompt — must save a name to leave
  state.commenterModalOpen = false;
  render();
}

async function saveCommenterName(name) {
  const trimmed = (name || "").trim();
  if (!trimmed) return;
  state.commenterName = trimmed;
  state.commenterModalOpen = false;
  render();
  await window.api.setCommenterName(trimmed);
}

function renderCommenterNameModal() {
  const isFirstRun = !state.commenterName;
  const overlay = el(`
    <div class="bm-modal-overlay" id="commenter-modal-overlay">
      <div class="bm-modal bm-commenter-modal">
        <div class="bm-modal-header">
          <div class="bm-modal-title">${isFirstRun ? "What's your name?" : "Your name for comments"}</div>
          <div class="bm-modal-sub">Comments are automatically signed with this name and the date and time, so it's stored on this device only — each computer can have its own.</div>
        </div>
        <div class="bm-modal-body">
          <input class="bm-input" id="commenter-name-input" placeholder="e.g. Kevin Beachy" value="${state.commenterNameDraft.replace(/"/g, "&quot;")}" />
        </div>
        <div class="bm-modal-footer">
          ${isFirstRun ? "" : `<button class="bm-btn bm-btn-ghost bm-btn-sm" id="commenter-modal-cancel">Cancel</button>`}
          <button class="bm-btn bm-btn-primary bm-btn-maroon bm-btn-sm" id="commenter-modal-save" disabled>Save</button>
        </div>
      </div>
    </div>
  `);

  const input = overlay.querySelector("#commenter-name-input");
  const saveBtn = overlay.querySelector("#commenter-modal-save");
  saveBtn.disabled = !input.value.trim();
  input.addEventListener("input", () => {
    saveBtn.disabled = !input.value.trim();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !saveBtn.disabled) saveCommenterName(input.value);
  });
  overlay.addEventListener("mousedown", (e) => {
    if (e.target === overlay) closeCommenterNameModal();
  });
  const cancelBtn = overlay.querySelector("#commenter-modal-cancel");
  if (cancelBtn) cancelBtn.addEventListener("click", closeCommenterNameModal);
  saveBtn.addEventListener("click", () => saveCommenterName(input.value));
  setTimeout(() => {
    input.focus();
    input.select();
  }, 0);

  return overlay;
}

// On launch, silently try to reopen whatever folder was open last time. Falls
// back to the normal empty state if there's no remembered folder, or listing it
// fails (e.g. it was deleted or a removable drive is unplugged).
(async function init() {
  // Applied before the first render (and before any other await) so the
  // loading screen itself paints in the right theme instead of flashing
  // light-then-switching.
  state.theme = (await window.api.getTheme()) || "system";
  applyTheme(state.theme);
  // Keeps "System" in sync with the OS while the app stays open, not just at
  // launch -- e.g. macOS switching to Dark Mode at sunset. Guarded so it
  // never overrides an explicit Light/Dark choice.
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (state.theme === "system") applyTheme(state.theme);
  });
  render(); // paint the loading screen immediately, before any of the awaits below
  state.appVersion = await window.api.getAppVersion();
  state.computerName = await window.api.getComputerName();
  state.commenterName = (await window.api.getCommenterName()) || "";
  state.commenterNameDraft = state.commenterName;
  state.abAppsName = (await window.api.getAbAppsName()) || "";
  if (!commentSignerName()) state.commenterModalOpen = true;
  window.api.onAbAppsName((name) => setAbAppsName(name));
  window.api.onUpdateStatus((status) => setUpdateStatus(status));
  checkForUpdates(); // not awaited — a startup check shouldn't hold up opening the last folder

  state.abAppsFolder = await window.api.getAbAppsFolder();
  const lastFolder = await window.api.getLastFolder();
  if (lastFolder) {
    try {
      await openFolder(lastFolder, true);
    } catch {
      state.folder = null;
    }
  }
  state.loadingInitial = false;
  render();
})();
