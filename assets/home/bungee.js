const root = document.documentElement;
const brand = document.querySelector('.hero-composition');
const story = document.querySelector('.echo-story');
const stage = document.querySelector('.echo-stage');
const stack = document.querySelector('.remember-stack');
const editor = document.querySelector('.echo-editor');
const typedWords = document.querySelector('.typed-words');
const targetWords = document.querySelector('.native-word-anchor');
const saveButton = document.querySelector('.example-save');
const saveLabel = document.querySelector('.save-label');
const result = document.querySelector('.echo-result');
const status = document.querySelector('.save-status');
const example = Array.from(typedWords.textContent);
const saveCopy = {
  idle: saveLabel.dataset.save || 'Save',
  saving: saveLabel.dataset.saving || 'Saving…',
  saved: saveLabel.dataset.saved || 'Saved',
  announcement: status.dataset.savedAnnouncement || 'Example saved. The same words are now a notification, with their written date.'
};
// The homepage story follows scrolling by default; no playback step is required.
// Retain the explicit static-view option without changing the default experience.
const motionRequested = new URLSearchParams(location.search).get('motion') !== 'reduced';
const clamp = value => Math.max(0, Math.min(1, value));
const smooth = value => value * value * (3 - 2 * value);
const settle = value => 1 - Math.pow(1 - value, 4);
// Only the viewport height and following-section clearance affect the page.
// Keep per-frame properties inside the story and skip unchanged writes.
const set = (name, value) => {
  const surface = name === '--entry-height' || name === '--scene-clearance' ? root : story;
  if (surface.style.getPropertyValue(name) !== value) surface.style.setProperty(name, value);
};
let entryWidth = window.innerWidth;
let entryHeight = window.innerHeight;
let enabled = false;
let frame = 0;
let lastCharacterCount = -1;
let manual = null;
let wordJourney = { x: 0, y: 0, scale: 1 };
let storyTop = 0;
let brandBottom = 0;

function configureStory() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  manual = null;
  ['--word-x', '--word-y', '--word-scale', '--bridge-opacity', '--editor-enter',
    '--editor-chrome', '--result-opacity', '--native-copy-opacity', '--reason-opacity'].forEach(name => story.style.removeProperty(name));
  set('--entry-height', `${entryHeight}px`);
  typedWords.textContent = example.join('');
  lastCharacterCount = example.length;
  editor.inert = false;
  result.removeAttribute('aria-hidden');
  status.textContent = '';
  const fitsViewport = entryHeight >= 580;
  enabled = motionRequested && fitsViewport;
  root.classList.toggle('scroll-story-ready', enabled);
  if (enabled) {
    if (stack.offsetHeight + 96 > entryHeight) {
      enabled = false;
      root.classList.remove('scroll-story-ready');
    }
  }
  root.dataset.motion = enabled ? 'centered-morph' : 'natural-flow';
  if (!enabled) {
    root.dataset.scene = 'complete';
    if (document.activeElement === saveButton) result.focus({ preventScroll: true });
    return;
  }
  const source = typedWords.getBoundingClientRect();
  const target = targetWords.getBoundingClientRect();
  const stackBounds = stack.getBoundingClientRect();
  const stageBounds = stage.getBoundingClientRect();
  const scrollY = window.scrollY;
  storyTop = story.getBoundingClientRect().top + scrollY;
  brandBottom = brand.getBoundingClientRect().bottom + scrollY;
  wordJourney = {
    x: target.left - source.left,
    y: target.top - source.top,
    scale: parseFloat(getComputedStyle(targetWords).fontSize) / parseFloat(getComputedStyle(typedWords).fontSize)
  };
  // Natural-flow separation: the next image reaches the viewport only after
  // the centered composition's last line has cleared. There is no opacity gate.
  set('--scene-clearance', `${Math.ceil(stackBounds.bottom - stageBounds.top) + 24}px`);
  updateStory();
}

function updateStory() {
  frame = 0;
  if (!enabled) return;
  // These document positions only change when configureStory handles resize.
  // Reading scrollY avoids a layout read after the preceding frame's writes.
  const scrollY = window.scrollY;
  const progress = (scrollY - storyTop) / entryHeight;
  const brandGone = scrollY >= brandBottom;
  if (manual && progress < manual.startProgress - .1) {
    manual = null;
    status.textContent = '';
  }
  const manualProgress = manual ? clamp((performance.now() - manual.startedAt) / 850) : 0;
  const phase = progress + (manual ? manual.boost * smooth(manualProgress) : 0);
  const typing = clamp((phase + .65) / .85);
  const characters = Math.floor(typing * example.length);
  if (characters !== lastCharacterCount) {
    typedWords.textContent = example.slice(0, characters).join('');
    lastCharacterCount = characters;
  }
  const morph = brandGone ? clamp((phase - .42) / .63) : 0;
  const travel = smooth(morph);
  const handoff = smooth(clamp((morph - .82) / .18));
  // Resolve the native frame only after the moving words clear the icon/date.
  const material = settle(clamp((morph - .74) / .26));
  const reason = smooth(clamp((phase - 1.25) / .4));
  const ready = progress >= .2 && phase < .32 && brandGone && !manual;
  const saveHadFocus = document.activeElement === saveButton;
  saveButton.disabled = !ready && !saveHadFocus;
  saveButton.setAttribute('aria-disabled', String(!ready));
  set('--editor-enter', String(settle(clamp((progress + .85) / .2))));
  set('--editor-chrome', String(1 - settle(clamp((phase - .4) / .18))));
  set('--caret-opacity', String(phase >= .32 || manual ? 0 : 1));
  set('--save-scale', String(1 - .05 * Math.sin(clamp((phase - .25) / .2) * Math.PI)));
  set('--word-x', `${wordJourney.x * settle(morph)}px`);
  set('--word-y', `${wordJourney.y * travel}px`);
  set('--word-scale', String(1 + (wordJourney.scale - 1) * travel));
  set('--bridge-opacity', String(1 - handoff));
  set('--result-opacity', String(material));
  set('--native-copy-opacity', String(handoff));
  set('--reason-opacity', String(reason));
  saveLabel.textContent = morph === 1 ? saveCopy.saved : phase >= .32 || manual ? saveCopy.saving : saveCopy.idle;
  if (morph < 1) editor.inert = false;
  if (morph < 1 && document.activeElement === result) {
    if (ready) saveButton.focus({ preventScroll: true });
    else result.blur();
  }
  result.setAttribute('aria-hidden', String(morph < 1));
  if (morph === 1 && saveHadFocus) result.focus({ preventScroll: true });
  if (morph === 1) editor.inert = true;
  if (morph === 1 && manual && !manual.announced) {
    status.textContent = saveCopy.announcement;
    manual.announced = true;
  }
  root.dataset.scene = reason > .99 ? 'remember' : morph === 1 ? 'notification' : morph > 0 ? 'transforming' : phase >= .32 || manual ? 'saving' : 'writing';
  root.dataset.morph = morph.toFixed(3);
  if (manual && manualProgress < 1) queueStory();
}
function queueStory() {
  if (!frame) frame = requestAnimationFrame(updateStory);
}

saveButton.addEventListener('click', () => {
  if (!enabled || manual || saveButton.getAttribute('aria-disabled') === 'true') return;
  const progress = (window.scrollY - storyTop) / entryHeight;
  // One cancellable phase owner. No page jump or independent layer animation.
  manual = { startedAt: performance.now(), startProgress: progress, boost: Math.max(0, 1.08 - progress), announced: false };
  updateStory();
});

configureStory();
window.addEventListener('scroll', queueStory, { passive: true });
window.addEventListener('resize', () => {
  const widthChanged = window.innerWidth !== entryWidth;
  const desktopResize = window.innerWidth > 700 && window.innerHeight <= screen.availHeight;
  if (widthChanged || desktopResize) {
    entryWidth = window.innerWidth;
    entryHeight = window.innerHeight;
    configureStory();
  }
  queueStory();
});
window.addEventListener('pageshow', queueStory);
