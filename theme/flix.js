(() => {
  'use strict';

  // 仅覆盖基础篇出现的词法。先识别字符串，避免把其中的 // 当成注释。
  function highlight(source) {
    const tokens = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\/|\b(?:def|let|if|else|and|or|not)\b|\b(?:true|false)\b|\b[A-Z]\w*\b|\b\d+(?:\.\d+)?(?:[if]\d+)?\b|[<>&]/g;
    const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    return source.replace(tokens, word => {
      if (/^[<>&]$/.test(word)) return escape(word);
      let kind = 'keyword';
      if (/^["']/.test(word)) kind = 'string';
      else if (word.startsWith('/')) kind = 'comment';
      else if (/^\d/.test(word)) kind = 'number';
      else if (/^[A-Z]/.test(word)) kind = 'type';
      else if (word === 'true' || word === 'false') kind = 'literal';
      return `<span class="hljs-${kind}">${escape(word)}</span>`;
    });
  }

  async function playground(source) {
    const stream = new Blob([source]).stream().pipeThrough(new CompressionStream('deflate-raw'));
    const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
    const q = btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
    return `https://play.flix.dev/?q=${q}`;
  }

  if (typeof document === 'undefined') {
    module.exports = {highlight, playground};
    return;
  }
  for (const code of document.querySelectorAll('pre > code.language-flix')) {
    const source = code.textContent;
    code.innerHTML = highlight(source);
    code.classList.add('hljs');
    const link = document.createElement('a');
    link.href = 'https://play.flix.dev/';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '复制代码后打开 Playground';
    code.closest('pre').after(link);
    playground(source).then(url => {
      link.href = url;
      link.textContent = '在 Playground 打开 ↗';
    }).catch(() => { /* 旧浏览器保留手动复制链接。 */ });
  }
})();
