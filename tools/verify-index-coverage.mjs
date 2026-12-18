import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const read = file => fs.readFileSync(file, 'utf8');
const normalise = value => value.replace(/index\.html$/, '').replace(/\/$/, '');
const failures = [];
const targetFile = value => /\.html$/.test(value) ? value : `${normalise(value)}/index.html`;
const alternates = new Set(['TeacherSims/json-bank-guides.html', 'EarthSims/SpaceGuessr/SpaceGuessr_7_1_Game.html', 'ChemSims/ChemicalReactionReactor/index1.html', 'EarthSims/SolarSystemShowdown/offline.html', 'PhySims/MagForce.html']);
function catalogue(file, name) {
  const match = read(file).match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\n\\s*\\]);`));
  if (!match) throw new Error(`Cannot find ${name} in ${file}`);
  return vm.runInNewContext(match[1], Object.create(null), { timeout: 1000 });
}
const main = catalogue('index.html', 'SIMS');
const seniorSource = read('Stage6index.html');
const senior = vm.runInNewContext(seniorSource.slice(seniorSource.indexOf('const STAGE6_SIMS ='), seniorSource.indexOf('  const COURSE_COLOURS =')) + '\nSTAGE6_SIMS;', Object.create(null), { timeout: 1000 });
const context = { window: {} };
vm.runInNewContext(read('shared/stage45-data.js'), context, { timeout: 1000 });
const juniorData = context.window.SCISIMS_STAGE45;
const junior = juniorData.resources;
const sharedTools = juniorData.sharedTools;
const gateways = new Set(['Games/index.html']);
const mainPaths = new Set(main.map(item => normalise(item.path)));
const entries = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const file = path.join(directory, entry.name);
    // In-app Class iframe modules and teacher-guide documents are companion
    // resources, not standalone catalogue activity entries.
    if (file === 'TeacherSims/guides' || file === 'TeacherSims/Class/modules' ||
        entry.name === 'teacher-guide.html' ||
        (directory === 'MathsSims/HowManyFolds' && ['guide.html', 'student.html'].includes(entry.name))) continue;
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith('.html') && directory !== '.' && !alternates.has(file) && !gateways.has(file) && !(directory === 'Animation-Lab' && entry.name !== 'index.html')) entries.push(normalise(file));
  }
}
walk('.');
for (const entry of entries) {
  if (!mainPaths.has(entry)) failures.push(`Main catalogue is missing ${entry}/`);
}
for (const [name, items] of [['Main', main], ['Stage 4/5', junior], ['Stage 4/5 shared tools', sharedTools], ...Object.entries(juniorData.workingScientificallyToolkit).map(([stage, items]) => [`Stage ${stage} toolkit`, items]), ['Stage 6', senior]]) {
  const seen = new Set();
  for (const item of items) {
    const target = normalise(item.path);
    if (!fs.existsSync(targetFile(item.path))) failures.push(`${name}: broken path ${item.path}`);
    // The main catalogue deliberately lists some activities in multiple sections.
    const key = name === 'Main' ? `${item.section}:${target}` : target;
    if (seen.has(key)) failures.push(`${name}: duplicate entry ${item.path}`);
    seen.add(key);
  }
}
const teacherLinks = new Set([...read('TeacherToolsindex.html').matchAll(/href="([^"]+)"/g)].map(match => normalise(match[1])));
for (const item of main.filter(item => item.section === 'teachertools')) {
  if (!teacherLinks.has(normalise(item.path))) failures.push(`Teacher Tools is missing ${item.path}`);
}
for (const file of ['Stage4index.html', 'Stage5index.html']) {
  if (!read(file).includes('shared/stage45-data.js')) failures.push(`${file}: shared curriculum data is not loaded`);
}
for (const target of ['PhySims/CombinationCircuits', 'PhySims/WorkEnergy']) {
  for (const [name, items] of [['Stage 4/5', junior], ['Stage 6', senior]]) {
    if (!items.some(item => normalise(item.path) === target)) failures.push(`${name} is missing ${target}/`);
  }
}

// Whole-stage revision resources belong in shared collections rather than
// duplicate, artificial focus-area mappings.
for (const target of ['Games/Jeopardy/Junior', 'Games/RevisionHub', 'Games/SciJigsaw',
  'Games/MysteryScienceWord', 'Games/ScienceWordMatch', 'Games/ScienceConnections',
  'Games/OddOneOut', 'Games/ChainReactions']) {
  if (!sharedTools.some(item => normalise(item.path) === target)) failures.push(`Stage 4/5 shared tools are missing ${target}/`);
}
for (const target of ['Games/RevisionHub/', 'Games/StudyPlanner/']) {
  if (!seniorSource.includes(`href="${target}"`)) failures.push(`Stage 6 is missing ${target}`);
}
for (const file of ['index.html', 'Moreindex.html']) {
  if (!read(file).includes('href="Games/"')) failures.push(`${file}: Science Games gateway is not linked`);
}

// Check static links and assets in every index gateway, including fragment destinations.
const sections = [...read('index.html').matchAll(/id:\s*'([^']+)'/g)].map(match => match[1]);
for (const file of ['index.html', 'Stage4index.html', 'Stage5index.html', 'Stage6index.html', 'HSCindex.html', 'TeacherToolsindex.html', 'Moreindex.html', 'Games/index.html', 'Animation-Lab/index.html', 'Animation-Lab/Catalogue.html', 'Animation-Lab/Visual-review.html', 'Animation-Lab/Year7-Forces.html', 'Animation-Lab/Year7-Cells-and-Classification.html', 'Animation-Lab/Year7-Observing-the-Universe.html', 'Animation-Lab/Year7-Solutions-and-Mixtures.html']) {
  for (const match of read(file).matchAll(/(?:href|src)=["']([^"'$<>\x60{}]+)["']/g)) {
    const url = match[1];
    if (/^(?:https?:|mailto:|data:|#)/.test(url)) continue;
    const [rawPath, fragment] = url.split('#');
    const pathname = rawPath.split('?')[0];
    const relativeTarget = pathname.endsWith('/') ? pathname + 'index.html' : pathname;
    const target = path.join(path.dirname(file), relativeTarget);
    if (!fs.existsSync(target)) failures.push(file + ': broken link or asset ' + url);
    else if (fragment && target.endsWith('.html') && !read(target).includes('id="' + fragment + '"') && !(target === 'index.html' && sections.includes(fragment))) failures.push(file + ': missing fragment ' + url);
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified all ${entries.length} activity entry points in the main catalogue, ${junior.length} junior and ${senior.length} senior mapped resource paths, ${sharedTools.length} shared junior tools, and Teacher Tools/gateway coverage.`);
}
