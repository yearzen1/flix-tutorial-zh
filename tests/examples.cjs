const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawnSync} = require('node:child_process');
const assert = require('node:assert/strict');

const jar = path.resolve(process.argv[2] || 'flix.jar');
const files = fs.readdirSync('src').filter(name => /^(\d\d-|answers)/.test(name));
assert.equal(files.length, 14);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'flix-book-'));
let count = 0;
try {
  for (const file of files) {
    const text = fs.readFileSync('src/' + file, 'utf8').replaceAll('\r\n', '\n');
    const examples = [...text.matchAll(/```flix\n([^`]+?)\n```\s*```text\n([\s\S]*?)\n```/g)];
    assert.equal(examples.length, text.split('```flix').length - 1, file);
    for (const [, program, expected] of examples) {
      fs.writeFileSync(path.join(tmp, 'Main.flix'), program + '\n');
      const run = spawnSync(process.env.FLIX_JAVA || 'java',
        ['-Dfile.encoding=UTF-8', '-jar', jar, 'Main.flix'],
        {cwd: tmp, encoding: 'utf8', timeout: 120000});
      if (run.error) throw run.error;
      assert.equal(run.status, 0, `${file}\n${program}\n${run.stdout}\n${run.stderr}`);
      assert.equal(run.stdout.replaceAll('\r\n', '\n').trimEnd(), expected, file);
      console.log(++count, file, 'OK');
    }
  }
  assert.ok(count >= 26);
} finally {
  fs.rmSync(tmp, {recursive:true, force:true});
}
