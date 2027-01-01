const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {inflateRawSync} = require('node:zlib');
const read = path => fs.readFileSync(path, 'utf8');

test('六篇 127 章、练习与独立解答', () => {
  assert.ok(fs.existsSync('src/SUMMARY.md'), '缺少目录');
  const chapters = [...read('src/SUMMARY.md').matchAll(/\((\d{2,3}-[\w-]+\.md)\)/g)];
  assert.equal(chapters.length, 127);
  const answers = ['',2,3,4,5].map(part => read(`src/answers${part}.md`)).join('\n');
  chapters.forEach(([, name], i) => {
    const number = name.split('-')[0];
    assert.equal(Number(number), i + 1);
    const text = read('src/' + name);
    for (const item of ['## 写法', '```flix', '```text', '易错', '小结', '## 练习', 'https://doc.flix.dev/'])
      assert.ok(text.includes(item), `${name}: ${item}`);
    if (i < 58) {
      const solution = answers.split(`## ${number} `)[1]?.split('\n## ')[0];
      assert.ok(solution?.includes('```flix') && solution?.includes('```text'), name);
    } else {
      const solution = read('src/answers6.md').split(`## ${number} `)[1]?.split('\n## ')[0];
      assert.ok(solution?.trim().length > 30, name);
    }
    const html = read('book/' + name.replace('.md', '.html'));
    assert.match(html, /language-flix/);
    assert.match(html, /flix(?:-[\da-f]+)?\.js/);
  });
});

test('术语对照与全书效应译名', () => {
  for (const name of fs.readdirSync('src').filter(n => n.endsWith('.md')))
    assert.ok(!read('src/' + name).includes('效果'), name);
  for (const term of ['效应多态', '多态效应', '续延', '副作用', '关联效应'])
    assert.ok(read('src/glossary.md').includes(term), term);
});

test('高级语法关键字获得高亮', () => {
  const {highlight} = require('../theme/flix.js');
  for (const word of 'enum match case region foreach forM yield pub mod trait instance with eff run handler spawn import new query select from'.split(' '))
    assert.match(highlight(word), /hljs-keyword/, word);
});

test('静态站点含搜索和复制资源', () => {
  assert.ok(fs.existsSync('book/index.html'));
  for (const prefix of ['searchindex', 'clipboard'])
    assert.ok(fs.readdirSync('book').some(name => name.startsWith(prefix)), prefix);
});

test('生成的搜索索引支持中文和 let，保留普通英文查询', () => {
  const vm = require('node:vm');
  const asset = (prefix, dir = 'book') => `${dir}/${fs.readdirSync(dir).find(n => n.startsWith(prefix))}`;
  const window = {search:{}, elasticlunr:require('../' + asset('elasticlunr'))};
  vm.runInNewContext(read(asset('searchindex')), {window});
  vm.runInNewContext(read(asset('flix', 'book/theme')), {window, document:{querySelectorAll:()=>[]}});
  const index = window.elasticlunr.Index.load(window.search.index);
  for (const term of ['变量遮蔽', '优惠', 'let', 'println']) {
    const results = index.search(term, window.search.search_options);
    assert.ok(results.some(r => window.search.doc_urls[r.ref] && r.doc.body !== undefined), term);
  }
});

test('高亮保留源码，在线链接可无损解码', async () => {
  assert.ok(fs.existsSync('theme/flix.js'));
  const {highlight, playground} = require('../theme/flix.js');
  const source = 'def main(): Unit \\ IO =\n    println("中文 < & >") // 练习\n';
  const html = highlight(source);
  assert.match(html, /hljs-keyword/);
  assert.ok(html.includes('&lt;'));
  assert.equal(html.replace(/<[^>]*>/g, '').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&'), source);
  const url = new URL(await playground(source));
  assert.equal(url.origin, 'https://play.flix.dev');
  assert.equal(inflateRawSync(Buffer.from(url.searchParams.get('q'), 'base64url')).toString(), source);
});

test('整书打印页的全部示例均可生成 Playground 链接', async () => {
  const {playground} = require('../theme/flix.js');
  const blocks = [...read('book/print.html').matchAll(/<code class="language-flix">([^<]*)<\/code>/g)];
  assert.equal(blocks.length, 186);
  for (const [, escaped] of blocks) {
    const code = escaped.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&amp;', '&');
    const url = new URL(await playground(code));
    assert.equal(inflateRawSync(Buffer.from(url.searchParams.get('q'), 'base64url')).toString(), code);
  }
});

test('检查离线页面、资源与章节锚点', () => {
  const pages = new Map(fs.readdirSync('book').filter(f => f.endsWith('.html')).map(f => [f, read('book/' + f)]));
  for (const [file, html] of pages) {
    for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(?:[a-z]+:|\/)/i.test(link)) continue;
      const [path, anchor] = decodeURIComponent(link).split('#');
      assert.ok(fs.existsSync('book/' + (path || file)), `${file}: ${link}`);
      if (anchor) assert.ok(pages.get(path || file)?.includes(`id="${anchor}"`), `${file}: ${link}`);
    }
  }
});
