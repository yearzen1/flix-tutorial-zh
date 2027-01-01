const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawnSync} = require('node:child_process');
const assert = require('node:assert/strict');

const jar = path.resolve(process.argv[2] || 'flix.jar');
const bounds = [0, 13, 26, 36, 46, 58, 127];
const part = Number(process.argv[3] || 0);
assert.ok(Number.isInteger(part) && part >= 0 && part <= 6);
const lower = part === 6 ? Number(process.argv[4] || 59) - 1 : part ? bounds[part - 1] : 0;
const upper = part === 6 ? Number(process.argv[5] || 127) : part ? bounds[part] : 127;
assert.ok(lower < upper && upper <= 127 && (part !== 6 || lower >= 58));
const files = fs.readdirSync('src').filter(name => {
  if (/^answers[2-5]?\.md$/.test(name)) return !part || name === `answers${part === 1 ? '' : part}.md`;
  const n = Number(name.split('-')[0]);
  return /^\d{2,3}-/.test(name) && n > lower && n <= upper;
}).sort((a,b) => a.localeCompare(b,'en',{numeric:true}));
assert.equal(files.length, upper - lower + (!part ? 5 : part === 6 ? 0 : 1));
let failures = 0;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'flix-book-'));
let count = 0;
try {
  for (const file of files) {
    const text = fs.readFileSync('src/' + file, 'utf8').replaceAll('\r\n', '\n');
    const examples = [...text.matchAll(/```flix\n([\s\S]*?)\n```\s*```text\n([\s\S]*?)\n```/g)];
    assert.equal(examples.length, text.split('```flix').length - 1, file);
    assert.ok(examples.length, file);
    for (const [, program, expected] of examples) {
      fs.writeFileSync(path.join(tmp, 'Main.flix'), program + '\n');
      const run = spawnSync(process.env.FLIX_JAVA || 'java',
        ['-Dfile.encoding=UTF-8', '-Dstdout.encoding=UTF-8', '-Dstderr.encoding=UTF-8',
          '-XX:TieredStopAtLevel=1', '-XX:ActiveProcessorCount=4', '-jar', jar, 'Main.flix'],
        {cwd: tmp, encoding: 'utf8', timeout: 120000});
      if (run.error) throw run.error;
      count++;
      const actual = run.stdout.replaceAll('\r\n', '\n').trimEnd();
      if (run.status !== 0 || actual !== expected) {
        failures++;
        console.error(count, file, program, {expected, actual, stderr:run.stderr});
      }
    }
  }
  console.log(`Chapters ${lower+1}-${upper}: ${count - failures}/${count} programs matched stdout`);
  assert.equal(count, upper - lower + (!part ? 59 : part === 6 ? 0 : upper - lower + Number(part === 1)));
  assert.equal(failures, 0);
} finally {
  fs.rmSync(tmp, {recursive:true, force:true});
}
