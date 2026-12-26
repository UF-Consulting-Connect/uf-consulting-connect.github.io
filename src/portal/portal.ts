/** Peer Casing Portal behavior: tabs, filtering, dialogs, profile preview. */
import { filterProfiles, type Filters } from './filter.ts';
import { DemoService, type PortalService } from './service.ts';
import type { Profile } from './types.ts';

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

// Swap DemoService for a real implementation when a backend is approved.
const service: PortalService = new DemoService(JSON.parse(byId('portal-data').textContent!));

const filtersForm = byId<HTMLFormElement>('filters');
const profileForm = byId<HTMLFormElement>('profile-form');
const requestForm = byId<HTMLFormElement>('request-form');
const viewDialog = byId<HTMLDialogElement>('view-dialog');
const requestDialog = byId<HTMLDialogElement>('request-dialog');
const cardTemplate = byId<HTMLTemplateElement>('profile-card');

let partners: Profile[] = [];
let selected: Profile | undefined;

/** Writes profile values as plain text (never HTML) into [data-field] slots. */
function fill(root: ParentNode, profile: Profile) {
  root.querySelectorAll<HTMLElement>('[data-field]').forEach((slot) => {
    const value = profile[slot.dataset.field as keyof Profile];
    slot.textContent = (Array.isArray(value) ? value.join(', ') : String(value)) || 'Not selected';
  });
}

function createCard(profile: Profile, withActions = true) {
  const card = (cardTemplate.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLElement;
  fill(card, profile);
  if (!withActions) {
    card.querySelector('.actions')!.remove();
    return card;
  }
  card.querySelectorAll<HTMLButtonElement>('[data-action]').forEach((button) => {
    button.setAttribute('aria-label', `${button.textContent}: ${profile.name}`);
    button.addEventListener('click', () => (button.dataset.action === 'view' ? openProfile(profile) : openRequest(profile)));
  });
  return card;
}

/* ---------- Find a casing partner ---------- */

function showResults() {
  const filters = Object.fromEntries(new FormData(filtersForm)) as unknown as Filters;
  const matches = filterProfiles(partners, filters);
  byId('results').replaceChildren(...matches.map((profile) => createCard(profile)));
  byId('result-count').textContent = `Showing ${matches.length} of ${partners.length} sample profiles`;
  byId('no-results').hidden = matches.length > 0;
}

filtersForm.addEventListener('input', showResults);
filtersForm.addEventListener('submit', (event) => event.preventDefault());
filtersForm.addEventListener('reset', () => setTimeout(showResults)); // after fields clear

/* ---------- Dialogs ---------- */

function openProfile(profile: Profile) {
  selected = profile;
  fill(viewDialog, profile);
  viewDialog.showModal();
}

function openRequest(profile: Profile) {
  selected = profile;
  fill(requestDialog, profile);
  for (const name of ['availability', 'format'] as const) {
    (requestForm.elements.namedItem(name) as HTMLSelectElement).replaceChildren(...profile[name].map((v) => new Option(v)));
  }
  byId('request-status').textContent = '';
  requestDialog.showModal();
}

viewDialog.querySelector('[data-action="request"]')!.addEventListener('click', () => {
  viewDialog.close();
  openRequest(selected!);
});
[viewDialog, requestDialog].forEach((dialog) =>
  dialog.querySelector('[data-action="close"]')!.addEventListener('click', () => dialog.close()),
);

requestForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = new FormData(requestForm);
  const result = await service.requestPractice({
    partnerId: selected!.id,
    availability: String(form.get('availability')),
    format: String(form.get('format')),
  });
  byId('request-status').textContent =
    result.status === 'sent' ? 'Request sent.' : 'Nothing was sent. In the finished portal, this student would receive your request.';
});

/* ---------- My profile ---------- */

function readProfile(): Profile {
  const form = new FormData(profileForm);
  return {
    id: 'preview',
    name: String(form.get('name')),
    major: String(form.get('major')),
    graduationYear: Number(form.get('graduationYear')),
    experience: String(form.get('experience')),
    timeline: String(form.get('timeline')),
    availability: form.getAll('availability').map(String),
    format: form.getAll('format').map(String),
  };
}

function showPreview() {
  byId('profile-preview').replaceChildren(createCard(readProfile(), false));
  byId('profile-status').textContent = '';
}

profileForm.addEventListener('input', showPreview);
profileForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const result = await service.saveProfile(readProfile());
  byId('profile-status').textContent =
    result.status === 'saved' ? 'Profile saved.' : 'Nothing was saved. In the finished portal, this would update your profile.';
});

/* ---------- Tabs (arrow keys move between them) ---------- */

const tabs = [...document.querySelectorAll<HTMLButtonElement>('#portal [role="tab"]')];

function selectTab(tab: HTMLButtonElement) {
  tabs.forEach((other) => {
    const active = other === tab;
    other.setAttribute('aria-selected', String(active));
    other.tabIndex = active ? 0 : -1;
    byId(other.getAttribute('aria-controls')!).hidden = !active;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = tabs[(index + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

/* ---------- Start ---------- */

partners = await service.listPartners();
showResults();
showPreview();
