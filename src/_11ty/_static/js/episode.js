// An episode page: a YouTube player loaded on first use, chapters and
// timestamps that seek it, a transcript that follows playback, and a search
// over the transcript. Without this script the transcript, chapters and
// timestamp links (to YouTube) all still work.
(function () {
  var main = document.querySelector("main.ep");
  if (!main) return;
  var videoId = main.getAttribute("data-video");
  var duration = parseFloat(main.getAttribute("data-duration")) || 0;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var segs = Array.prototype.slice.call(document.querySelectorAll(".ep-s"));
  var paras = Array.prototype.slice.call(document.querySelectorAll(".ep-p"));
  var chLinks = Array.prototype.slice.call(document.querySelectorAll(".ep-ch-list a"));
  var scaleSegs = Array.prototype.slice.call(document.querySelectorAll(".ep-scale-seg"));
  var segTimes = segs.map(function (s) { return parseFloat(s.getAttribute("data-t")); });
  var chTimes = chLinks.map(function (a) { return parseFloat(a.getAttribute("data-t")); });

  function clock(t) {
    t = Math.max(0, Math.floor(t));
    var h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    var mm = h ? String(m).padStart(2, "0") : String(m);
    return (h ? h + ":" : "") + mm + ":" + String(s).padStart(2, "0");
  }

  // Last index whose time is at or before t.
  function indexAt(times, t) {
    var lo = 0, hi = times.length - 1, found = -1;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (times[mid] <= t + 0.05) { found = mid; lo = mid + 1; } else hi = mid - 1;
    }
    return found;
  }

  // ---------- Following playback ----------

  var follow = true;
  var programmaticScroll = false;
  var followBtn = document.querySelector(".ep-follow");
  var resumeBtn = document.querySelector(".ep-resume");
  var nowLabel = document.querySelector(".ep-now");
  var headMark = document.querySelector(".ep-head-mark");
  var curSeg = null, curPara = null, curCh = -1;
  var playing = false;

  function setFollow(on) {
    follow = on;
    if (followBtn) followBtn.setAttribute("aria-pressed", on ? "true" : "false");
    updateResume();
  }

  function updateResume() {
    if (!resumeBtn) return;
    var away = playing && curPara && !follow;
    resumeBtn.hidden = !away;
  }

  function inView(el) {
    var r = el.getBoundingClientRect();
    var top = stickyOffset();
    return r.top >= top && r.bottom <= window.innerHeight - 16;
  }

  // On narrow screens the playing video sticks to the top of the viewport.
  function stickyOffset() {
    var stage = document.querySelector(".ep-screen");
    if (!stage || !document.body.classList.contains("ep-live")) return 0;
    var cs = getComputedStyle(stage);
    return cs.position === "sticky" ? stage.getBoundingClientRect().bottom : 0;
  }

  function scrollToEl(el, smooth) {
    var r = el.getBoundingClientRect();
    var off = stickyOffset();
    var target = window.scrollY + r.top - off - Math.max(24, (window.innerHeight - off) * 0.28);
    programmaticScroll = true;
    window.scrollTo({ top: target, behavior: smooth && !reduceMotion ? "smooth" : "auto" });
    setTimeout(function () { programmaticScroll = false; }, smooth ? 900 : 50);
  }

  function mark(t) {
    var si = indexAt(segTimes, t);
    var seg = si >= 0 ? segs[si] : null;
    if (seg !== curSeg) {
      if (curSeg) curSeg.classList.remove("is-now");
      if (seg) seg.classList.add("is-now");
      curSeg = seg;
      var para = seg ? seg.closest(".ep-p") : null;
      if (para !== curPara) {
        if (curPara) curPara.classList.remove("is-now");
        if (para) para.classList.add("is-now");
        curPara = para;
        if (para && follow && playing && !searching() && !inView(para)) scrollToEl(para, true);
      }
    }
    var ci = indexAt(chTimes, t);
    if (ci !== curCh) {
      chLinks.forEach(function (a, i) {
        if (i === ci) a.setAttribute("aria-current", "time"); else a.removeAttribute("aria-current");
      });
      scaleSegs.forEach(function (s, i) { s.classList.toggle("is-now", i === ci); });
      curCh = ci;
    }
    if (headMark && duration) {
      headMark.hidden = false;
      headMark.style.left = Math.min(100, (t / duration) * 100) + "%";
    }
    if (nowLabel) {
      nowLabel.hidden = false;
      nowLabel.textContent = clock(t) + " of " + clock(duration);
    }
    updateResume();
  }

  // A scroll the reader makes stops the transcript from following.
  function readerScrolled() {
    if (programmaticScroll || !playing) return;
    if (follow) setFollow(false);
  }
  window.addEventListener("wheel", readerScrolled, { passive: true });
  window.addEventListener("touchmove", readerScrolled, { passive: true });
  window.addEventListener("keydown", function (e) {
    if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key) && !/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(e.target.tagName)) readerScrolled();
  });

  if (followBtn) followBtn.addEventListener("click", function () {
    setFollow(!follow);
    if (follow && curPara) scrollToEl(curPara, true);
  });
  if (resumeBtn) resumeBtn.addEventListener("click", function () {
    setFollow(true);
    if (curPara) scrollToEl(curPara, true);
  });

  // ---------- The player ----------

  var player = null, ready = false, pendingSeek = null, poll = 0, apiLoading = false;
  var host = document.getElementById("ep-player");

  function startPolling() {
    if (poll) return;
    poll = setInterval(function () {
      if (ready && player.getCurrentTime) mark(player.getCurrentTime());
    }, 250);
  }
  function stopPolling() { clearInterval(poll); poll = 0; }

  function loadPlayer(t) {
    pendingSeek = t;
    if (player || apiLoading) return;
    apiLoading = true;
    document.body.classList.add("ep-live");
    var mount = document.createElement("div");
    mount.id = "ep-yt";
    host.innerHTML = "";
    host.appendChild(mount);
    var prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (prev) prev();
      player = new YT.Player("ep-yt", {
        host: "https://www.youtube-nocookie.com",
        videoId: videoId,
        playerVars: { autoplay: 1, start: Math.floor(t || 0), rel: 0, playsinline: 1, enablejsapi: 1, origin: location.origin },
        events: {
          onReady: function () {
            ready = true;
            if (pendingSeek != null) { player.seekTo(pendingSeek, true); pendingSeek = null; }
            player.playVideo();
            startPolling();
          },
          onStateChange: function (e) {
            playing = e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING;
            if (playing) startPolling();
            else { stopPolling(); if (ready) mark(player.getCurrentTime()); }
            if (followBtn) followBtn.hidden = false;
            updateResume();
          }
        }
      });
    };
    var s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = function () {
      host.innerHTML = '<p class="ep-fail">The YouTube player could not be loaded. <a href="https://www.youtube.com/watch?v=' + videoId + "&t=" + Math.floor(t || 0) + 's">Watch on YouTube</a>.</p>';
    };
    document.head.appendChild(s);
  }

  function seek(t, opts) {
    opts = opts || {};
    if (!videoId) return false;
    if (!ready) loadPlayer(t);
    else {
      player.seekTo(t, true);
      player.playVideo();
    }
    // Chapter times are whole seconds; their first paragraph may start up to
    // a second later.
    mark(opts.snap ? t + 0.99 : t);
    setFollow(true);
    if (opts.reveal !== false) {
      var screen = document.querySelector(".ep-screen");
      var r = screen.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) screen.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
    }
    return true;
  }

  function timeOf(el) {
    var n = el.closest("[data-t]");
    return n ? parseFloat(n.getAttribute("data-t")) : null;
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest(".ep-poster, .ep-ch-list a, .ep-time");
    if (a && main.contains(a)) {
      var t = timeOf(a);
      if (a.classList.contains("ep-poster") && startAt != null) t = startAt;
      if (t == null) return;
      var inChapters = a.closest(".ep-ch-list");
      if (!videoId) {
        // No video yet: chapter links scroll to their part of the transcript.
        var id = a.getAttribute("data-target");
        if (inChapters && id) { e.preventDefault(); scrollToEl(document.getElementById(id), true); }
        return;
      }
      e.preventDefault();
      seek(t, { reveal: !a.classList.contains("ep-time") || window.innerWidth < 1024, snap: !!inChapters });
      if (inChapters) {
        var target = a.getAttribute("data-target");
        if (target && window.innerWidth >= 1024) scrollToEl(document.getElementById(target), true);
      } else if (!a.classList.contains("ep-poster")) {
        var para = a.closest(".ep-p");
        if (para && window.innerWidth >= 1024) scrollToEl(para, true);
      }
      return;
    }
    // A click on a sentence seeks to it, unless the reader is selecting text.
    var s = e.target.closest(".ep-s");
    if (s && videoId) {
      var sel = window.getSelection && window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim()) return;
      seek(parseFloat(s.getAttribute("data-t")), { reveal: window.innerWidth < 1024 });
    }
  });

  scaleSegs.forEach(function (s) {
    s.addEventListener("click", function () {
      var t = parseFloat(s.getAttribute("data-t"));
      if (!seek(t, { snap: true })) {
        var link = chLinks[scaleSegs.indexOf(s)];
        var id = link && link.getAttribute("data-target");
        if (id) scrollToEl(document.getElementById(id), true);
      }
    });
  });

  if (videoId) main.classList.add("ep-seekable");

  // ?t=754 or #t=754 (or #t=12m34s) opens the page at that moment.
  var startAt = null;
  (function () {
    var q = new URLSearchParams(location.search).get("t");
    var h = /^#t=([\dhms.]+)$/.exec(location.hash);
    var raw = q || (h && h[1]);
    if (!raw) return;
    var m = /^(?:(\d+)h)?(?:(\d+)m)?(?:([\d.]+)s?)?$/.exec(raw);
    if (!m) return;
    var t = (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0);
    if (!(t >= 0 && t < duration)) return;
    startAt = t;
    var at = document.querySelector(".ep-play-at");
    if (at && videoId) { at.hidden = false; at.textContent = "from " + clock(t); }
    mark(t + 0.99);
    if (curPara) setTimeout(function () { scrollToEl(curPara, false); }, 0);
  })();

  // ---------- Search ----------

  var searchBox = document.querySelector(".ep-search");
  var input = document.getElementById("ep-q");
  var countEl = document.getElementById("ep-count");
  var onlyBox = document.getElementById("ep-only");
  var stepBtns = Array.prototype.slice.call(document.querySelectorAll(".ep-btn[data-step]"));
  var body = document.querySelector(".ep-body");
  if (!searchBox || !input) return;
  searchBox.hidden = false;

  // Folding keeps one output character per input character, so a match in
  // the folded text has the same offsets in the original.
  function fold(s) {
    var out = "";
    for (var i = 0; i < s.length; i++) {
      var c = s[i].normalize("NFD").replace(/[̀-ͯ]/g, "");
      c = c.length === 1 ? c : s[i];
      c = c.replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-");
      out += c.toLowerCase();
    }
    return out;
  }
  var plain = segs.map(function (s) { return s.textContent; });
  var folded = plain.map(fold);
  var hits = [], at = -1;

  function searching() { return !!input && input.value.trim().length > 1; }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function clearMarks() {
    segs.forEach(function (s, i) { if (s.querySelector("mark")) s.textContent = plain[i]; });
    paras.forEach(function (p) { p.classList.remove("is-hit"); });
  }

  function run() {
    clearMarks();
    hits = []; at = -1;
    var q = fold(input.value.trim().replace(/\s+/g, " "));
    if (q.length < 2) {
      body.classList.remove("ep-filtered");
      countEl.textContent = "";
      stepBtns.forEach(function (b) { b.disabled = true; });
      return;
    }
    segs.forEach(function (s, i) {
      var f = folded[i], from = 0, idx, html = "", last = 0, found = false;
      while ((idx = f.indexOf(q, from)) !== -1) {
        found = true;
        html += escapeHtml(plain[i].slice(last, idx)) + '<mark class="ep-hit">' + escapeHtml(plain[i].slice(idx, idx + q.length)) + "</mark>";
        last = from = idx + q.length;
      }
      if (found) {
        s.innerHTML = html + escapeHtml(plain[i].slice(last));
        s.closest(".ep-p").classList.add("is-hit");
        Array.prototype.push.apply(hits, s.querySelectorAll("mark"));
      }
    });
    // A phrase that spans two subtitle cues is matched across them: the
    // paragraph is the hit.
    if (q.indexOf(" ") > 0) {
      hits = [];
      paras.forEach(function (p) {
        var marks = p.querySelectorAll("mark");
        if (marks.length) Array.prototype.push.apply(hits, marks);
        else {
          var said = p.querySelector(".ep-said");
          if (fold(said.textContent).indexOf(q) !== -1) {
            p.classList.add("is-hit");
            hits.push(said);
          }
        }
      });
    }
    body.classList.toggle("ep-filtered", onlyBox.checked);
    var n = hits.length;
    countEl.textContent = n ? n + (n === 1 ? " match" : " matches") : "No matches";
    stepBtns.forEach(function (b) { b.disabled = !n; });
    if (n) go(0, false);
  }

  function go(i, smooth) {
    if (!hits.length) return;
    if (at >= 0 && hits[at]) hits[at].classList.remove("is-cur");
    at = (i + hits.length) % hits.length;
    var h = hits[at];
    h.classList.add("is-cur");
    countEl.textContent = (at + 1) + " of " + hits.length + (hits.length === 1 ? " match" : " matches");
    if (!inView(h)) scrollToEl(h, smooth !== false);
  }

  var timer = 0;
  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(run, 140);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); go(at + (e.shiftKey ? -1 : 1)); }
    if (e.key === "Escape" && input.value) { e.preventDefault(); input.value = ""; run(); }
  });
  stepBtns.forEach(function (b) {
    b.addEventListener("click", function () { go(at + parseInt(b.getAttribute("data-step"), 10)); });
  });
  onlyBox.addEventListener("change", function () {
    body.classList.toggle("ep-filtered", onlyBox.checked && searching());
    if (hits[at]) scrollToEl(hits[at], false);
  });

  // "/" focuses the search, as on many sites with a transcript.
  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !e.target.isContentEditable) {
      e.preventDefault();
      input.focus();
    }
  });
})();
