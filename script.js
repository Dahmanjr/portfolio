/* Video slots.
   Each project has a poster and a data-video path. When a file exists at that
   path, the poster is replaced with a player and the slot label is removed.
   When it does not, the poster stays and the slot label shows the exact path. */
(function () {
  var slots = document.querySelectorAll('.video[data-video]');

  Array.prototype.forEach.call(slots, function (slot) {
    var src = slot.getAttribute('data-video');
    if (!src) return;

    fetch(src, { method: 'HEAD' })
      .then(function (res) {
        var type = res.headers.get('content-type') || '';
        if (!res.ok || type.indexOf('video') !== 0) return;

        var frame = slot.querySelector('.video__frame');
        var poster = slot.querySelector('img');
        var video = document.createElement('video');

        video.src = src;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        if (poster) {
          video.poster = poster.getAttribute('src');
          video.setAttribute('aria-label', poster.getAttribute('alt') || 'Screen recording');
        }

        frame.innerHTML = '';
        frame.appendChild(video);
        slot.classList.add('has-video');
      })
      .catch(function () {
        /* no file yet, or opened from disk: the poster stays */
      });
  });
})();

/* Theme switch. One control, two variants: light (default) and dark.
   The choice is remembered in localStorage; ?theme=dark or ?theme=light
   forces one for a link or a screenshot. */
(function () {
  var root = document.documentElement;
  var button = document.getElementById('themeToggle');
  var meta = document.querySelector('meta[name="theme-color"]');

  function paint(theme) {
    root.setAttribute('data-theme', theme);
    var dark = theme === 'dark';
    if (meta) meta.setAttribute('content', dark ? '#121110' : '#f6f2ec');
    if (button) {
      button.textContent = dark ? 'Light' : 'Dark';
      button.setAttribute('aria-pressed', dark ? 'true' : 'false');
      button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  paint(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (button) {
    button.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      paint(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }
})();
