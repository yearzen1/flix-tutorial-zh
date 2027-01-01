// ==UserScript==
// @name         Flix Playground 右侧编辑器
// @namespace    local.flix.playground
// @version      1.1.0
// @description  左侧显示输出，右侧写代码；支持同步缩放字号、拖动、交换左右和记住设置。
// @match        https://play.flix.dev/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const key = 'flix-split-layout-v1';
  const dividerWidth = 16;
  const defaultSize = 18;
  const minSize = 12;
  const maxSize = 48;
  let fontSize = defaultSize;
  let left = 40;
  let editorLeft = false;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Number.isInteger(saved?.left) && saved.left >= 20 && saved.left <= 80 &&
        typeof saved.editorLeft === 'boolean') {
      left = saved.left;
      editorLeft = saved.editorLeft;
      if (Number.isInteger(saved.fontSize) && saved.fontSize >= minSize &&
          saved.fontSize <= maxSize && saved.fontSize % 2 === 0) {
        fontSize = saved.fontSize;
      }
    }
  } catch { /* 无法读取配置时使用默认布局。 */ }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({ left, editorLeft, fontSize }));
    } catch { /* 禁止存储时仍可调整当前页面。 */ }
  }

  function mount() {
    const page = document.querySelector('.page');
    const editor = page?.querySelector(':scope > .left-pane');
    const output = page?.querySelector(':scope > .right-pane');
    const menu = document.querySelector('.menu-right');
    if (!editor || !output || !menu) return;
    observer.disconnect();
    if (page.classList.contains('flix-split')) return;

    const style = document.createElement('style');
    style.textContent = `
      .page.flix-split {
        display: grid;
        grid-template-rows: minmax(0, 1fr);
        block-size: max(14rem, calc(100dvh - 5.3rem));
      }
      .flix-split > :is(.left-pane, .right-pane) {
        margin: 0;
        inline-size: auto;
        min-inline-size: 0;
        block-size: auto;
        min-block-size: 0;
        grid-row: 1;
      }
      .flix-split > .right-pane { padding-inline: 1rem; overflow: auto; }
      .flix-divider {
        grid-area: 1 / 2;
        display: grid;
        place-items: center;
        cursor: col-resize;
        touch-action: none;
        user-select: none;
        color: var(--text-muted, currentColor);
      }
      .flix-divider::before {
        content: "";
        inline-size: 4px;
        block-size: 3rem;
        background: currentColor;
        border-radius: 4px;
        opacity: .55;
      }
      .flix-divider:is(:hover, :focus-visible, :active)::before { opacity: 1; }
      .flix-swap { margin-inline: .5rem; white-space: nowrap; }
      .menu:has(.flix-font), .menu-right:has(.flix-font) { flex-wrap: wrap; row-gap: .4rem; }
      .flix-font { white-space: nowrap; font-variant-numeric: tabular-nums; }
      .flix-split .right-pane-top pre { line-height: 1.5; }
    `;
    document.head.append(style);
    page.classList.add('flix-split');

    const swap = document.createElement('button');
    swap.type = 'button';
    swap.className = 'btn btn-light flix-swap';
    swap.textContent = '交换左右';
    menu.prepend(swap);

    const controls = document.createElement('div');
    controls.className = 'btn-group btn-group-sm flix-font';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '代码和输出字号');
    swap.before(controls);
    const fontStyle = document.createElement('style');
    document.head.append(fontStyle);

    function fontButton(label, title, action) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-light';
      button.textContent = label;
      button.title = title;
      button.onclick = action;
      controls.append(button);
      return button;
    }
    const minus = fontButton('A−', '缩小字号 (Ctrl + -)', () => setSize(fontSize - 2));
    const reset = fontButton('', '恢复默认字号 (Ctrl + 0)', () => setSize(defaultSize));
    const plus = fontButton('A+', '放大字号 (Ctrl + +)', () => setSize(fontSize + 2));

    function setSize(size) {
      const next = Math.max(minSize, Math.min(maxSize, size));
      if (next !== fontSize) {
        fontSize = next;
        save();
      }
      minus.disabled = fontSize === minSize;
      plus.disabled = fontSize === maxSize;
      reset.textContent = `${fontSize}px`;
      // 覆盖 Ace 的内联字号，也适用于运行后重新创建的输出节点。
      fontStyle.textContent = `
        .flix-split .ace_editor, .flix-split .right-pane-top :is(code, pre) {
          font-size: ${fontSize}px !important;
        }`;
      const ace = editor.querySelector('.ace_editor')?.env?.editor;
      ace?.setFontSize(fontSize);
      ace?.resize(true);
    }
    setSize(fontSize);

    window.addEventListener('keydown', event => {
      if (!event.ctrlKey || event.altKey || event.metaKey) return;
      if (!['+', '=', '-', '0'].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      setSize(event.key === '0' ? defaultSize : fontSize + (event.key === '-' ? -2 : 2));
    }, true);
    page.addEventListener('wheel', event => {
      if (!event.ctrlKey || !event.deltaY) return;
      event.preventDefault();
      event.stopPropagation();
      setSize(fontSize - 2 * Math.sign(event.deltaY));
    }, {capture: true, passive: false});

    const bar = document.createElement('div');
    bar.className = 'flix-divider';
    bar.tabIndex = 0;
    bar.title = '拖动或按左右方向键调整宽度';
    bar.setAttribute('role', 'separator');
    bar.setAttribute('aria-label', '左栏宽度');
    bar.setAttribute('aria-orientation', 'vertical');
    bar.setAttribute('aria-valuemin', '20');
    bar.setAttribute('aria-valuemax', '80');
    page.append(bar);

    function render(percent) {
      left = Math.max(20, Math.min(80, Math.round(percent)));
      page.style.gridTemplateColumns = `${left}fr ${dividerWidth}px ${100 - left}fr`;
      editor.style.gridColumn = editorLeft ? '1' : '3';
      output.style.gridColumn = editorLeft ? '3' : '1';
      bar.setAttribute('aria-valuenow', String(left));
      bar.setAttribute('aria-valuetext', `${left}%`);
    }
    swap.onclick = () => {
      editorLeft = !editorLeft;
      render(100 - left);
      save();
    };
    bar.onkeydown = event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      render(left + (event.key === 'ArrowLeft' ? -1 : 1));
      save();
    };

    let drag;
    bar.addEventListener('pointerdown', event => {
      if (event.button !== 0 || drag) return;
      bar.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, left };
    });
    bar.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId) return;
      const width = page.getBoundingClientRect().width - dividerWidth;
      if (width > 0) render(drag.left + 100 * (event.clientX - drag.x) / width);
    });
    bar.addEventListener('lostpointercapture', event => {
      if (drag?.id !== event.pointerId) return;
      drag = undefined;
      save();
    });
    render(left);
    if (window.ResizeObserver) {
      new ResizeObserver(() => {
        editor.querySelector('.ace_editor')?.env?.editor?.resize();
      }).observe(editor);
    }
  }

  const observer = new MutationObserver(mount);
  observer.observe(document.body, { childList: true, subtree: true });
  mount();
})();
