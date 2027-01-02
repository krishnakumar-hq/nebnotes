import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (file) => readFileSync(resolve(process.cwd(), file), 'utf8');
const tokens = JSON.parse(read('design-system/neb-notes-nepal/tokens.json'));
const tokenCss = read('design-system/neb-notes-nepal/tokens.css');
const globals = read('web/app/globals.css');
const tailwind = read('web/tailwind.config.ts');
const layout = read('web/app/layout.tsx');
const fontLoader = read('web/components/GoogleFontsLoader.tsx');
const gradeDetail = read('web/app/grades/[grade]/GradeDetailClient.tsx');
const gradeDirectory = read('web/app/grades/page.tsx');
const gradeRoute = read('web/app/grades/[grade]/page.tsx');
const master = read('design-system/neb-notes-nepal/MASTER.md');
const adminProfilePage = read('web/app/admin/profile/page.tsx');
const adminPage = read('web/app/admin/page.tsx');
const adminForbiddenPage = read('web/app/admin/forbidden/page.tsx');
const adminUnknownRoutePage = read('web/app/admin/[...slug]/page.tsx');
const adminPythonStudioPage = read('web/app/admin/python-studio/page.tsx');
const adminLoginPage = read('web/app/admin/login/page.tsx');
const adminPortalThemeShell = read('web/components/admin/AdminPortalThemeShell.tsx');
const adminPortalThemeCss = read('web/components/admin/AdminPortalTheme.module.css');
const developerLayout = read('web/app/developer/layout.tsx');
const developerThemeShell = read('web/app/developer/DeveloperPortalShell.tsx');
const developerThemeCss = read('web/app/developer/developer-portal-theme.module.css');
const responsiveMatrix = read('tests/browser/website-wide-responsive-ui.spec.ts');
const hasToken = (group, name) => Boolean(tokens[group]?.[name]?.$value);
const linearChannel = (hex, offset) => {
  const value = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};
const relativeLuminance = (hex) => (
  0.2126 * linearChannel(hex, 1)
  + 0.7152 * linearChannel(hex, 3)
  + 0.0722 * linearChannel(hex, 5)
);
const contrastRatio = (foreground, background) => {
  const values = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
};
const portalThemeContrastPairs = [
  ['Admin primary text on card', '#EDF5EF', '#17231B'],
  ['Admin secondary text on card', '#C3D2C7', '#17231B'],
  ['Admin muted text on card', '#B5C7BA', '#17231B'],
  ['Admin error text on error surface', '#FFB9B7', '#3B2528'],
  ['Admin success text on success surface', '#A7D8B1', '#203A2A'],
  ['Admin warning text on warning surface', '#F5D48F', '#3B311F'],
  ['Admin information link on card', '#8FC7FF', '#17231B'],
  ['Developer primary text on canvas', '#EDF5EF', '#101A14'],
  ['Developer secondary text on card', '#B9C9BD', '#17231B'],
  ['Developer error text on error surface', '#FFC2CA', '#3B2328'],
  ['Developer success text on success surface', '#A7D8B1', '#203A2A'],
  ['Developer warning text on card', '#F5D48F', '#17231B'],
  ['Developer information link on card', '#8FC7FF', '#17231B'],
  ['Developer breadcrumb on card', '#B5C7BA', '#17231B'],
];
for (const [name, foreground, background] of portalThemeContrastPairs) {
  assert.ok(
    contrastRatio(foreground, background) >= 4.5,
    name + ' must meet the WCAG AA 4.5:1 text contrast threshold',
  );
  const stylesheet = name.startsWith('Admin') ? adminPortalThemeCss : developerThemeCss;
  assert.ok(stylesheet.toLowerCase().includes(foreground.toLowerCase()), name + ' foreground must remain present in its portal stylesheet');
  assert.ok(stylesheet.toLowerCase().includes(background.toLowerCase()), name + ' background must remain present in its portal stylesheet');
}

for (const name of ['primary','secondary','background','foreground','card','border','primary-hover','secondary-hover']) assert.ok(hasToken('color',name), 'colour token: '+name);
for (const name of ['heading','body','nepali','nepali-serif']) assert.ok(hasToken('font',name), 'font token: '+name);
for (const name of ['xs','sm','md','lg','xl','2xl','3xl']) assert.ok(hasToken('space',name), 'spacing token: '+name);
for (const name of ['sm','md','lg','xl','2xl','pill']) assert.ok(hasToken('radius',name), 'radius token: '+name);
for (const name of ['sm','card','hover','elevated']) assert.ok(hasToken('shadow',name), 'shadow token: '+name);
for (const name of ['button-height','button-radius','card-radius','card-padding','filter-min-height','filter-gap','page-max-width']) assert.ok(hasToken('component',name), 'component token: '+name);
assert.equal(typeof tokens.shadow.card.$value, 'object', 'shadow follows the structured design-token format');
assert.equal(typeof tokens.typography.lineHeight.tight.$value, 'number', 'line-height values use the design-token number type');

for (const name of ['--color-primary:','--color-secondary:','--color-background:','--color-foreground:','--space-md:','--radius-lg:','--radius-pill:','--shadow-card:','--shadow-hover:','--font-nepali:','--button-height:','--card-padding:','--filter-min-height:']) assert.ok(tokenCss.includes(name), 'CSS token export includes '+name);
for (const font of ['NotoSansDevanagariUI-Regular.ttf','NotoSansDevanagariUI-Bold.ttf','Mukta-Regular.ttf','Mukta-Bold.ttf']) {
  assert.ok(tokenCss.includes(font), 'local font face configured: '+font);
  assert.ok(existsSync(resolve(process.cwd(),'web/public/fonts/'+font)), 'local font asset exists: '+font);
}
assert.match(tokenCss,/font-display:swap/, 'font faces use swap display');

assert.match(tailwind,/var\(--font-body\)/, 'Tailwind body font uses design token');
assert.match(tailwind,/var\(--font-nepali\)/, 'Tailwind Nepali font uses design token');
assert.match(tailwind,/var\(--radius-lg\)/, 'Tailwind radius aliases use design token');
assert.match(tailwind,/var\(--shadow-card\)/, 'Tailwind shadow aliases use design token');
for (const selector of ['.neb-button--primary{','.neb-card{','.neb-filter-group{','.neb-filter[aria-pressed="true"]','.neb-grade-page{','.neb-grade-page__grid{']) assert.ok(globals.includes(selector),'shared style is declared: '+selector);
assert.match(globals,/prefers-reduced-motion:\s*reduce/, 'reduced motion support remains');
assert.match(globals,/html\[data-theme="dark"\]/, 'existing dark theme has semantic token overrides');

assert.doesNotMatch(layout,/GoogleFontsLoader/, 'root layout does not mount a remote font loader');
assert.doesNotMatch(fontLoader,/fonts\.googleapis\.com/, 'deprecated font loader makes no external font request');
assert.match(globals,/design-system\/neb-notes-nepal\/tokens\.css/, 'global stylesheet imports canonical tokens');

assert.match(gradeDetail,/neb-grade-page/, 'all grade detail routes use the shared page shell');
assert.match(gradeDetail,/neb-card--interactive/, 'subject cards use the shared card primitive');
assert.match(gradeDetail,/neb-filter-group/, 'pathway and category controls use the shared filter group');
assert.match(gradeDetail,/neb-filter/, 'pathway and category controls use the shared filter primitive');
assert.match(gradeDetail,/aria-pressed=\{selectedStream === stream\.id\}/, 'pathway filter pressed state is retained');
assert.match(gradeDetail,/HIGHER_SECONDARY_STREAMS/, 'Priority 1 academic pathway catalogue is retained');
assert.match(gradeDetail,/subjectMatchesCategoryFilter/, 'Priority 1 category filtering is retained');
assert.match(gradeDetail,/SubjectAcademicBadges/, 'Priority 1 subject badges are retained');
assert.match(gradeDetail,/grade-subject-card/, 'existing grade subject card selector is retained');
assert.doesNotMatch(gradeDetail,/#[0-9A-Fa-f]{3,8}/, 'grade detail template has no one-off hex colour values');

assert.match(gradeDirectory,/neb-grade-page/, 'grade directory uses the shared page shell');
assert.match(gradeDirectory,/neb-card--interactive/, 'grade directory uses the shared card primitive');
assert.match(gradeDirectory,/neb-grade-page__grid/, 'grade directory uses the shared responsive grid');
assert.match(gradeDirectory,/grade-directory-card/, 'existing grade directory selector is retained');
assert.doesNotMatch(gradeDirectory,/#[0-9A-Fa-f]{3,8}/, 'grade directory has no one-off hex colour values');
assert.match(gradeRoute,/GRADES\.map\(\(grade\) => \(\{ grade: grade\.id \}\)\)/, 'all catalogue grades use the shared detail route template');
assert.match(master,/Shared Component Tokens/, 'design-system documentation records shared primitives');
assert.match(master,/bundled Devanagari/, 'design-system documentation records local Nepali typography');

assert.match(master, /existing light\/dark rendering rules/i, 'design-system guidance documents the supported light and dark themes');
assert.doesNotMatch(master, /❌ Dark modes/, 'design-system guidance does not contradict the shipped dark theme');
assert.match(master, /## Theme and Portal Boundaries/, 'design-system guidance documents isolated portal theme scopes');
assert.match(adminProfilePage, /<AdminPortalThemeShell><AdminProfileClient \/><\/AdminPortalThemeShell>/, 'standalone administrator profile is wrapped in the shared admin theme shell');
assert.match(adminProfilePage, /if \(!hasOwnerSession\) return <AdminPortalThemeShell><AdminAccessGate/, 'unauthenticated administrator profile gate shares the admin theme');
assert.match(adminPage, /requireAdminPortalPage/, 'admin dashboard validates the current role and dashboard.view permission server-side');
assert.match(adminPage, /if \(!hasAdminPortalSession\) return <AdminPortalThemeShell><AdminAccessGate/, 'unauthenticated admin dashboard gate shares the admin theme');
assert.match(adminForbiddenPage, /<AdminPortalThemeShell>/, 'standalone forbidden page shares the admin theme');
assert.match(adminUnknownRoutePage, /<AdminPortalThemeShell>/, 'authenticated unknown admin route shares the admin theme');
assert.match(adminUnknownRoutePage, /requireAdminPortalPage/, 'unknown admin routes use the current role-aware server gate');
assert.match(adminUnknownRoutePage, /if \(!hasAdminPortalSession\) return <AdminPortalThemeShell><AdminAccessGate/, 'unknown admin route access gate shares the admin theme');
assert.match(adminPythonStudioPage, /if \(!hasOwnerSession\) return <AdminPortalThemeShell><AdminAccessGate/, 'Python Studio access gate shares the admin theme');

assert.match(adminLoginPage, /<AdminPortalThemeShell><AdminLoginClientOnly \/><\/AdminPortalThemeShell>/, 'administrator sign-in uses the isolated admin theme shell');
assert.match(adminPortalThemeShell, /nebnotes-admin-theme/, 'standalone admin routes reuse the existing admin theme preference');
assert.match(adminPortalThemeShell, /useHydrationSafeLayoutEffect\(/, 'standalone admin theme restores before the client paint');
assert.match(adminPortalThemeShell, /data-admin-theme=\{theme\}/, 'standalone admin routes expose a scoped theme state');
assert.match(adminPortalThemeShell, /aria-pressed=\{theme === 'dark'\}/, 'standalone admin theme control exposes its pressed state');
assert.match(adminPortalThemeCss, /\.root\[data-admin-theme='dark'\]/, 'standalone admin routes have an isolated dark theme');
assert.match(adminPortalThemeCss, /input:not\(\[type='checkbox'\]\)/, 'standalone admin dark theme covers form controls');
assert.match(adminPortalThemeCss, /bg-\[#F5F7F5\]/, 'standalone admin dark theme maps access-page canvas surfaces');
assert.ok(adminPortalThemeCss.includes('bg-[#F5F5F7]/70'), 'standalone admin dark theme maps the translucent Turnstile surface');
assert.match(adminPortalThemeCss, /bg-\[#F0F7F2\]/, 'standalone admin dark theme maps success icon surfaces');
assert.match(adminPortalThemeCss, /text-\[#53645A\]/, 'standalone admin dark theme maps secondary admin text');
assert.match(adminPortalThemeCss, /text-\[#4A4A4F\]/, 'administrator sign-in supporting text remains readable in dark mode');
assert.match(adminPortalThemeCss, /text-amber-700/, 'standalone admin dark theme maps access-denied status labels');
assert.match(adminPortalThemeCss, /hover:bg-slate-50/, 'standalone admin hover states do not flash light surfaces in dark mode');
assert.match(adminPortalThemeCss, /hover:text-slate-900/, 'standalone admin hover text remains readable in dark mode');
assert.match(adminPortalThemeCss, /hover:text-\[#1D1D1F\]/, 'administrator sign-in hover links remain readable in dark mode');
assert.match(adminPortalThemeCss, /site-breadcrumb__current/, 'standalone admin dark theme maps shared breadcrumb labels');
assert.match(adminPortalThemeCss, /outline: 3px solid var\(--admin-portal-focus\)/, 'standalone admin controls keep visible keyboard focus in both themes');

assert.match(adminPortalThemeCss, /bg-\[#0F172A\]/, 'standalone admin dark theme maps deep navy action surfaces');
assert.match(adminPortalThemeCss, /\.bg-slate-900/, 'administrator profile primary action surfaces use the dark green palette');
assert.match(adminPortalThemeCss, /text-amber-950/, 'standalone admin dark theme preserves credential warning readability');
assert.match(adminPortalThemeCss, /text-emerald-600/, 'standalone admin dark theme maps success indicators');
assert.match(developerThemeCss, /text-rose-900/, 'developer dark theme maps high-severity diagnostic text');
assert.match(developerThemeCss, /text-amber-600/, 'developer dark theme maps warning indicators');
assert.match(developerThemeCss, /hover:bg-slate-200/, 'developer hover states use dark surfaces in dark mode');
assert.match(developerThemeCss, /hover:bg-slate-800/, 'developer elevated hover surfaces remain in the dark palette');
assert.match(developerThemeCss, /hover:text-\[#1D1D1F\]/, 'developer sign-in hover links remain readable in dark mode');
assert.match(developerThemeCss, /divide-slate-100/, 'developer dark theme maps table row separators');


assert.match(developerLayout, /<DeveloperPortalShell>/, 'developer routes share the isolated portal theme shell');
assert.match(developerThemeShell, /nebnotes-developer-theme/, 'developer portal theme preference is persisted independently');
assert.match(developerThemeShell, /useHydrationSafeLayoutEffect\(/, 'developer theme restores before the client paint');
assert.match(developerThemeShell, /data-developer-theme=\{theme\}/, 'developer portal exposes a scoped theme state');
assert.match(developerThemeShell, /aria-pressed=\{theme === 'dark'\}/, 'developer theme control exposes its pressed state');
assert.match(developerThemeCss, /\.root\[data-developer-theme='dark'\]/, 'developer portal includes a dark theme');
assert.match(developerThemeCss, /prefers-reduced-motion:\s*reduce/, 'developer portal respects reduced-motion preferences');
assert.ok(developerThemeCss.includes('bg-[#F5F5F7]/70'), 'developer dark theme maps the translucent Turnstile surface');
assert.match(developerThemeCss, /site-breadcrumb__current/, 'developer dark theme maps shared breadcrumb labels');
assert.match(developerThemeCss, /outline: 3px solid var\(--developer-focus\)/, 'developer controls keep visible keyboard focus in both themes');
for (const width of [320, 360, 375, 390, 430, 480, 481, 640, 768, 1024, 1199, 1280, 1440, 1920]) {
  assert.match(
    responsiveMatrix,
    new RegExp(`\\{ name: '[^']+', width: ${width} \\\}`),
    `website-wide responsive suite covers the required ${width}px viewport`,
  );
}




const homepage = read('web/app/HomeClient.tsx');
const hero3d = read('web/components/3d/Hero3DScene.tsx');
const scrollStory = read('web/components/motion/HomepageScrollStory.tsx');
const webPackage = JSON.parse(read('web/package.json'));
const sevenDecisions = read('design-system/neb-notes-nepal/SEVEN-DECISIONS.md');

for (let index = 1; index <= 8; index += 1) {
  assert.equal(tokens.space['grid-' + index]?.$value, (index * 8) + 'px', '8-point layout grid token ' + index);
  assert.ok(tokenCss.includes('--grid-' + index + ':' + (index * 8) + 'px'), 'CSS export contains grid token ' + index);
}
assert.equal(tokens.typography.size['5xl']?.$value, '3.5rem', 'display type scale token');
assert.ok(tokenCss.includes('--font-size-hero:'), 'responsive hero type token is exported');
assert.ok(tokenCss.includes('--surface-canvas:var(--color-background)'), 'canvas semantic surface exists');
assert.ok(tokenCss.includes('--surface-raised:var(--color-card)'), 'raised semantic surface exists');
assert.ok(tokens.semantic.color.canvas && tokens.semantic.color.surface && tokens.semantic.color.action, 'semantic palette roles exist');
assert.equal(webPackage.dependencies.gsap, '3.15.1', 'GSAP is pinned to a stable version');

assert.match(homepage, /const Hero3DScene = dynamic/);
assert.match(homepage, /<Hero3DScene\s*\/>/);
assert.match(homepage, /<HomepageScrollStory\s*\/>/);
assert.match(homepage, /homepage-date-quick-card/);
assert.match(homepage, /homepage-date-quick-panel/);
assert.match(homepage, /homepage-date-quick-links/);
assert.match(globals, /homepage-date-quick-panel :is\(h2, p\)[\s\S]*?color: #F1F6F2 !important/);
assert.match(globals, /homepage-date-quick-links[\s\S]*?background: transparent !important/);
assert.match(homepage, /bg-white hover:bg-\[#F1F7F3\]/, 'homepage secondary CTA retains its accessible brand hover treatment');
assert.match(homepage, /bg-\[#2E7D32\] hover:bg-\[#1B5E20\] text-white/, 'homepage CSIT CTA retains its primary action contrast and hover treatment');
assert.match(homepage, /data-scroll-story="grades"/);
assert.match(homepage, /data-scroll-story="notices"/);
assert.match(hero3d, /new THREE\.WebGLRenderer/);
assert.ok(hero3d.includes("getContext('webgl2'"), 'probe WebGL2 before constructing Three.js so unsupported browsers avoid console errors');
assert.ok(hero3d.includes('data-hero-render-state={renderState}'), 'hero exposes its static/loading/ready progressive-enhancement state');
assert.match(hero3d, /pointermove/);
assert.match(hero3d, /prefers-reduced-motion:\s*reduce/);
assert.match(hero3d, /new IntersectionObserver/);
assert.match(hero3d, /renderer\.dispose\(\)/);
assert.doesNotMatch(hero3d, /window\.addEventListener\('mousemove'/);
assert.doesNotMatch(hero3d, /📖/);
assert.match(scrollStory, /import\('gsap'\)/);
assert.match(scrollStory, /import\('gsap\/ScrollTrigger'\)/);
assert.match(scrollStory, /prefers-reduced-motion: no-preference/);
assert.match(scrollStory, /once: true/);
assert.match(scrollStory, /immediateRender: false/);
assert.match(sevenDecisions, /60\/30\/10/);
assert.match(sevenDecisions, /eight-point/);
assert.match(sevenDecisions, /ScrollTrigger/);

console.log('Global design-system verification passed.');
