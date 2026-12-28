import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getEditorialQueueCounts } from '../web/lib/adminEditorialQueue';

const read = (file: string) => fs.readFileSync(file, 'utf8');
const shell = read('web/components/admin/AdminShell.tsx');
const queue = read('web/components/admin/StitchEditorialWorkspace.tsx');
const overview = read('web/components/admin/StitchOverviewPanel.tsx');
const school = read('web/components/admin/SchoolContentManager.tsx');
const studio = read('web/components/admin/PythonStudioWorkspace.tsx');
const media = read('web/components/admin/AdminMediaManager.tsx');
const library = read('web/components/admin/UnifiedContentLibrary.tsx');
const maintenance = read('web/components/admin/AdminMaintenancePanel.tsx');
const notifications = read('web/components/admin/AdminNotificationsPanel.tsx');

assert.match(shell, /data-admin-theme="dark"/);
assert.match(shell, /color-scheme: dark/);
assert.match(shell, /--admin-surface: #17231B/);
assert.match(shell, /--admin-text: #EDF5EF/);
assert.match(shell, /--admin-success-bg: #203A2A/);
assert.match(shell, /--admin-warning-bg: #3B311F/);
assert.match(shell, /--admin-danger-bg: #3B2528/);
assert.match(shell, /--admin-info-bg: #1E3040/);
assert.match(shell, /\.admin-portal-root\[data-admin-theme="dark"\]/);
assert.doesNotMatch(shell, /html\[data-admin-theme/);
assert.doesNotMatch(shell, /:root\[data-admin-theme/);
assert.match(shell, /role="dialog"/);
assert.match(shell, /aria-modal="true"/);
assert.match(shell, /aria-label="Administration navigation"/);
assert.match(shell, /aria-controls="admin-mobile-navigation"/);
assert.match(shell, /aria-expanded=\{mobileMenuOpen\}/);
assert.match(shell, /event\.key === 'Escape'/);
assert.match(shell, /event\.key !== 'Tab'/);
assert.match(shell, /event\.shiftKey/);
assert.match(shell, /previouslyFocused\.focus\(\)/);

for (const token of [
  'bg-[#FAFAFC]', 'bg-[#F7F7F5]', 'bg-[#F1F8F1]', 'bg-[#F0F6FE]',
  'bg-amber-100', 'bg-red-50', 'bg-blue-50', 'bg-green-100', 'bg-purple-50', 'bg-[#F2F8F4]', 'bg-[#F5F7F5]', 'bg-[#EAF4EC]', 'bg-[#C8E6C9]',
  'text-[#30363B]', 'text-[#405B4C]', 'text-[#7A6550]',
  'text-blue-700', 'text-amber-950', 'text-[#526256]', 'text-[#D92332]', 'text-purple-600', 'text-green-900', 'text-[#303B33]', 'text-[#78847B]',
  'border-[#D2DAD2]', 'border-slate-100', 'divide-[#E5E5EA]', 'border-purple-200', 'border-[#DCE9DF]', 'border-[#C9D5CB]', 'border-t-[#2E7D32]', 'ring-emerald-600', 'ring-red-600',
]) {
  assert.ok(shell.includes(token), `Admin dark theme must explicitly cover ${token}`);
}

for (const [name, source] of [
  ['School content editor', school],
  ['Academic Content Studio', studio],
  ['Media manager', media],
  ['Unified library', library],
  ['Maintenance settings', maintenance],
  ['Notifications', notifications],
] as const) {
  assert.ok(source.length > 0, `${name} source must be available for the Admin theme`);
}

assert.match(school, /Main content · Markdown and LaTeX supported/);
assert.match(school, /Add media/);
assert.match(school, /quotaUsagePercent/);
assert.match(school, /aria-valuetext=\{`\$\{quotaUsagePercent\}% of media storage used`\}/);
assert.match(school, /\{quotaUsagePercent\}% used/);
assert.match(school, /Show A \+ B/);
assert.match(school, /Show only B/);
assert.match(studio, /Markdown \+ LaTeX/);
assert.match(media, /Media library|Managed Media|Upload/);
assert.match(library, /What does “Static” mean\?/);
assert.match(library, /registry-only or unsupported records cannot be adopted/);
assert.match(library, /Adopt as managed draft/);
assert.match(maintenance, /Website Maintenance/);
assert.match(notifications, /notifications/i);

const queueCounts = getEditorialQueueCounts([
  { status: 'needs_review' },
  { status: 'pending_review' },
  { status: 'revision_requested' },
  { status: 'draft' },
  { status: 'published' },
]);
assert.deepEqual(queueCounts, { awaitingReview: 3, awaitingPublish: 0, drafts: 1, total: 5 });
assert.deepEqual(getEditorialQueueCounts([]), { awaitingReview: 0, awaitingPublish: 0, drafts: 0, total: 0 });
assert.match(queue, /getEditorialQueueCounts\(items\)/);
assert.match(queue, /All caught up/);
assert.match(queue, /failedSources/);
assert.match(queue, /Queue unavailable/);
assert.match(queue, /cannot be confirmed as empty/);
assert.match(queue, /queueCounts\.drafts/);
assert.doesNotMatch(queue, /\} Awaiting QA/);

assert.match(overview, /No submissions awaiting review/);
assert.match(overview, /aria-valuenow=\{Math\.max\(0, Math\.min\(100, bar\.pct\)\)\}/);
assert.match(overview, /Math\.max\(0, Math\.min\(100, bar\.pct\)\)/);
assert.doesNotMatch(overview, /Math\.max\(4, bar\.pct\)/);

function luminance(hex: string): number {
  const values = hex.replace('#', '').match(/.{2}/g);
  assert.ok(values);
  const channels = values.map((part) => parseInt(part, 16) / 255).map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
function contrast(foreground: string, background: string): number {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
for (const [label, foreground, background] of [
  ['body text', '#EDF5EF', '#17231B'],
  ['muted text', '#B9C9BD', '#17231B'],
  ['success state', '#A7D8B1', '#203A2A'],
  ['warning state', '#F5D48F', '#3B311F'],
  ['danger state', '#FFB9B7', '#3B2528'],
  ['information state', '#ADD1FF', '#1E3040'],
] as const) {
  assert.ok(contrast(foreground, background) >= 4.5,
    `${label} must meet WCAG AA normal-text contrast (received ${contrast(foreground, background).toFixed(2)}:1)`);
}

console.log('PASS: Admin-only light/dark theme coverage, editorial queue counts, editor/media controls, static-library guidance, progress percentages and WCAG AA palette checks.');
