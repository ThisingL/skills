(function () {
  'use strict';

  function init() {
    var root = document.documentElement;
    var lang = (root.lang || '').toLowerCase();
    var isZh = lang.indexOf('zh') === 0;
    var isZhHant = isZh && /(hant|tw|hk|mo)/.test(lang);

    function ui(name, fallback) {
      return root.getAttribute('data-ui-' + name) || fallback;
    }

    var labels = {
      copy: ui('copy', isZh ? (isZhHant ? '複製' : '复制') : 'Copy'),
      copied: ui('copied', isZh ? (isZhHant ? '已複製' : '已复制') : 'Copied'),
      copyFailed: ui('copy-failed', isZh ? (isZhHant ? '複製失敗' : '复制失败') : 'Copy failed'),
      copyAria: ui('copy-aria', isZh ? (isZhHant ? '複製程式碼' : '复制代码') : 'Copy code'),
      preview: ui('preview', isZh ? (isZhHant ? '放大預覽' : '放大预览') : 'Preview'),
      close: ui('close', isZh ? (isZhHant ? '關閉預覽' : '关闭预览') : 'Close preview'),
      navPrev: ui('nav-prev', isZh ? (isZhHant ? '向左捲動目錄' : '向左滚动目录') : 'Scroll tabs left'),
      navNext: ui('nav-next', isZh ? (isZhHant ? '向右捲動目錄' : '向右滚动目录') : 'Scroll tabs right')
    };

    // The progress bar is part of the shared chrome; create it if the page omits it.
    var progress = document.getElementById('progress');
    if (!progress) {
      progress = document.createElement('div');
      progress.id = 'progress';
      progress.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(progress, document.body.firstChild);
    }

    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
    var navSections = navLinks.map(function (a) {
      var href = a.getAttribute('href') || '';
      if (href.charAt(0) !== '#' || href.length < 2) return null;
      try {
        return document.querySelector(href);
      } catch (err) {
        return null;
      }
    }).filter(Boolean);

    var chromeNav = document.querySelector('body > .nav');
    var navScroller = chromeNav ? chromeNav.querySelector('.wrap') : null;
    var lastActiveHref = null;

    // Center the newly active entry in an overflowing nav; never touch the page scroll.
    function centerNavLink(link) {
      if (!navScroller) return;
      var overflow = navScroller.scrollWidth - navScroller.clientWidth;
      if (overflow <= 1) return;
      var box = navScroller.getBoundingClientRect();
      var item = link.getBoundingClientRect();
      var target = navScroller.scrollLeft + (item.left - box.left) - (box.width - item.width) / 2;
      target = Math.max(0, Math.min(overflow, target));
      if (Math.abs(target - navScroller.scrollLeft) < 2) return;
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (typeof navScroller.scrollTo === 'function') {
        navScroller.scrollTo({ left: target, behavior: reduce ? 'auto' : 'smooth' });
      } else {
        navScroller.scrollLeft = target;
      }
    }

    // Edge fades and step buttons exist only while the nav actually overflows.
    var navPrev = null;
    var navNext = null;

    function makeChevron(direction) {
      var path = direction < 0 ? 'M10 3.5 5.5 8l4.5 4.5' : 'M6 3.5 10.5 8 6 12.5';
      return '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="' + path + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }

    function stepNav(direction) {
      if (!navScroller) return;
      var max = navScroller.scrollWidth - navScroller.clientWidth;
      if (max <= 1) return;
      var delta = Math.round(navScroller.clientWidth * 0.6) * direction;
      var target = Math.max(0, Math.min(max, navScroller.scrollLeft + delta));
      if (target === navScroller.scrollLeft) return;
      if (typeof navScroller.scrollTo === 'function') {
        navScroller.scrollTo({ left: target, behavior: 'smooth' });
      } else {
        navScroller.scrollLeft = target;
      }
    }

    if (chromeNav && navScroller) {
      navPrev = document.createElement('button');
      navPrev.type = 'button';
      navPrev.className = 'nav-step nav-step-prev';
      navPrev.setAttribute('aria-label', labels.navPrev);
      navPrev.innerHTML = makeChevron(-1);
      navNext = document.createElement('button');
      navNext.type = 'button';
      navNext.className = 'nav-step nav-step-next';
      navNext.setAttribute('aria-label', labels.navNext);
      navNext.innerHTML = makeChevron(1);
      navPrev.addEventListener('click', function () { stepNav(-1); });
      navNext.addEventListener('click', function () { stepNav(1); });
      chromeNav.appendChild(navPrev);
      chromeNav.appendChild(navNext);
    }

    // Fade an edge only while that side still hides entries; fits leave no trace.
    function updateNavEdges() {
      if (!navScroller) return;
      var hidden = navScroller.scrollWidth - navScroller.clientWidth;
      var left = hidden > 1 && navScroller.scrollLeft > 1;
      var right = hidden > 1 && navScroller.scrollLeft < hidden - 1;
      navScroller.classList.toggle('is-fade-left', left);
      navScroller.classList.toggle('is-fade-right', right);
      if (!chromeNav) return;
      chromeNav.classList.toggle('has-step', hidden > 1);
      if (navPrev) navPrev.disabled = !left;
      if (navNext) navNext.disabled = !right;
    }

    if (navScroller) {
      navScroller.addEventListener('scroll', updateNavEdges, { passive: true });
      window.addEventListener('resize', updateNavEdges);
      updateNavEdges();
    }

    function updateReadingState() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) {
        var pct = max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0;
        progress.style.width = pct + '%';
      }
      if (!navSections.length) return;
      var current = navSections[0];
      // Match the browser's anchor landing position, including fractional CSS pixels.
      var barHeight = chromeNav ? chromeNav.getBoundingClientRect().height : 0;
      function landingLine(section) {
        var margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
        return Math.max(barHeight, margin);
      }
      if (window.scrollY >= max - 1) {
        // Multiple short final sections can share the same maximum scroll position.
        var target = document.querySelector(':target');
        if (navSections.indexOf(target) !== -1 && target.getBoundingClientRect().top >= landingLine(target) - 1) {
          current = target;
        } else if (max > 0) {
          current = navSections[navSections.length - 1];
        }
      } else {
        navSections.forEach(function (section) {
          if (section.getBoundingClientRect().top <= landingLine(section) + 1) current = section;
        });
      }
      navLinks.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + current.id;
        a.classList.toggle('active', on);
        if (on) { a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
      });
      if (current.id && current.id !== lastActiveHref) {
        lastActiveHref = current.id;
        var activeLink = null;
        navLinks.forEach(function (a) {
          if (!activeLink && a.getAttribute('href') === '#' + current.id) activeLink = a;
        });
        if (activeLink) centerNavLink(activeLink);
      }
    }

    window.addEventListener('scroll', updateReadingState, { passive: true });
    window.addEventListener('hashchange', updateReadingState);
    window.addEventListener('resize', updateReadingState);
    updateReadingState();

    // The page-chrome nav hides its surface and rule until it docks at the top.
    if (chromeNav) {
      var navDocked = null;
      var updateNavDock = function () {
        var docked = chromeNav.getBoundingClientRect().top <= 0;
        if (docked === navDocked) return;
        navDocked = docked;
        chromeNav.classList.toggle('is-undocked', !docked);
      };
      window.addEventListener('scroll', updateNavDock, { passive: true });
      window.addEventListener('resize', updateNavDock);
      updateNavDock();
    }

    // Tokenize fenced code by language so panels keep the canonical token colors.
    var CODE_LANGUAGES = {
      c: 'c', h: 'c', cc: 'c', cpp: 'c', cxx: 'c', hpp: 'c', hh: 'c',
      js: 'js', jsx: 'js', mjs: 'js', cjs: 'js', ts: 'js', tsx: 'js',
      py: 'py', sh: 'sh', bash: 'sh', zsh: 'sh',
      go: 'go', rs: 'rs', java: 'java', json: 'json'
    };
    var CODE_KEYWORDS = {
      c: 'auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while',
      js: 'const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of delete void null undefined true false async await yield try catch finally throw import export default',
      py: 'def class return if elif else for while in not and or is None True False import from as with try except finally raise yield lambda pass break continue assert global nonlocal del async await self',
      sh: 'if then else elif fi for while do done case esac function return export local echo cd exit set unset source sudo',
      go: 'break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var nil true false',
      rs: 'as break const continue crate else enum extern false fn for if impl in let loop match mod move mut pub ref return self static struct super trait true type unsafe use where while async await dyn',
      java: 'abstract boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long native new package private protected public return short static super switch synchronized this throw throws transient try void volatile while true false null',
      json: 'true false null'
    };

    function escapeCode(text) {
      return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function highlightCode(source, lang) {
      var kw = (CODE_KEYWORDS[lang] || '').trim().split(/\s+/).filter(Boolean).join('|');
      var kwGroup = kw ? '(\\b(?:' + kw + ')\\b)' : '(x^)';
      var str = '"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\'|`(?:\\\\.|[^`\\\\])*`';
      if (lang === 'py') str = '"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|' + str;
      var hash = lang === 'py' || lang === 'sh';
      var re = hash
        ? new RegExp('(#[^\\n]*)|(' + str + ')|(\\b\\d[\\w.]*\\b)|' + kwGroup + '|([A-Za-z_$][\\w$]*)(?=\\s*\\()', 'g')
        : new RegExp('(\\/\\*[\\s\\S]*?\\*\\/)|(\\/\\/[^\\n]*)|(' + str + ')|(\\b\\d[\\w.]*\\b)|' + kwGroup + '|([A-Za-z_$][\\w$]*)(?=\\s*\\()', 'g');

      var out = '';
      var last = 0;
      var m;
      while ((m = re.exec(source))) {
        out += escapeCode(source.slice(last, m.index));
        var cls = hash
          ? (m[1] ? 'tok-c' : m[2] ? 'tok-s' : m[3] ? 'tok-n' : m[4] ? 'tok-k' : 'tok-f')
          : ((m[1] || m[2]) ? 'tok-c' : m[3] ? 'tok-s' : m[4] ? 'tok-n' : m[5] ? 'tok-k' : 'tok-f');
        out += '<span class="' + cls + '">' + escapeCode(m[0]) + '</span>';
        last = re.lastIndex;
      }
      return out + escapeCode(source.slice(last));
    }

    function codeLanguage(pre) {
      var explicit = (pre.getAttribute('data-lang') || '').toLowerCase();
      if (explicit) return CODE_LANGUAGES[explicit] || '';
      var label = pre.getAttribute('data-label') || '';
      var match = /\.([a-z0-9]+)(?=[\s·,)]|$)/i.exec(label);
      if (!match) {
        var codeTag = pre.querySelector('code');
        var cls = /\blanguage-([a-z0-9]+)/i.exec(codeTag ? codeTag.className : '');
        if (!cls) return '';
        match = ['', cls[1]];
      }
      return CODE_LANGUAGES[match[1].toLowerCase()] || '';
    }

    // Auto-wrap code blocks in a labeled panel and inject a copy button.
    document.querySelectorAll('pre').forEach(function (pre) {
      if (pre.closest('.code-wrap')) return;
      var codeEl = pre.querySelector('code');
      var lang = codeLanguage(pre);
      if (lang && codeEl && !codeEl.querySelector('.tok-k,.tok-s,.tok-n,.tok-c,.tok-f')) {
        codeEl.innerHTML = highlightCode(codeEl.textContent, lang);
      }
      var wrap = document.createElement('div');
      wrap.className = 'code-wrap';
      var head = document.createElement('div');
      head.className = 'code-head';
      var dots = document.createElement('span');
      dots.className = 'code-dots';
      dots.innerHTML = '<i></i><i></i><i></i>';
      var label = document.createElement('span');
      label.className = 'code-label';
      label.textContent = pre.dataset.label || 'CODE';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-code';
      btn.textContent = labels.copy;
      btn.setAttribute('aria-label', labels.copyAria);
      btn.setAttribute('aria-live', 'polite');
      head.append(dots, label, btn);
      pre.parentNode.insertBefore(wrap, pre);
      wrap.append(head, pre);
    });

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.copy-code');
      if (!btn) return;
      var wrap = btn.closest('.code-wrap');
      var pre = wrap && wrap.querySelector('pre');
      if (!pre) return;
      var code = pre.innerText;

      function setState(state) {
        if (btn._copyTimer) {
          clearTimeout(btn._copyTimer);
          btn._copyTimer = null;
        }
        btn.classList.toggle('is-error', state === 'failed');
        btn.textContent = state === 'failed' ? labels.copyFailed : (state === 'copied' ? labels.copied : labels.copy);
        btn.setAttribute('aria-label', state === 'failed' ? labels.copyFailed : labels.copyAria);
        if (state !== 'copy') {
          btn._copyTimer = setTimeout(function () {
            btn.classList.remove('is-error');
            btn.textContent = labels.copy;
            btn.setAttribute('aria-label', labels.copyAria);
            btn._copyTimer = null;
          }, 1400);
        }
      }

      function legacyCopy() {
        var ta = document.createElement('textarea');
        ta.value = code;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '0';
        ta.style.left = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = false;
        try {
          ok = document.execCommand('copy');
        } catch (err) {
          ok = false;
        }
        document.body.removeChild(ta);
        btn.focus({ preventScroll: true });
        if (ok) { setState('copied'); } else { setState('failed'); }
      }

      if (navigator.clipboard && window.isSecureContext) {
        try {
          var pending = navigator.clipboard.writeText(code);
          if (pending && typeof pending.then === 'function') {
            pending.then(function () { setState('copied'); }, legacyCopy);
          } else {
            legacyCopy();
          }
        } catch (err) {
          legacyCopy();
        }
      } else {
        legacyCopy();
      }
    });

    // Image / diagram lightbox. The shell is created only when a zoomable element exists.
    var interactive = 'a, button, input, select, textarea, label, summary, [contenteditable], [role="button"], [role="slider"]';
    var zoomables = Array.prototype.slice.call(document.querySelectorAll('main img, [data-zoom]')).filter(function (el) {
      // Linked images and images inside controls keep their native action.
      if (el.parentElement.closest(interactive)) return false;
      return !el.matches('img') || !el.parentElement.closest('[data-zoom]');
    });
    if (!zoomables.length) return;

    var lightbox = document.getElementById('lightbox');
    if (!lightbox) {
      lightbox = document.createElement('div');
      lightbox.id = 'lightbox';
      lightbox.className = 'lightbox';
      lightbox.hidden = true;
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-label', labels.preview);
      document.body.appendChild(lightbox);
    } else {
      lightbox.classList.add('lightbox');
      lightbox.hidden = true;
      if (!lightbox.hasAttribute('role')) lightbox.setAttribute('role', 'dialog');
      if (!lightbox.hasAttribute('aria-modal')) lightbox.setAttribute('aria-modal', 'true');
      if (!lightbox.hasAttribute('aria-label') && !lightbox.hasAttribute('aria-labelledby')) {
        lightbox.setAttribute('aria-label', labels.preview);
      }
    }

    var lightboxStage = document.getElementById('lightbox-stage');
    if (!lightboxStage) {
      lightboxStage = document.createElement('div');
      lightboxStage.id = 'lightbox-stage';
      lightboxStage.className = 'lightbox-stage';
      lightbox.appendChild(lightboxStage);
    }

    var lightboxClose = lightbox.querySelector('.lightbox-close');
    if (!lightboxClose) {
      lightboxClose = document.createElement('button');
      lightboxClose.type = 'button';
      lightboxClose.className = 'lightbox-close';
      lightboxClose.textContent = '×';
      lightboxClose.setAttribute('aria-label', labels.close);
      lightbox.insertBefore(lightboxClose, lightbox.firstChild);
    }

    var lastFocus = null;
    var cloneSeq = 0;

    // Rename every ID inside the clone so it cannot collide with the original SVG.
    function uniqueIds(scope) {
      var nodes = Array.prototype.slice.call(scope.querySelectorAll('[id]'));
      if (!nodes.length) return;
      var map = Object.create(null);
      var prefix = 'lb' + (++cloneSeq) + '-';
      nodes.forEach(function (node) {
        var oldId = node.id;
        if (!oldId || map[oldId]) return;
        map[oldId] = prefix + oldId;
        node.id = map[oldId];
      });
      var elements = [scope].concat(Array.prototype.slice.call(scope.querySelectorAll('*')));
      elements.forEach(function (el) {
        Array.prototype.slice.call(el.attributes).forEach(function (attr) {
          var name = attr.name;
          var value = attr.value;
          if ((name === 'href' || name === 'xlink:href') && value.charAt(0) === '#') {
            var id = value.slice(1);
            if (map[id]) el.setAttribute(name, '#' + map[id]);
            return;
          }
          if (name === 'aria-labelledby' || name === 'aria-describedby') {
            var next = value.split(/\s+/).map(function (id) { return map[id] || id; }).join(' ');
            if (next !== value) el.setAttribute(name, next);
            return;
          }
          if (value.indexOf('url(') !== -1) {
            var replaced = value.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, function (match, quote, id) {
              return map[id] ? 'url(' + quote + '#' + map[id] + quote + ')' : match;
            });
            if (replaced !== value) el.setAttribute(name, replaced);
          }
        });
      });
    }

    function openLightbox(target) {
      var source = target.matches('img, svg') ? target : (target.querySelector('img, svg') || target);
      var clone = source.cloneNode(true);
      clone.removeAttribute('id');
      clone.removeAttribute('data-zoom');
      clone.removeAttribute('tabindex');
      if (!clone.matches('img, svg')) clone.removeAttribute('role');
      if (clone.classList) clone.classList.remove('zoomable');
      uniqueIds(clone);
      lightboxStage.replaceChildren(clone);
      lightbox.hidden = false;
      document.body.classList.add('lightbox-open');
      lastFocus = target;
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      lightboxStage.replaceChildren();
      document.body.classList.remove('lightbox-open');
      if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true });
      lastFocus = null;
    }

    zoomables.forEach(function (el) {
      el.classList.add('zoomable');
      if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
      el.addEventListener('click', function (e) {
        var control = e.target.closest(interactive);
        if (e.defaultPrevented || (control && control !== el)) return;
        e.preventDefault();
        e.stopPropagation();
        openLightbox(el);
      });
      el.addEventListener('keydown', function (e) {
        if (e.defaultPrevented || e.target !== el || el.matches('button, a')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(el);
        }
      });
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    lightboxClose.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'Tab') {
        var stops = lightbox.querySelectorAll('button:enabled, a[href], [tabindex="0"]');
        var first = stops[0] || lightboxClose;
        var last = stops[stops.length - 1] || lightboxClose;
        if (!lightbox.contains(document.activeElement) || document.activeElement === (e.shiftKey ? first : last)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
