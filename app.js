/* enosentra — Listening Station */
(function () {
  "use strict";

  var ARTIST_SPOTIFY = "https://open.spotify.com/artist/4MKgRTEYrfeQdI6h3dPcb3";
  var ARTIST_YOUTUBE = "https://www.youtube.com/@enosentra-music";

  /* Public catalog only: title, public track IDs, public cover art, mood tag. */
  var TRACKS = [
    {
      id: "o-santa",
      title: "오, 산타",
      spotify: "2Xnv6KE4u1H8QD6tQUtfrJ",
      youtube: "ROj9V6-SOoc",
      cover: "assets/covers/o-santa.jpg",
      tag: "Jazz / Holiday",
      desc: "Comic Christmas synthwave",
      date: "2026-12-19"
    },
    {
      id: "dig-eat-run",
      title: "Dig, Eat, Run!",
      spotify: "2mon02zIwgvUcmE0HKOfB2",
      youtube: "BFzvmgvHBBY",
      cover: "assets/covers/dig-eat-run.jpg",
      tag: "Pop / Electronic",
      desc: "8-bit chiptune pop",
      date: "2026-12-16"
    },
    {
      id: "doraoneun-gogae",
      title: "돌아오는 고개",
      spotify: "3JSrypK7NiDBh4jx4DNSQi",
      youtube: "e-g_uBXVUsE",
      cover: "assets/covers/doraoneun-gogae.jpg",
      tag: "Folk",
      desc: "Korean folk-pop · Arirang motif",
      date: "2026-12-14"
    },
    {
      id: "the-bells-within",
      title: "The Bells Within",
      spotify: "2syDkAiS10b3bh5VffGpHk",
      youtube: "Zf1Rz2b37ok",
      cover: "assets/covers/the-bells-within.jpg",
      tag: "Jazz / Holiday",
      desc: "Vintage Christmas vocal jazz",
      date: "2026-12-14"
    },
    {
      id: "angae",
      title: "안개 너머의 계절",
      spotify: "3n2W99zJ5PrTnKPd3fnYhJ",
      youtube: "gBNE6trrNbw",
      cover: "assets/covers/angae.jpg",
      tag: "Folk / Ballad",
      desc: "Cinematic chamber folk-pop",
      date: "2026-12-14"
    },
    {
      id: "yeonriji",
      title: "연리지의 밤",
      spotify: "5WEGp9fdF77cPdieHT4JyY",
      youtube: "dh9rF7M6bcA",
      cover: "assets/covers/yeonriji.jpg",
      tag: "Folk / Ballad",
      desc: "Electric folk ballad",
      date: "2026-12-09"
    },
    {
      id: "christmas-if-only",
      title: "Christmas, If Only in a Dream",
      spotify: "4otDmRU5chSbBhqXYSMXxo",
      youtube: "oDefL0R7JHQ",
      cover: "assets/covers/christmas-if-only.jpg",
      tag: "Jazz / Holiday",
      desc: "Warm holiday ballad",
      date: "2026-12-07"
    },
    {
      id: "bakhamat",
      title: "안녕은 박하맛",
      spotify: "1ikVkl9PecNnmzKu8S4YuB",
      youtube: "oW-f_yM9eiw",
      cover: "assets/covers/bakhamat.jpg",
      tag: "Pop / Electronic",
      desc: "Alt-idol rock · Glitch pop",
      date: "2026-11-30"
    },
    {
      id: "tell-me",
      title: "Tell Me If You Can Understand Me",
      spotify: "7jx74FP6skrAd1PrFxdwTx",
      youtube: "cN3ZB86QxTo",
      cover: "assets/covers/tell-me.jpg",
      tag: "Pop / Electronic",
      desc: "80s-inspired synth-pop",
      date: "2026-11-29"
    },
    {
      id: "il-sang",
      title: "일상의 한 켠에 서서",
      spotify: "79awfXJt6PJlPpp5uuQFT5",
      youtube: "1dwGt4DNGoQ",
      cover: "assets/covers/il-sang.jpg",
      tag: "Folk / Ballad",
      desc: "Warm acoustic folk",
      date: "2026-11-23"
    },
    {
      id: "himnae",
      title: "힘을 내, 이 바보야",
      spotify: "5dwgCFiEPFhpsJuoPQ3qDC",
      youtube: "icrj_3LDwuo",
      cover: "assets/covers/himnae.jpg",
      tag: "Jazz / Hip-Hop",
      desc: "Korean trap jazz · EDM",
      date: "2026-11-23"
    },
    {
      id: "gwanchal",
      title: "관찰 오류",
      spotify: "2XOqneXzG7GhoH2BAzDROv",
      youtube: "d-x61ZY1WZE",
      cover: "assets/covers/gwanchal.jpg",
      tag: "Pop / Electronic",
      desc: "Dark bubble-pop",
      date: "2026-11-23"
    },
    {
      id: "yeongyang",
      title: "영양의 밤을 걷다",
      spotify: "74ykdIxisvDZ40kZ5m02Mv",
      youtube: "p2JJYiCK1xU",
      cover: "assets/covers/yeongyang.jpg",
      tag: "Jazz / Hip-Hop",
      desc: "Broken-beat jazz · Dream pop",
      date: "2026-11-21"
    },
    {
      id: "ramyeon",
      title: "라면, 면발의 미학",
      spotify: "2xfYwVM9wvusEQFr8i5smq",
      youtube: "asawj9UzStU",
      cover: "assets/covers/ramyeon.jpg",
      tag: "Jazz / Hip-Hop",
      desc: "Melodic hip-hop · Jazz-rap",
      date: "2026-11-15"
    },
    {
      id: "eoneu-gorae",
      title: "어느 고래의 노래",
      spotify: "2ysvSYxlz3QwESGdGY1Wh7",
      youtube: "a0oma3eB99I",
      cover: "assets/covers/eoneu-gorae.jpg",
      tag: "Folk",
      desc: "Ambient maritime folk",
      date: "2026-09-15"
    },
    {
      id: "at-your-own-pace",
      title: "At Your Own Pace",
      spotify: "5zDPB0zO2QjN5aV7SznJXb",
      youtube: "JhinYHGLvIM",
      cover: "assets/covers/at-your-own-pace.jpg",
      tag: "Chill / Indie",
      desc: "Minimal Korean indie band pop",
      date: ""
    },
    {
      id: "stay-here",
      title: "Stay here",
      spotify: "2KDN4OkfOF1ODQ0LLyEo70",
      youtube: "l3QPjpi8gWs",
      cover: "assets/covers/stay-here.jpg",
      tag: "Chill / Indie",
      desc: "Midtempo dream pop",
      date: ""
    },
    {
      id: "naeil",
      title: "내일은 내일이 알겠지",
      spotify: "5O5E9c98BgL6jrgYTAtTS7",
      youtube: "wM4tt_gOrMM",
      cover: "assets/covers/naeil.jpg",
      tag: "Chill / Indie",
      desc: "1960s Korean doo-wop pop",
      date: ""
    },
    {
      id: "run-it-back",
      title: "Run It Back, Change One Thing",
      spotify: "2rOwJrBVmXJ0OQ0ig50wUn",
      youtube: "hwvZIA2HV3E",
      cover: "assets/covers/run-it-back.jpg",
      tag: "Jazz / Hip-Hop",
      desc: "High-speed rap · Trap",
      date: ""
    },
    {
      id: "yuseul",
      title: "유슬 (流瑟)",
      spotify: "0n7gLmJFFJQaeFFpu6HXEO",
      youtube: "Pmj8-eZx1VQ",
      cover: "assets/covers/yuseul.jpg",
      tag: "Folk",
      desc: "Ambient Korean chamber folk",
      date: ""
    },
    {
      id: "i-might-be-late",
      title: "I Might Be Late, But I'll Be Here",
      spotify: "2mvMKLK4yp6xW3EfoYiL0t",
      youtube: "P0g-OuMIJ-Y",
      cover: "assets/covers/i-might-be-late.jpg",
      tag: "Folk / Ballad",
      desc: "Acoustic bedtime ballad",
      date: "2026-09-22"
    },
    {
      id: "far-from-arcadia",
      title: "Far From the Melody of Arcadia",
      spotify: "6F5DaTJetybtC48SpmbE5x",
      youtube: "eM9y3f1ay6s",
      cover: "assets/covers/far-from-arcadia.jpg",
      tag: "Folk / Ballad",
      desc: "Lo-fi animation folk",
      date: "2026-08-09"
    }
  ];

  var FILTERS = [
    { key: "all", label: "All", match: function () { return true; } },
    { key: "spotify", label: "Spotify", match: function (t) { return Boolean(t.spotify); } },
    { key: "chill", label: "Chill / Indie", match: function (t) { return t.tag.indexOf("Chill") !== -1; } },
    { key: "folk", label: "Folk / Ballad", match: function (t) { return t.tag.indexOf("Folk") !== -1; } },
    { key: "pop", label: "Pop / Electronic", match: function (t) { return t.tag.indexOf("Pop") !== -1; } },
    { key: "jazz", label: "Jazz / Hip-Hop", match: function (t) { return t.tag.indexOf("Hip-Hop") !== -1; } },
    { key: "holiday", label: "Holiday", match: function (t) { return t.tag.indexOf("Holiday") !== -1; } }
  ];

  var state = {
    trackId: TRACKS[0].id,
    source: TRACKS[0].spotify ? "spotify" : "youtube",
    filter: "all"
  };

  var el = {
    dock: document.getElementById("playerDock"),
    dockCover: document.getElementById("dockCover"),
    dockTitle: document.getElementById("dockTitle"),
    dockDesc: document.getElementById("dockDesc"),
    dockTag: document.getElementById("dockTag"),
    dockDate: document.getElementById("dockDate"),
    dockPlayer: document.getElementById("dockPlayer"),
    dockExternal: document.getElementById("dockExternal"),
    frame: document.getElementById("playerFrame"),
    sourceToggle: document.getElementById("sourceToggle"),
    filters: document.getElementById("filters"),
    grid: document.getElementById("trackGrid"),
    emptyNote: document.getElementById("emptyNote"),
    shareBtn: document.getElementById("shareBtn"),
    shareBtnLabel: document.getElementById("shareBtnLabel"),
    toast: document.getElementById("toast"),
    heroStats: document.getElementById("heroStats")
  };

  var toastTimer = null;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function findTrack(id) {
    for (var i = 0; i < TRACKS.length; i++) {
      if (TRACKS[i].id === id) return TRACKS[i];
    }
    return null;
  }

  function formatDate(iso) {
    if (!iso) return "2026";
    var parts = iso.split("-");
    if (parts.length !== 3) return iso;
    return parts[0] + "." + parts[1] + "." + parts[2];
  }

  function spotifyEmbedUrl(id) {
    return "https://open.spotify.com/embed/track/" + id + "?utm_source=generator&theme=0";
  }

  function youtubeEmbedUrl(id) {
    return "https://www.youtube-nocookie.com/embed/" + id + "?rel=0";
  }

  function externalUrl(track, source) {
    if (source === "spotify" && track.spotify) {
      return "https://open.spotify.com/track/" + track.spotify;
    }
    return "https://www.youtube.com/watch?v=" + track.youtube;
  }

  /* ---------- Hero stats ---------- */
  function renderStats() {
    if (!el.heroStats) return;
    var onSpotify = TRACKS.filter(function (t) { return t.spotify; }).length;
    var onYoutube = TRACKS.filter(function (t) { return t.youtube; }).length;
    var sourceText = onSpotify === TRACKS.length && onYoutube === TRACKS.length
      ? "Spotify & YouTube"
      : onSpotify + " on Spotify · " + onYoutube + " on YouTube";
    el.heroStats.textContent = TRACKS.length + " tracks · " + sourceText + " · 2026";
  }

  /* ---------- Filters ---------- */
  function renderFilters() {
    el.filters.textContent = "";
    FILTERS.forEach(function (f) {
      var count = TRACKS.filter(f.match).length;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.dataset.filter = f.key;
      btn.setAttribute("aria-pressed", String(state.filter === f.key));

      var label = document.createElement("span");
      label.textContent = f.label;
      var num = document.createElement("span");
      num.className = "count";
      num.textContent = String(count);
      num.setAttribute("aria-hidden", "true");

      btn.appendChild(label);
      btn.appendChild(num);
      el.filters.appendChild(btn);
    });
  }

  function setFilter(key) {
    state.filter = key;
    var chips = el.filters.querySelectorAll(".filter-chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed", String(chips[i].dataset.filter === key));
    }
    renderGrid();
  }

  /* ---------- Track grid ---------- */
  function makeBadge(track) {
    var badge = document.createElement("span");
    badge.className = "card-badge";

    if (track.spotify && track.youtube) {
      var sDot = document.createElement("i");
      sDot.className = "s-dot";
      badge.appendChild(sDot);
      badge.appendChild(document.createTextNode("Spotify"));
      var sep = document.createElement("span");
      sep.className = "sep";
      sep.textContent = "·";
      badge.appendChild(sep);
      var yDot = document.createElement("i");
      yDot.className = "y-dot";
      badge.appendChild(yDot);
      badge.appendChild(document.createTextNode("YT"));
    } else if (track.spotify) {
      var sDotOnly = document.createElement("i");
      sDotOnly.className = "s-dot";
      badge.appendChild(sDotOnly);
      badge.appendChild(document.createTextNode("Spotify"));
    } else {
      var yDotOnly = document.createElement("i");
      yDotOnly.className = "y-dot";
      badge.appendChild(yDotOnly);
      badge.appendChild(document.createTextNode("YT"));
    }
    return badge;
  }

  function makeEqualizer(className) {
    var eq = document.createElement("span");
    eq.className = className;
    eq.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 4; i++) eq.appendChild(document.createElement("i"));
    return eq;
  }

  function createCard(track) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "track-card";
    card.dataset.id = track.id;
    card.setAttribute("aria-pressed", String(state.trackId === track.id));
    card.setAttribute("aria-label", track.title + " — 플레이어에서 듣기");

    var art = document.createElement("span");
    art.className = "card-art";

    var img = document.createElement("img");
    img.src = track.cover;
    img.alt = track.title + " 커버";
    img.width = 640;
    img.height = 640;
    img.loading = "lazy";
    img.decoding = "async";
    art.appendChild(img);

    art.appendChild(makeBadge(track));
    art.appendChild(makeEqualizer("card-eq"));

    var body = document.createElement("span");
    body.className = "card-body";

    var title = document.createElement("span");
    title.className = "card-title";
    title.textContent = track.title;

    var desc = document.createElement("span");
    desc.className = "card-desc";
    desc.textContent = track.desc;

    var meta = document.createElement("span");
    meta.className = "card-meta";

    var tag = document.createElement("span");
    tag.className = "card-tag";
    tag.textContent = track.tag;

    var date = document.createElement("span");
    date.className = "card-date";
    date.textContent = formatDate(track.date);

    meta.appendChild(tag);
    meta.appendChild(date);

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(meta);

    card.appendChild(art);
    card.appendChild(body);
    return card;
  }

  function renderGrid() {
    var filter = null;
    for (var i = 0; i < FILTERS.length; i++) {
      if (FILTERS[i].key === state.filter) filter = FILTERS[i];
    }
    if (!filter) filter = FILTERS[0];

    var visible = TRACKS.filter(filter.match);
    var frag = document.createDocumentFragment();
    visible.forEach(function (track) {
      frag.appendChild(createCard(track));
    });
    el.grid.textContent = "";
    el.grid.appendChild(frag);
    el.emptyNote.hidden = visible.length > 0;
  }

  function updateActiveCard() {
    var cards = el.grid.querySelectorAll(".track-card");
    for (var i = 0; i < cards.length; i++) {
      cards[i].setAttribute("aria-pressed", String(cards[i].dataset.id === state.trackId));
    }
  }

  /* ---------- Dock / player ---------- */
  function renderDock(options) {
    options = options || {};
    var track = findTrack(state.trackId) || TRACKS[0];

    // Keep the chosen source if available for this track; otherwise fall back.
    if (!track[state.source]) {
      state.source = track.spotify ? "spotify" : "youtube";
    }
    var source = state.source;

    el.dockCover.src = track.cover;
    el.dockCover.alt = track.title + " 커버";
    el.dockTitle.textContent = track.title;
    el.dockDesc.textContent = track.desc;
    el.dockTag.textContent = track.tag;
    el.dockDate.textContent = formatDate(track.date);

    var hasBoth = Boolean(track.spotify && track.youtube);
    el.sourceToggle.hidden = !hasBoth;
    var toggles = el.sourceToggle.querySelectorAll("button[data-source]");
    for (var i = 0; i < toggles.length; i++) {
      var btn = toggles[i];
      var key = btn.dataset.source;
      btn.disabled = !track[key];
      btn.setAttribute("aria-pressed", String(key === source));
    }

    var url = externalUrl(track, source);
    el.dockExternal.href = url;
    el.dockExternal.textContent = source === "spotify" ? "Spotify에서 열기 ↗" : "YouTube에서 열기 ↗";

    var nextSrc = source === "spotify"
      ? spotifyEmbedUrl(track.spotify)
      : youtubeEmbedUrl(track.youtube);

    el.dockPlayer.dataset.source = source;
    el.frame.title = track.title + (source === "spotify" ? " — Spotify player" : " — YouTube player");
    if (source === "spotify") {
      el.frame.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
    } else {
      el.frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
    }
    if (el.frame.src !== nextSrc) {
      el.frame.src = nextSrc;
    }

    if (options.updateHash && window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, "", "#" + encodeURIComponent(track.id));
      } catch (err) {
        /* ignore — e.g. sandboxed preview */
      }
    }
  }

  function maybeScrollToDock() {
    var isSmall = window.matchMedia("(max-width: 860px)").matches;
    var rect = el.dock.getBoundingClientRect();
    var outOfView = rect.top < 0 || rect.bottom > window.innerHeight;
    if (isSmall || outOfView) {
      var behavior = prefersReducedMotion.matches ? "auto" : "smooth";
      window.requestAnimationFrame(function () {
        el.dock.scrollIntoView({ behavior: behavior, block: "start" });
      });
    }
  }

  function selectTrack(id, options) {
    options = options || {};
    var track = findTrack(id);
    if (!track) return;
    state.trackId = track.id;
    if (options.source) state.source = options.source;
    renderDock({ updateHash: options.updateHash !== false });
    updateActiveCard();
    if (options.fromCard) maybeScrollToDock();
  }

  /* ---------- Toast + share ---------- */
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.toast.classList.remove("is-visible");
    }, 2400);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function shareLink() {
    var url = window.location.href.split("#")[0] + "#" + encodeURIComponent(state.trackId);
    function done(ok) {
      if (ok) {
        showToast("링크를 복사했어요 · Link copied");
      } else {
        showToast("복사에 실패했어요. 주소창의 링크를 복사해 주세요.");
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(
        function () { done(true); },
        function () { done(fallbackCopy(url)); }
      );
    } else {
      done(fallbackCopy(url));
    }
  }

  /* ---------- Events ---------- */
  el.sourceToggle.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest("button[data-source]") : null;
    if (!btn || btn.disabled) return;
    if (btn.dataset.source === state.source) return;
    state.source = btn.dataset.source;
    renderDock({ updateHash: false });
  });

  el.filters.addEventListener("click", function (event) {
    var chip = event.target.closest ? event.target.closest(".filter-chip") : null;
    if (!chip) return;
    setFilter(chip.dataset.filter);
  });

  el.grid.addEventListener("click", function (event) {
    var card = event.target.closest ? event.target.closest(".track-card") : null;
    if (!card) return;
    selectTrack(card.dataset.id, { fromCard: true });
  });

  el.shareBtn.addEventListener("click", shareLink);

  window.addEventListener("hashchange", function () {
    var id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (id && id !== state.trackId && findTrack(id)) {
      state.trackId = id;
      renderDock({ updateHash: false });
      updateActiveCard();
    }
  });

  /* ---------- Init ---------- */
  function init() {
    renderStats();
    renderFilters();
    renderGrid();

    var initialId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    var initialTrack = findTrack(initialId) || TRACKS[0];
    state.trackId = initialTrack.id;
    state.source = initialTrack.spotify ? "spotify" : "youtube";

    renderDock({ updateHash: false });
    updateActiveCard();
  }

  init();
})();
