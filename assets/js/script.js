import { createBrace } from './brace.js';

const THEME_STORAGE_KEY = 'theme-preference';
const root = document.documentElement;

// --- Theme: follows the system until the visitor picks one ---
const systemDark = matchMedia('(prefers-color-scheme: dark)');

document.getElementById('theme-toggle').addEventListener('click', () => {
  const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
  root.classList.add('is-switching-theme');
  root.dataset.theme = isDark ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_STORAGE_KEY, root.dataset.theme);
  } catch {
    // Storage is blocked: the choice still applies to this visit
  }
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-switching-theme')));
});

// --- Small-screen menu ---
const menu = document.getElementById('menu');
menu.addEventListener('click', (event) => {
  if (event.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
});

// --- The brace ---
const HERO_VIEW = { spin: 0.5, tilt: -1.32, pitch: 0.12, zoom: 1.15 };
const HERO_VIEW_NARROW = { spin: 0.5, tilt: -0.6, pitch: 0.1, zoom: 0.96 };
const FEATURE_VIEWS = {
  breathable: { spin: 0.4, tilt: -0.3, pitch: 0.1, zoom: 1.4 },
  fitted: { spin: 1.5, tilt: 0.05, pitch: 0.15, zoom: 1.15 },
  light: { spin: 2.5, tilt: -0.5, pitch: 0, zoom: 1.05 },
  waterproof: { spin: 3.5, tilt: 0.2, pitch: 0.35, zoom: 1.05 },
  hygienic: { spin: 4.6, tilt: 0, pitch: 0.5, zoom: 1.1 },
  exams: { spin: 5.6, tilt: 0.12, pitch: 0.05, zoom: 1.1 },
};

// The still images underneath stay in place if the 3D view cannot start
const reportBraceError = (error) => console.warn('3D view unavailable, showing the still image.', error);

async function startBraces() {
  createBrace(document.getElementById('hero-brace'), {
    color: 0xc21f2e, pose: HERO_VIEW, narrowPose: HERO_VIEW_NARROW, idle: true,
  }).catch(reportBraceError);

  const stageCanvas = document.getElementById('stage-brace');
  const features = [...document.querySelectorAll('[data-view]')];
  new IntersectionObserver(async ([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    try {
      const openView = () => FEATURE_VIEWS[features.find((item) => item.open)?.dataset.view ?? 'breathable'];
      const setPose = await createBrace(stageCanvas, { color: 0xf4f2f0, pose: openView() });
      for (const item of features) {
        item.addEventListener('toggle', () => { if (item.open) setPose(FEATURE_VIEWS[item.dataset.view]); });
      }
    } catch (error) {
      reportBraceError(error);
    }
  }, { rootMargin: '600px' }).observe(stageCanvas);
}

if (!navigator.connection?.saveData) startBraces();

// --- Contact form ---
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const submit = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  status.dataset.state = 'sending';
  status.textContent = 'Sending…';
  try {
    const response = await fetch(form.action, {
      method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`Form service answered ${response.status}`);
    form.reset();
    status.dataset.state = 'sent';
    status.textContent = 'Message sent. We will reply by email.';
  } catch (error) {
    console.error(error);
    status.dataset.state = 'failed';
    status.textContent = 'Your message was not sent. Please try again, or email info@3d-cure.us.';
  } finally {
    submit.disabled = false;
  }
});
