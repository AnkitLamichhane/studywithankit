const fs = require('fs');
const path = require('path');

const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'notes-data.js'), 'utf8');
const vm = require('vm');
const ctx = {};
vm.runInNewContext(code + '; result = notesData;', ctx);
const data = ctx.result;

console.log('=== CLASS COUNTS ===');
Object.keys(data).forEach(cls => {
  console.log(`${cls}: ${data[cls].computerScience.length} chapters`);
});

console.log('\n=== CLASS 10 CHAPTERS ===');
data.class10.computerScience.forEach(ch => {
  console.log(`[Ch ${ch.chapterNumber}] ${ch.title} (Topics: ${ch.topics.length})`);
});

console.log('\n=== CLASS 10 CH 1 TOPICS ===');
const ch1 = data.class10.computerScience[0];
ch1.topics.forEach((t, i) => {
  console.log(`  (${i + 1}) ${t.title}`);
});

console.log('\n=== IMAGE REFERENCES IN CLASS 10 CH 1 ===');
const imgRegex = /src="([^"]+)"/g;
let m;
const imgs = [];
ch1.topics.forEach(t => {
  while ((m = imgRegex.exec(t.content)) !== null) {
    imgs.push(m[1]);
  }
});
console.log(`Total images referenced in Class 10 Ch1: ${imgs.length}`);
let allExist = true;
imgs.forEach((src, idx) => {
  const fullPath = path.join(__dirname, '..', src);
  const exists = fs.existsSync(fullPath);
  if (!exists) {
    allExist = false;
    console.log(`  MISSING: ${src}`);
  } else {
    console.log(`  [${idx + 1}] OK: ${src}`);
  }
});
console.log('All images exist on disk:', allExist);
