/* 知己 · 脚本。只做五件事：页头分隔线、菜单、图文显现、动画播放、阅读进度。
   不采集、不存储、不联网。 */
(function () {
  'use strict';
  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var hasIO = 'IntersectionObserver' in window;

  /* 页头：滚动后显示分隔线 */
  var header = doc.querySelector('[data-header]');
  if (header && hasIO) {
    var sentinel = doc.createElement('div');
    sentinel.className = 'header-sentinel';
    sentinel.setAttribute('aria-hidden', 'true');
    header.parentNode.insertBefore(sentinel, header);
    new IntersectionObserver(function (entries) {
      header.classList.toggle('is-scrolled', !entries[0].isIntersecting);
    }).observe(sentinel);
  }

  /* 菜单（窄屏） */
  var toggle = doc.querySelector('[data-nav-toggle]');
  if (toggle && header) {
    var setOpen = function (open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', function () {
      setOpen(!header.classList.contains('is-open'));
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* 快速离开：不把当前页留在历史记录里 */
  var exitLink = doc.querySelector('[data-quick-exit]');
  if (exitLink) {
    exitLink.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      window.location.replace(exitLink.href);
    });
  }

  /* 显现：只有带 .reveal 的图片和图表会用到 */
  var reveal = doc.querySelectorAll('.reveal');
  if (!hasIO || reduce.matches) {
    reveal.forEach(function (el) {
      el.classList.add('is-in');
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    reveal.forEach(function (el) {
      io.observe(el);
    });
  }

  /* 动画：进入视口才加载和播放；系统要求减少动态时不自动播放；始终可以暂停 */
  doc.querySelectorAll('[data-loop]').forEach(function (video) {
    var frame = video.parentNode;
    var button = frame.querySelector('[data-video-toggle]');
    var inView = !hasIO;
    var loaded = false;
    var want = !reduce.matches; // 用户或系统对“要不要播”的意愿，与“在不在视口里”分开记

    var sync = function (playing) {
      frame.toggleAttribute('data-playing', playing);
      if (!button) return;
      button.setAttribute('aria-pressed', String(!playing));
      button.querySelector('.v-text').textContent = playing ? video.dataset.pause : video.dataset.play;
    };
    var run = function () {
      if (!loaded) {
        video.src = video.dataset.src;
        loaded = true;
      }
      var pending = video.play();
      if (pending && pending.catch) pending.catch(function () { sync(false); });
      sync(true);
    };
    var stop = function () {
      if (loaded) video.pause();
      sync(false);
    };
    var update = function () {
      if (want && inView) run();
      else stop();
    };

    if (hasIO) {
      new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          update();
        },
        { threshold: 0.2 }
      ).observe(video);
    }
    if (button) {
      button.hidden = false;
      button.addEventListener('click', function () {
        want = !frame.hasAttribute('data-playing');
        update();
      });
    }
    var onMotionChange = function () {
      want = !reduce.matches;
      update();
    };
    if (reduce.addEventListener) reduce.addEventListener('change', onMotionChange);
    else if (reduce.addListener) reduce.addListener(onMotionChange);
    sync(false);
  });

  /* 阅读进度与目录高亮（只在文章页） */
  var bar = doc.querySelector('[data-progress]');
  var ticking = false;
  var paint = function () {
    ticking = false;
    var el = doc.documentElement;
    var max = el.scrollHeight - el.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? el.scrollTop / max : 0) + ')';
  };
  if (bar) {
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(paint);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    paint();
  }

  var toc = doc.querySelector('.article-side .toc');
  var headings = doc.querySelectorAll('.article-body h2[id]');
  if (toc && hasIO && headings.length) {
    var links = {};
    toc.querySelectorAll('a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
    });
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          Object.keys(links).forEach(function (key) {
            links[key].classList.toggle('is-active', key === en.target.id);
          });
        });
      },
      { rootMargin: '-68px 0px -75% 0px' }
    );
    headings.forEach(function (h) {
      spy.observe(h);
    });
  }
})();
