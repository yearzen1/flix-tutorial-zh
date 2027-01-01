(() => {
  'use strict';

  // 先识别字符串，避免把其中的 // 当成注释。
  function highlight(source) {
    const tokens = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\/|\b(?:def|let|if|else|and|or|not|enum|match|case|region|foreach|forM|yield|pub|mod|trait|instance|with|eff|run|handler|spawn|import|new|query|select|from|inject|into|use)\b|\b(?:true|false)\b|\b[A-Z]\w*\b|\b\d+(?:\.\d+)?(?:[if]\d+)?\b|[<>&]/g;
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

  // mdBook 的英文分词器会丢掉汉字和部分关键词。复用原索引中的正文与锚点。
  const index = window.elasticlunr?.Index?.prototype;
  if (index?.search) {
    const search = index.search;
    index.search = function (query, options) {
      if (typeof query !== 'string') return search.call(this, query, options);
      const term = query.trim().toLowerCase();
      if (!term) return [];
      if (!/\p{Script=Han}/u.test(term)) {
        const results = search.call(this, query, options);
        if (results.length) return results;
      }
      const matches = [];
      for (const [ref, doc] of Object.entries(this.documentStore.docs)) {
        const score = doc.title.toLowerCase().includes(term) ? 2 :
          doc.body.toLowerCase().includes(term) ? 1 : 0;
        if (score) matches.push({ref, doc, score});
      }
      return matches.sort((a, b) => b.score - a.score);
    };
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
