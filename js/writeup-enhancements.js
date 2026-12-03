(function () {
  'use strict';
  const body = document.querySelector('.writeup-body');
  if (!body) return;

  body.querySelectorAll('h2[id], h3[id]').forEach(h => {
    if (h.querySelector('.heading-anchor')) return;
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.className = 'heading-anchor';
    a.textContent = '#';
    a.setAttribute('aria-label', 'Link to this section');
    h.appendChild(a);
  });

  body.querySelectorAll('pre').forEach(pre => {
    if (pre.parentElement?.classList.contains('code-shell')) return;

    const shell = document.createElement('div');
    shell.className = 'code-shell';
    pre.parentNode.insertBefore(shell, pre);
    shell.appendChild(pre);

    const lang = pre.dataset.lang || pre.querySelector('code')?.className.match(/language-(\w+)/)?.[1];
    if (lang) {
      const label = document.createElement('span');
      label.className = 'lang-label';
      label.textContent = lang;
      shell.appendChild(label);
    }

    const btn = document.createElement('button');
    btn.className = 'copy-code-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Copy code to clipboard');
    btn.innerHTML = '<i class="fas fa-copy" aria-hidden="true"></i>';
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code') || pre;
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i>';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-copy" aria-hidden="true"></i>';
          btn.classList.remove('copied');
        }, 1600);
      } catch {}
    });
    shell.appendChild(btn);
  });

  const sections = body.querySelectorAll('[id]');
  const tocLinks = document.querySelectorAll('.toc-grid a[href^="#"]');
  if (sections.length && tocLinks.length) {
    const byId = new Map();
    tocLinks.forEach(l => byId.set(l.getAttribute('href').slice(1), l));

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        tocLinks.forEach(l => l.classList.toggle('active', l === byId.get(id)));
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });

    sections.forEach(s => observer.observe(s));
  }

  const meta = document.querySelector('.writeup-meta');
  if (meta && !meta.querySelector('.reading-time')) {
    const words = (body.innerText || '').trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / 200));
    const tag = document.createElement('span');
    tag.className = 'meta-tag reading-time';
    tag.innerHTML = `<i class="fas fa-book-open" aria-hidden="true"></i> ${minutes} min read`;
    meta.appendChild(tag);
  }
})();
