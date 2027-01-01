// 需要 jsdom 26。运行：node --test tests/layout.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { JSDOM } = require('jsdom');
const file = require('node:path').join(__dirname, '../tools/flix-playground.user.js');
const source = existsSync(file) ? readFileSync(file, 'utf8') : '';

test('异步加载、拖动、交换、刷新和边界', async t => {
  const { window: w } = new JSDOM('<div id="root"></div>', {
    url: 'https://play.flix.dev/', runScripts: 'outside-only'
  });
  t.after(() => w.close());
  const doc = w.document;
  const root = doc.querySelector('#root');
  const load = async () => {
    root.replaceChildren();
    w.eval(source);
    root.innerHTML = '<div class="menu-right"></div><div class="page"><div class="left-pane"></div><div class="right-pane"></div></div>';
    await Promise.resolve();
    return doc.querySelector('[role=separator]');
  };
  let bar = await load();
  assert.ok(bar, '应显示分隔条');
  const page = bar.parentElement;
  assert.equal(page.style.gridTemplateColumns, '40fr 16px 60fr');
  assert.equal(doc.querySelector('.left-pane').style.gridColumn, '3');
  bar.setPointerCapture = () => {};
  page.getBoundingClientRect = () => ({left: 0, width: 1016});
  const pointer = (type, clientX) => bar.dispatchEvent(Object.assign(
    new w.MouseEvent(type, {clientX}), {pointerId: 1}));
  pointer('pointerdown', 408);
  pointer('pointermove', 308);
  pointer('lostpointercapture', 308);
  assert.equal(page.style.gridTemplateColumns, '30fr 16px 70fr');
  doc.querySelector('.flix-swap').click();
  assert.equal(page.style.gridTemplateColumns, '70fr 16px 30fr');
  bar = await load();
  assert.equal(doc.querySelector('.left-pane').style.gridColumn, '1');
  assert.equal(bar.parentElement.style.gridTemplateColumns, '70fr 16px 30fr');
  for (let i = 0; i < 15; i++)
    bar.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'ArrowRight'}));
  assert.equal(bar.getAttribute('aria-valuenow'), '80');
  w.localStorage.setItem(w.localStorage.key(0), 'invalid');
  assert.equal((await load()).getAttribute('aria-valuenow'), '40');
  Object.defineProperty(w, 'localStorage', {get() { throw Error('blocked'); }});
  assert.equal((await load()).getAttribute('aria-valuenow'), '40');
});

test('同步字号、快捷键、滚轮、旧配置和刷新', t => {
  function open(settings) {
    const {window: w} = new JSDOM(`<div class="menu-right"></div><div class="page">
      <div class="left-pane"><div class="ace_editor"></div></div>
      <div class="right-pane"><div class="right-pane-top"><code><pre>42</pre></code></div></div>
      </div>`, {url: 'https://play.flix.dev/', runScripts: 'outside-only'});
    t.after(() => w.close());
    w.localStorage.setItem('flix-split-layout-v1', settings);
    w.eval(source);
    return w;
  }
  const w = open('{"left":35,"editorLeft":false}');
  const doc = w.document;
  function check(win, size) {
    for (const selector of ['.ace_editor', 'code', 'pre']) {
      assert.equal(win.getComputedStyle(win.document.querySelector(selector)).fontSize, `${size}px`, selector);
    }
  }
  check(w, 18);
  const [minus, reset, plus] = doc.querySelectorAll('.flix-font button');
  plus.click();
  check(w, 20);
  check(open(w.localStorage.getItem('flix-split-layout-v1')), 20);
  assert.equal(doc.querySelector('[role=separator]').getAttribute('aria-valuenow'), '35');
  const key = key => doc.dispatchEvent(new w.KeyboardEvent('keydown', {key, ctrlKey:true, bubbles:true}));
  key('+');
  check(w, 22);
  key('-');
  check(w, 20);
  key('0');
  check(w, 18);
  for (const ctrlKey of [true, false])
    doc.querySelector('pre').dispatchEvent(new w.WheelEvent('wheel', {ctrlKey, deltaY:-100, bubbles:true}));
  check(w, 20);
  for (let i = 0; i < 20; i++) plus.click();
  check(w, 48);
  for (let i = 0; i < 20; i++) minus.click();
  check(w, 12);
  reset.click();
  check(w, 18);
});
