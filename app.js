/* Arcadia Music Labs — Listening Station */
(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     Roster — add an artist here, then tag their tracks with artistId below.
     Track counts, roster cards and (when >1 artist) artist filter chips are
     generated automatically.
     -------------------------------------------------------------------------- */
  var ARTISTS = [
    {
      id: "enosentra",
      name: "enosentra",
      role: "Founding Artist",
      motto: "Story is alive in the music.",
      tagline: "밤의 신스, 포크, 그리고 늦은 밤의 이야기.",
      taglineEn: "Night-time synth, folk, and late-night stories.",
      bio: "아르카디아 뮤직 랩스의 창립 아티스트. 몽환적인 신스팝과 따뜻한 포크 발라드, 재즈 힙합을 넘나드는 곡들을 들려줍니다.",
      spotify: "https://open.spotify.com/artist/4MKgRTEYrfeQdI6h3dPcb3",
      youtube: "https://www.youtube.com/@enosentra-music",
      avatar: "assets/enosentra-logo.jpg",
      accentFrom: "#f2b980",
      accentTo: "#8ea2ff"
    }
  ];

  /* Public catalog only: title, public track IDs, public cover art, mood tag. */
  var TRACKS = [
    {
      id: "uncompleted-mission-of-life",
      artistId: "enosentra",
      title: "Uncompleted Mission of Life",
      spotify: "63TZP4NiGhK37s9ZTwycGe",
      youtube: "aZQ6I_v8Tj8",
      cover: "assets/covers/uncompleted-mission-of-life.jpg",
      tag: "Rock / Alternative",
      desc: "Spirit rock · Unfinished journey",
      date: "2026-12-28"
    },
    {
      id: "happy-birthday-to-you",
      artistId: "enosentra",
      title: "Happy Birthday to You",
      spotify: "4FMq6Rh9BDlN6WRFid1y0y",
      youtube: "rSJN9Cg0JoM",
      cover: "assets/covers/happy-birthday-to-you.jpg",
      tag: "Folk / Ballad",
      desc: "Birthday single",
      date: "2026-12-26"
    },
    {
      id: "oh-its-christmas-again",
      artistId: "enosentra",
      title: "Oh, It's Christmas Again!",
      spotify: "7awwvE4NvLusTc2bfZb6uS",
      youtube: "8WNnpfHyets",
      cover: "assets/covers/oh-its-christmas-again.jpg",
      tag: "Jazz / Holiday",
      desc: "Holiday pop single",
      date: "2026-12-25"
    },
    {
      id: "nahollo-christmas",
      artistId: "enosentra",
      title: "나홀로 크리스마스",
      spotify: "5b84OSeWyQ2Fjfo4bikouH",
      youtube: "K_EjzkBQ9vo",
      cover: "assets/covers/nahollo-christmas.jpg",
      tag: "Jazz / Holiday",
      desc: "Korean holiday single",
      date: "2026-12-23"
    },
    {
      id: "o-santa",
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
      artistId: "enosentra",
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
    { key: "rock", label: "Rock", match: function (t) { return t.tag.indexOf("Rock") !== -1; } },
    { key: "jazz", label: "Jazz / Hip-Hop", match: function (t) { return t.tag.indexOf("Hip-Hop") !== -1; } },
    { key: "holiday", label: "Holiday", match: function (t) { return t.tag.indexOf("Holiday") !== -1; } }
  ];

  var state = {
    trackId: TRACKS[0].id,
    source: TRACKS[0].spotify ? "spotify" : "youtube",
    filter: "all",
    artist: "all",
    search: ""
  };

  var el = {
    dock: document.getElementById("playerDock"),
    dockCover: document.getElementById("dockCover"),
    dockTitle: document.getElementById("dockTitle"),
    dockDesc: document.getElementById("dockDesc"),
    dockTag: document.getElementById("dockTag"),
    dockDate: document.getElementById("dockDate"),
    dockArtist: document.getElementById("dockArtist"),
    dockArtistBadge: document.getElementById("dockArtistBadge"),
    dockPosition: document.getElementById("dockPosition"),
    dockPlayer: document.getElementById("dockPlayer"),
    dockExternal: document.getElementById("dockExternal"),
    frame: document.getElementById("playerFrame"),
    sourceToggle: document.getElementById("sourceToggle"),
    rosterGrid: document.getElementById("rosterGrid"),
    filters: document.getElementById("filters"),
    artistFilters: document.getElementById("artistFilters"),
    catalogArtist: document.getElementById("catalogArtist"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    grid: document.getElementById("trackGrid"),
    emptyNote: document.getElementById("emptyNote"),
    shareBtn: document.getElementById("shareBtn"),
    shareBtnLabel: document.getElementById("shareBtnLabel"),
    shuffleBtn: document.getElementById("shuffleBtn"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    copyTrackBtn: document.getElementById("copyTrackBtn"),
    toast: document.getElementById("toast"),
    heroStats: document.getElementById("heroStats"),
    visitorLedger: document.getElementById("visitorLedger"),
    visitorTotal: document.getElementById("visitorTotal"),
    visitorTotalFig: document.getElementById("visitorTotalFig"),
    visitorToday: document.getElementById("visitorToday"),
    visitorTodayFig: document.getElementById("visitorTodayFig"),
    visitorRule: document.getElementById("visitorRule")
  };

  var toastTimer = null;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Lookups ---------- */
  function findTrack(id) {
    for (var i = 0; i < TRACKS.length; i++) {
      if (TRACKS[i].id === id) return TRACKS[i];
    }
    return null;
  }

  function findArtist(id) {
    for (var i = 0; i < ARTISTS.length; i++) {
      if (ARTISTS[i].id === id) return ARTISTS[i];
    }
    return null;
  }

  function findFilter(key) {
    for (var i = 0; i < FILTERS.length; i++) {
      if (FILTERS[i].key === key) return FILTERS[i];
    }
    return FILTERS[0];
  }

  function artistName(track) {
    var artist = findArtist(track.artistId);
    return artist ? artist.name : track.artistId || "";
  }

  function artistTrackCount(artistId) {
    return TRACKS.filter(function (t) { return t.artistId === artistId; }).length;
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

  /* ---------- Matching ---------- */
  function matchesArtist(track, artistId) {
    return artistId === "all" || track.artistId === artistId;
  }

  function matchesSearch(track, query) {
    if (!query) return true;
    var tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    var haystack = [track.title, track.desc, track.tag, artistName(track)].join(" ").toLowerCase();
    for (var i = 0; i < tokens.length; i++) {
      if (haystack.indexOf(tokens[i]) === -1) return false;
    }
    return true;
  }

  function getVisibleTracks() {
    var filter = findFilter(state.filter);
    return TRACKS.filter(function (t) {
      return matchesArtist(t, state.artist) && filter.match(t) && matchesSearch(t, state.search);
    });
  }

  /* The list Prev / Next / Shuffle cruise through: current catalog view,
     falling back to the whole catalog when the view is empty. */
  function getSequence() {
    var visible = getVisibleTracks();
    return visible.length ? visible : TRACKS;
  }

  /* ---------- Hero stats ---------- */
  function renderStats() {
    if (!el.heroStats) return;
    var onSpotify = TRACKS.filter(function (t) { return t.spotify; }).length;
    var onYoutube = TRACKS.filter(function (t) { return t.youtube; }).length;
    var sourceText = onSpotify === TRACKS.length && onYoutube === TRACKS.length
      ? "Spotify & YouTube"
      : onSpotify + " on Spotify · " + onYoutube + " on YouTube";
    var artistText = ARTISTS.length + (ARTISTS.length === 1 ? " artist" : " artists");
    el.heroStats.textContent = TRACKS.length + " tracks · " + artistText + " · " + sourceText + " · 2026";
  }

  /* --------------------------------------------------------------------------
     Visitor ledger — free, keyless counting API (Abacus, CORS-enabled JSON).
     /hit/<namespace>/<key> increments and returns the new value;
     /get/<namespace>/<key> reads without incrementing (404 = never hit yet).
     One increment per tab session: sessionStorage remembers the KST day that
     was counted, so a reload in the same tab only reads the numbers.
     -------------------------------------------------------------------------- */
  var VISITOR_API = "https://abacus.jasoncameron.dev";
  var VISITOR_NAMESPACE = "arcadia-music-labs-station";
  var VISITOR_TOTAL_KEY = "total-visits";
  var VISITOR_SESSION_KEY = "arcadia-station-visit";
  var VISITOR_TIMEOUT_MS = 6000;

  function pad2(n) {
    return n < 10 ? "0" + n : "" + n;
  }

  /* YYYYMMDD in Asia/Seoul, so every visitor shares the label's "today". */
  function kstDayStamp() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(new Date());
      /* formatToParts follows the locale's order (en-US: month/day/year),
         so collect each piece by its type rather than by position. */
      var year = "", month = "", date = "";
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === "year") year = parts[i].value;
        else if (parts[i].type === "month") month = parts[i].value;
        else if (parts[i].type === "day") date = parts[i].value;
      }
      if (year.length === 4 && month.length === 2 && date.length === 2) return year + month + date;
    } catch (e) { /* very old engine: fall through */ }
    var kst = new Date(Date.now() + 9 * 60 * 60 * 1000);
    return "" + kst.getUTCFullYear() + pad2(kst.getUTCMonth() + 1) + pad2(kst.getUTCDate());
  }

  function isLocalPreview() {
    var host = window.location.hostname;
    return window.location.protocol === "file:" || host === "" || host === "localhost" ||
      host === "127.0.0.1" || host === "[::1]" || host === "::1";
  }

  /* Returns the counter value, or null when the request failed. */
  function requestVisitorCount(path) {
    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, VISITOR_TIMEOUT_MS) : null;
    var options = { mode: "cors", cache: "no-store" };
    if (controller) options.signal = controller.signal;
    return fetch(VISITOR_API + path, options)
      .then(function (response) {
        if (response.status === 404) return 0; /* key not created yet */
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json().then(function (data) {
          if (!data || typeof data.value !== "number" || !isFinite(data.value)) throw new Error("Bad payload");
          return data.value;
        });
      })
      .then(function (value) {
        if (timer) clearTimeout(timer);
        return value;
      })
      .catch(function () {
        if (timer) clearTimeout(timer);
        return null;
      });
  }

  function formatCount(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function renderVisitorLedger(total, today) {
    if (!el.visitorLedger) return;
    if (total === null && today === null) return; /* API unreachable: stay hidden */

    if (total !== null && el.visitorTotal) {
      el.visitorTotal.textContent = formatCount(total);
      if (el.visitorTotalFig) {
        el.visitorTotalFig.setAttribute("aria-label", "누적 방문 " + formatCount(total) + "회");
      }
    } else if (el.visitorTotalFig) {
      el.visitorTotalFig.hidden = true;
    }

    if (today !== null && el.visitorToday) {
      el.visitorToday.textContent = formatCount(today);
      if (el.visitorTodayFig) {
        el.visitorTodayFig.setAttribute("aria-label", "오늘 방문 " + formatCount(today) + "회");
      }
    } else if (el.visitorTodayFig) {
      el.visitorTodayFig.hidden = true;
    }

    if (el.visitorRule && (total === null || today === null)) el.visitorRule.hidden = true;
    el.visitorLedger.hidden = false;
  }

  function initVisitorLedger() {
    if (!el.visitorLedger) return;
    var day = kstDayStamp();
    var countedDay = null;
    try { countedDay = window.sessionStorage.getItem(VISITOR_SESSION_KEY); } catch (e) {}
    /* Local previews read the numbers but never bump them. */
    var alreadyCounted = isLocalPreview() || countedDay === day;
    var verb = alreadyCounted ? "/get/" : "/hit/";

    var totalPath = verb + VISITOR_NAMESPACE + "/" + VISITOR_TOTAL_KEY;
    var todayPath = verb + VISITOR_NAMESPACE + "/day-" + day;

    Promise.all([requestVisitorCount(totalPath), requestVisitorCount(todayPath)]).then(function (results) {
      var total = results[0];
      var today = results[1];
      if (total === null && today === null) return;
      if (!alreadyCounted) {
        try { window.sessionStorage.setItem(VISITOR_SESSION_KEY, day); } catch (e) {}
      }
      renderVisitorLedger(total, today);
    });
  }

  /* ---------- Roster ---------- */
  function makeArtistAvatar(artist) {
    var avatar = document.createElement("div");
    avatar.className = artist.avatar ? "artist-avatar has-logo" : "artist-avatar";
    avatar.style.setProperty("--av-from", artist.accentFrom || "#f2b980");
    avatar.style.setProperty("--av-to", artist.accentTo || "#8ea2ff");
    if (artist.avatar) {
      var img = document.createElement("img");
      img.src = artist.avatar;
      img.alt = artist.name + " 로고";
      img.width = 512;
      img.height = 512;
      img.loading = "lazy";
      img.decoding = "async";
      avatar.appendChild(img);
    } else {
      var mono = document.createElement("span");
      mono.className = "artist-monogram";
      mono.setAttribute("aria-hidden", "true");
      mono.textContent = artist.name.charAt(0).toUpperCase();
      avatar.appendChild(mono);
    }
    return avatar;
  }

  function renderRoster() {
    el.rosterGrid.textContent = "";
    ARTISTS.forEach(function (artist) {
      var count = artistTrackCount(artist.id);
      var card = document.createElement("article");
      card.className = "artist-card";
      card.dataset.artist = artist.id;
      card.style.setProperty("--av-from", artist.accentFrom || "#f2b980");
      card.style.setProperty("--av-to", artist.accentTo || "#8ea2ff");

      card.appendChild(makeArtistAvatar(artist));

      var info = document.createElement("div");
      info.className = "artist-info";

      var role = document.createElement("p");
      role.className = "artist-role";
      role.textContent = artist.role || "Artist";

      var name = document.createElement("h3");
      name.className = "artist-name";
      name.textContent = artist.name;

      var motto = null;
      if (artist.motto) {
        motto = document.createElement("p");
        motto.className = "artist-motto";
        motto.lang = "en";
        motto.textContent = artist.motto;
      }

      var tagline = document.createElement("p");
      tagline.className = "artist-tagline";
      tagline.textContent = artist.tagline || "";
      if (artist.taglineEn) {
        var en = document.createElement("span");
        en.className = "artist-tagline-en";
        en.lang = "en";
        en.textContent = artist.taglineEn;
        tagline.appendChild(en);
      }

      var bio = document.createElement("p");
      bio.className = "artist-bio";
      bio.textContent = artist.bio || "";

      var meta = document.createElement("div");
      meta.className = "artist-meta";
      var countChip = document.createElement("span");
      countChip.className = "artist-meta-chip";
      countChip.textContent = count + (count === 1 ? " track" : " tracks");
      meta.appendChild(countChip);
      if (artist.role) {
        var roleChip = document.createElement("span");
        roleChip.className = "artist-meta-chip";
        roleChip.textContent = artist.role;
        meta.appendChild(roleChip);
      }

      info.appendChild(role);
      info.appendChild(name);
      if (motto) info.appendChild(motto);
      info.appendChild(tagline);
      info.appendChild(bio);
      info.appendChild(meta);

      var actions = document.createElement("div");
      actions.className = "artist-actions";

      if (artist.spotify) {
        var sp = document.createElement("a");
        sp.className = "artist-action artist-action-spotify";
        sp.href = artist.spotify;
        sp.target = "_blank";
        sp.rel = "noopener noreferrer";
        sp.textContent = "Spotify Artist ↗";
        actions.appendChild(sp);
      }
      if (artist.youtube) {
        var yt = document.createElement("a");
        yt.className = "artist-action artist-action-youtube";
        yt.href = artist.youtube;
        yt.target = "_blank";
        yt.rel = "noopener noreferrer";
        yt.textContent = "YouTube Channel ↗";
        actions.appendChild(yt);
      }
      var view = document.createElement("button");
      view.type = "button";
      view.className = "artist-action artist-action-view";
      view.dataset.viewArtist = artist.id;
      view.textContent = "View tracks ↓";
      actions.appendChild(view);

      card.appendChild(info);
      card.appendChild(actions);
      el.rosterGrid.appendChild(card);
    });
  }

  /* ---------- Artist control (chips when >1 artist, badge when 1) ---------- */
  function renderArtistControl() {
    el.artistFilters.textContent = "";
    el.catalogArtist.textContent = "";

    if (ARTISTS.length > 1) {
      el.artistFilters.hidden = false;
      var options = [{ id: "all", name: "All Artists" }].concat(ARTISTS);
      options.forEach(function (option) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-chip artist-chip";
        btn.dataset.artist = option.id;
        btn.setAttribute("aria-pressed", String(state.artist === option.id));

        var label = document.createElement("span");
        label.textContent = option.name;
        var num = document.createElement("span");
        num.className = "count";
        num.setAttribute("aria-hidden", "true");
        num.textContent = String(option.id === "all"
          ? TRACKS.length
          : TRACKS.filter(function (t) { return t.artistId === option.id; }).length);

        btn.appendChild(label);
        btn.appendChild(num);
        el.artistFilters.appendChild(btn);
      });
    } else {
      el.artistFilters.hidden = true;
      var only = ARTISTS[0];
      if (only) {
        var badge = document.createElement("span");
        badge.className = "artist-badge";
        var dot = document.createElement("span");
        dot.className = "artist-badge-dot";
        dot.setAttribute("aria-hidden", "true");
        badge.appendChild(dot);
        badge.appendChild(document.createTextNode(only.name));
        var sub = document.createElement("span");
        sub.className = "artist-badge-role";
        sub.textContent = "· " + (only.role || "Artist");
        badge.appendChild(sub);
        el.catalogArtist.appendChild(badge);
      }
    }
  }

  function updateArtistCounts() {
    if (ARTISTS.length <= 1) return;
    var filter = findFilter(state.filter);
    var chips = el.artistFilters.querySelectorAll(".artist-chip");
    for (var i = 0; i < chips.length; i++) {
      var id = chips[i].dataset.artist;
      var count = TRACKS.filter(function (t) {
        return matchesArtist(t, id) && filter.match(t) && matchesSearch(t, state.search);
      }).length;
      var num = chips[i].querySelector(".count");
      if (num) num.textContent = String(count);
    }
  }

  /* ---------- Filters ---------- */
  function renderFilters() {
    el.filters.textContent = "";
    FILTERS.forEach(function (f) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.dataset.filter = f.key;
      btn.setAttribute("aria-pressed", String(state.filter === f.key));

      var label = document.createElement("span");
      label.textContent = f.label;
      var num = document.createElement("span");
      num.className = "count";
      num.setAttribute("aria-hidden", "true");

      btn.appendChild(label);
      btn.appendChild(num);
      el.filters.appendChild(btn);
    });
    updateFilterCounts();
  }

  function updateFilterCounts() {
    var chips = el.filters.querySelectorAll(".filter-chip");
    for (var i = 0; i < chips.length; i++) {
      var filter = findFilter(chips[i].dataset.filter);
      var count = TRACKS.filter(function (t) {
        return matchesArtist(t, state.artist) && matchesSearch(t, state.search) && filter.match(t);
      }).length;
      var num = chips[i].querySelector(".count");
      if (num) num.textContent = String(count);
    }
  }

  function setFilter(key) {
    state.filter = key;
    var chips = el.filters.querySelectorAll(".filter-chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed", String(chips[i].dataset.filter === key));
    }
    renderGrid();
    updateArtistCounts();
    updateTransportPosition();
  }

  function setArtistFilter(id) {
    state.artist = id;
    var chips = el.artistFilters.querySelectorAll(".artist-chip");
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed", String(chips[i].dataset.artist === id));
    }
    renderGrid();
    updateFilterCounts();
    updateTransportPosition();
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
    card.setAttribute("aria-label", track.title + " — " + artistName(track) + " · 플레이어에서 듣기");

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

    var artist = document.createElement("span");
    artist.className = "card-artist";
    artist.textContent = artistName(track);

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

    body.appendChild(artist);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(meta);

    card.appendChild(art);
    card.appendChild(body);
    return card;
  }

  function renderGrid() {
    var visible = getVisibleTracks();
    var frag = document.createDocumentFragment();
    visible.forEach(function (track) {
      frag.appendChild(createCard(track));
    });
    el.grid.textContent = "";
    el.grid.appendChild(frag);

    if (visible.length === 0) {
      el.emptyNote.textContent = state.search
        ? "‘" + state.search + "’에 맞는 곡이 없어요. 다른 검색어나 필터를 시도해 보세요."
        : "이 분류에는 아직 곡이 없어요. 다른 필터를 골라 보세요.";
    }
    el.emptyNote.hidden = visible.length > 0;
    updateTransportPosition();
  }

  function updateActiveCard() {
    var cards = el.grid.querySelectorAll(".track-card");
    for (var i = 0; i < cards.length; i++) {
      cards[i].setAttribute("aria-pressed", String(cards[i].dataset.id === state.trackId));
    }
  }

  /* ---------- Dock / player ---------- */
  function updateTransportPosition() {
    if (!el.dockPosition) return;
    var seq = getSequence();
    var index = -1;
    for (var i = 0; i < seq.length; i++) {
      if (seq[i].id === state.trackId) { index = i; break; }
    }
    var pad = function (n) { return n < 10 ? "0" + n : String(n); };
    el.dockPosition.textContent = (index >= 0 ? pad(index + 1) : "--") + " / " + pad(seq.length);
  }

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
    if (el.dockArtist) el.dockArtist.textContent = artistName(track);
    if (el.dockArtistBadge) {
      var dockArtistData = findArtist(track.artistId);
      var badgeImg = el.dockArtistBadge.querySelector("img");
      if (dockArtistData && dockArtistData.avatar && badgeImg) {
        badgeImg.src = dockArtistData.avatar;
        badgeImg.alt = dockArtistData.name + " 로고";
        el.dockArtistBadge.hidden = false;
      } else {
        el.dockArtistBadge.hidden = true;
      }
    }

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
    updateTransportPosition();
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

  /* ---------- Prev / Next / Shuffle ---------- */
  function stepTrack(direction) {
    var seq = getSequence();
    if (!seq.length) return;
    var index = -1;
    for (var i = 0; i < seq.length; i++) {
      if (seq[i].id === state.trackId) { index = i; break; }
    }
    var nextIndex;
    if (index === -1) {
      nextIndex = direction > 0 ? 0 : seq.length - 1;
    } else {
      nextIndex = (index + direction + seq.length) % seq.length;
    }
    selectTrack(seq[nextIndex].id, { updateHash: true });
  }

  function shuffleTrack() {
    var seq = getSequence();
    if (!seq.length) return;
    if (seq.length === 1) {
      selectTrack(seq[0].id, { updateHash: true });
      showToast("카탈로그에 곡이 하나뿐이에요 · Only one track here");
      return;
    }
    var candidates = seq.filter(function (t) { return t.id !== state.trackId; });
    var pick = candidates[Math.floor(Math.random() * candidates.length)];
    selectTrack(pick.id, { updateHash: true });
    showToast("Shuffle · " + pick.title);
  }

  /* ---------- Toast + share/copy ---------- */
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

  function copyTrackLink() {
    var url = window.location.href.split("#")[0] + "#" + encodeURIComponent(state.trackId);
    function done(ok) {
      if (ok) {
        showToast("트랙 링크를 복사했어요 · Track link copied");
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

  el.artistFilters.addEventListener("click", function (event) {
    var chip = event.target.closest ? event.target.closest(".artist-chip") : null;
    if (!chip) return;
    setArtistFilter(chip.dataset.artist);
  });

  el.grid.addEventListener("click", function (event) {
    var card = event.target.closest ? event.target.closest(".track-card") : null;
    if (!card) return;
    selectTrack(card.dataset.id, { fromCard: true });
  });

  el.rosterGrid.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest("[data-view-artist]") : null;
    if (!btn) return;
    var id = btn.dataset.viewArtist;
    if (ARTISTS.length > 1) setArtistFilter(id);
    state.search = "";
    el.searchInput.value = "";
    el.searchClear.hidden = true;
    setFilter("all");
    var behavior = prefersReducedMotion.matches ? "auto" : "smooth";
    var catalog = document.getElementById("catalog");
    if (catalog) catalog.scrollIntoView({ behavior: behavior, block: "start" });
  });

  var onSearchInput = function () {
    state.search = el.searchInput.value.trim();
    el.searchClear.hidden = state.search.length === 0;
    renderGrid();
    updateFilterCounts();
    updateArtistCounts();
  };
  el.searchInput.addEventListener("input", onSearchInput);
  el.searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && el.searchInput.value) {
      event.preventDefault();
      el.searchInput.value = "";
      onSearchInput();
    }
  });
  el.searchClear.addEventListener("click", function () {
    el.searchInput.value = "";
    onSearchInput();
    el.searchInput.focus();
  });

  el.shuffleBtn.addEventListener("click", shuffleTrack);
  el.prevBtn.addEventListener("click", function () { stepTrack(-1); });
  el.nextBtn.addEventListener("click", function () { stepTrack(1); });
  el.copyTrackBtn.addEventListener("click", copyTrackLink);
  el.shareBtn.addEventListener("click", copyTrackLink);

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
    renderRoster();
    renderArtistControl();
    renderFilters();
    renderGrid();
    initVisitorLedger();

    var initialId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    var initialTrack = findTrack(initialId) || TRACKS[0];
    state.trackId = initialTrack.id;
    state.source = initialTrack.spotify ? "spotify" : "youtube";

    renderDock({ updateHash: false });
    updateActiveCard();
  }

  init();
})();
