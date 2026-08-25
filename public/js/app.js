// 프로그램북 렌더링 — 내용은 songs-data.js 와 content-data.js 에서 옵니다.
// 유튜브 iframe 은 곡을 펼칠 때 넣고 접을 때 제거해 재생을 멈춥니다.

(function () {
  "use strict";

  /* ---------- 유틸 ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slot(name) { return document.querySelector('[data-render="' + name + '"]'); }

  // 원본 크기를 알려주면 브라우저가 자리를 미리 잡아 본문이 밀리지 않습니다.
  function dims(w, h) {
    return (w && h) ? ' width="' + w + '" height="' + h + '"' : "";
  }

  function paras(list) {
    return (list || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }

  // RE:SOUND 의 O 에서 가져온 파문 표식
  var RIPPLE =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M8.4 5.4a11 11 0 0 1 0 13.2"/>' +
    '<path d="M12.9 8.1a6.4 6.4 0 0 1 0 7.8"/>' +
    '<path d="M17 10.7a2.7 2.7 0 0 1 0 2.6"/></svg>';

  var CHEVRON =
    '<svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg>';

  function noteId(song) { return "note-" + song.part + "-" + song.no; }

  function byPart(part) {
    return SONGS.filter(function (s) { return s.part === part; })
                .sort(function (a, b) { return a.no - b.no; });
  }

  var PARTS = [1, 2];

  /* ---------- 프로그램 (한눈에 보기) ---------- */
  function renderProgram() {
    var host = slot("program");
    if (!host) return;
    var html = "";

    PARTS.forEach(function (part, pi) {
      var songs = byPart(part);
      if (!songs.length) return;
      if (pi > 0) html += '<p class="intermission">중간휴식 &nbsp;Intermission</p>';
      html += '<div class="part-label"><span>' + part + "부</span></div>";

      songs.forEach(function (song, i) {
        html +=
          '<a class="pg-item" href="#' + noteId(song) + '">' +
            '<span class="pg-no">' + String(i + 1).padStart(2, "0") + "</span>" +
            '<span class="pg-body">' +
              '<span class="pg-title">' + esc(song.titleKo) + "</span>" +
              (song.titleEn ? '<span class="pg-en">' + esc(song.titleEn) + "</span>" : "") +
              '<span class="pg-composer">' +
                (song.composerKo ? esc(song.composerKo) + " · " : "") + esc(song.composer) +
              "</span>" +
            "</span>" +
            '<span class="pg-arrow">' + CHEVRON + "</span>" +
          "</a>";
      });
    });

    host.innerHTML = html;
  }

  /* ---------- 피아체볼레 소개 ---------- */
  function renderAbout() {
    var host = slot("about");
    if (!host) return;
    host.innerHTML =
      (ABOUT.photo
        ? '<figure class="photo"><img src="' + esc(ABOUT.photo) + '" alt="' +
          esc(ABOUT.photoAlt || "") + '"' + dims(ABOUT.photoW, ABOUT.photoH) +
          ' loading="lazy" /></figure>'
        : "") +
      '<div class="prose">' + paras(ABOUT.paragraphs) + "</div>" +
      '<dl class="facts">' +
        ABOUT.facts.map(function (f) {
          return "<div><dt>" + esc(f.label) + "</dt><dd>" + esc(f.value) + "</dd></div>";
        }).join("") +
      "</dl>";
  }

  /* ---------- 축사 ---------- */
  function renderGreetings() {
    var host = slot("greetings");
    if (!host) return;
    host.innerHTML = GREETINGS.map(function (g) {
      return (
        '<article class="greet" id="' + esc(g.id) + '">' +
          '<div class="greet-head">' +
            (g.photo
              ? '<div class="greet-photo"><img src="' + esc(g.photo) + '" alt="' +
                esc(g.name) + '" loading="lazy" /></div>'
              : "") +
            "<div>" +
              '<p class="greet-role">' + esc(g.role) + "</p>" +
              '<p class="greet-name">' + esc(g.name) + "</p>" +
              '<div class="greet-mark" aria-hidden="true"></div>' +
            "</div>" +
          "</div>" +
          '<div class="prose">' + paras(g.body) + "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------- 지휘자 ---------- */
  function renderConductor() {
    var host = slot("conductor");
    if (!host) return;
    host.innerHTML =
      (CONDUCTOR.photo
        ? '<figure class="person-photo"><img src="' + esc(CONDUCTOR.photo) + '" alt="' +
          esc(CONDUCTOR.name) + '"' + dims(CONDUCTOR.photoW, CONDUCTOR.photoH) +
          ' loading="lazy" /></figure>'
        : "") +
      '<p class="person-name">' + esc(CONDUCTOR.name) +
        (CONDUCTOR.nameEn ? "<em>" + esc(CONDUCTOR.nameEn) + "</em>" : "") + "</p>" +
      '<ul class="career">' +
        CONDUCTOR.career.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") +
      "</ul>";
  }

  /* ---------- 지도교수 ---------- */
  function renderAdvisors() {
    var host = slot("advisors");
    if (!host) return;
    host.innerHTML = ADVISORS.map(function (a) {
      return (
        '<div class="advisor-row' + (a.photo ? "" : " is-plain") + '">' +
          (a.photo
            ? '<div class="advisor-photo"><img src="' + esc(a.photo) + '" alt="' +
              esc(a.name) + '" loading="lazy" /></div>'
            : "") +
          "<div>" +
            '<p class="advisor-name">' + esc(a.name) + "</p>" +
            (a.meta ? '<p class="advisor-meta">' + esc(a.meta) + "</p>" : "") +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  /* ---------- 연주자 ---------- */
  // "성수진 (파트장, 47기)" → 성수진 + [파트장] + [47기]
  function nameHtml(raw) {
    var m = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(raw);
    if (!m) return "<li>" + esc(raw) + "</li>";
    var tags = m[2].split(",").map(function (t) {
      t = t.trim();
      if (!t) return "";
      var cls = /^\d+기$/.test(t) ? "role-tag is-desk"      // 기수 — 회색
             : /악장/.test(t)      ? "role-tag is-lead"      // 악장 · 관악장 — 파랑
             :                       "role-tag";             // 파트장 — 초록
      return '<span class="' + cls + '">' + esc(t) + "</span>";
    }).join("");
    return "<li>" + esc(m[1]) + tags + "</li>";
  }

  function renderMembers() {
    var host = slot("members");
    if (!host) return;
    host.innerHTML = MEMBERS.map(function (p) {
      return (
        '<div class="part-block">' +
          '<p class="part-name">' + esc(p.part) + "<em>" + esc(p.en) + "</em></p>" +
          '<ul class="name-grid">' + p.players.map(nameHtml).join("") + "</ul>" +
        "</div>"
      );
    }).join("");
  }

  /* ---------- 회장단 ---------- */
  function renderStaff() {
    var host = slot("staff");
    if (!host) return;
    host.innerHTML =
      '<div class="staff-grid">' +
        STAFF.map(function (s) {
          return (
            '<div class="staff-cell">' +
              '<p class="staff-role">' + esc(s.role) + "</p>" +
              '<p class="staff-name">' + esc(s.name) + "</p>" +
              (s.meta ? '<p class="staff-meta">' + esc(s.meta) + "</p>" : "") +
            "</div>"
          );
        }).join("") +
      "</div>";
  }

  /* ---------- 도움을 주신 분들 ---------- */
  function renderThanks() {
    var host = slot("thanks");
    if (!host) return;

    var guests = GUESTS.map(function (g) {
      var names = g.players.length
        ? g.players.map(function (p) {
            return "<span class=\"guest-name\">" + esc(p.name) +
              (p.note ? '<span class="role-tag is-desk">' + esc(p.note) + "</span>" : "") +
              "</span>";
          }).join("")
        : '<span class="name-empty">—</span>';
      return (
        '<div class="guest-row">' +
          '<p class="guest-part">' + esc(g.part) + "<em>" + esc(g.en) + "</em></p>" +
          '<p class="guest-names">' + names + "</p>" +
        "</div>"
      );
    }).join("");

    var sponsors = SPONSORS.map(function (s) {
      return (
        '<div class="sponsor-row">' +
          '<span class="sponsor-gi">' + esc(s.gi) + "</span>" +
          '<span class="sponsor-names">' + s.names.map(esc).join("&nbsp; ") + "</span>" +
        "</div>"
      );
    }).join("");

    host.innerHTML =
      '<h3 class="sub-head">강사 · 객원 연주자<em>Guest Players</em></h3>' +
      '<p class="sub-note">여름 캠프에서 단원들을 가르쳐 주시고, 오늘 무대에 함께 서 주신 분들입니다.</p>' +
      guests +

      '<h3 class="sub-head">후원해주신 분들<em>Supporters</em></h3>' +
      '<p class="sub-note">기수 순 · 가나다 순으로 적었습니다.</p>' +
      '<ul class="org-list">' +
        SPONSOR_ORGS.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") +
      "</ul>" +
      sponsors +

      '<p class="thanks-close">피아체볼레의 무대를 위해<br />마음을 보태주신 모든 분들께 깊이 감사드립니다.</p>';
  }

  /* ---------- 프로그램 노트 (아코디언) ---------- */
  var openSong = null;

  function buildSong(song, index) {
    var el = document.createElement("article");
    el.className = "song";
    el.id = noteId(song);
    el.innerHTML =
      '<button class="song-head" type="button" aria-expanded="false">' +
        '<span class="song-no">' + String(index).padStart(2, "0") + "</span>" +
        '<span class="song-meta">' +
          '<span class="song-title">' + esc(song.titleKo) + "</span>" +
          '<span class="song-composer">' +
            (song.composerKo ? esc(song.composerKo) + " · " : "") + esc(song.composer) +
          "</span>" +
        "</span>" +
        '<span class="song-mark">' + RIPPLE + "</span>" +
      "</button>" +
      '<div class="song-body">' +
        '<div class="song-body-inner">' +
          '<div class="song-story">' +
            (song.titleEn ? '<p class="song-en">' + esc(song.titleEn) + "</p>" : "") +
            paras(song.story) +
          "</div>" +
          '<div class="song-video" data-yt="' + esc(song.youtubeId) + '"></div>' +
          '<p class="video-credit">영상 · ' + esc(song.videoCredit) + "</p>" +
        "</div>" +
      "</div>";

    el.querySelector(".song-head").addEventListener("click", function () { toggle(el); });
    return el;
  }

  function setHeight(el, target) {
    var body = el.querySelector(".song-body");
    body.style.height = body.scrollHeight + "px";
    if (target === 0) {
      void body.offsetHeight;           // 강제 리플로우 후 0 → 접힘 애니메이션
      body.style.height = "0px";
    } else {
      body.addEventListener("transitionend", function once() {
        if (el.classList.contains("open")) body.style.height = "auto";
      }, { once: true });
    }
  }

  function insertVideo(el) {
    var box = el.querySelector(".song-video");
    if (!box || box.querySelector("iframe") || !box.dataset.yt) return;
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + box.dataset.yt + "?rel=0&modestbranding=1";
    iframe.title = "연주 영상";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    box.appendChild(iframe);
  }

  function removeVideo(el) {
    var iframe = el.querySelector(".song-video iframe");
    if (iframe) iframe.remove();        // iframe 제거 = 재생 정지
  }

  function close(el) {
    el.classList.remove("open");
    el.querySelector(".song-head").setAttribute("aria-expanded", "false");
    setHeight(el, 0);
    setTimeout(function () {
      if (!el.classList.contains("open")) removeVideo(el);
    }, 500);
  }

  function open(el) {
    el.classList.add("open");
    el.querySelector(".song-head").setAttribute("aria-expanded", "true");
    insertVideo(el);
    setHeight(el, 1);
  }

  function toggle(el) {
    if (openSong === el) { close(el); openSong = null; return; }
    if (openSong) close(openSong);
    open(el);
    openSong = el;
  }

  function renderNotes() {
    var host = slot("notes");
    if (!host) return;
    PARTS.forEach(function (part, pi) {
      var songs = byPart(part);
      if (!songs.length) return;
      if (pi > 0) {
        var gap = document.createElement("p");
        gap.className = "intermission";
        gap.innerHTML = "중간휴식 &nbsp;Intermission";
        host.appendChild(gap);
      }
      var label = document.createElement("div");
      label.className = "part-label";
      label.innerHTML = "<span>" + part + "부</span>";
      host.appendChild(label);
      songs.forEach(function (song, i) { host.appendChild(buildSong(song, i + 1)); });
    });
  }

  /* ---------- 프로그램 → 해설 이동 ---------- */
  function goToNote(id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (openSong !== el) {
      if (openSong) close(openSong);
      open(el);
      openSong = el;
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function wireProgramLinks() {
    document.querySelectorAll(".pg-item").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var id = a.getAttribute("href").slice(1);
        history.replaceState(null, "", "#" + id);
        goToNote(id);
      });
    });
  }

  /* ---------- 목차 ---------- */
  function wireToc() {
    var openBtn = document.querySelector(".toc-open");
    var sheet = document.getElementById("toc");
    if (!openBtn || !sheet) return;
    var closeBtn = sheet.querySelector(".toc-close");

    function show() {
      sheet.hidden = false;
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function hide() {
      sheet.hidden = true;
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", show);
    closeBtn.addEventListener("click", hide);
    sheet.addEventListener("click", function (e) { if (e.target === sheet) hide(); });
    sheet.querySelectorAll("nav a").forEach(function (a) { a.addEventListener("click", hide); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !sheet.hidden) hide();
    });

    var cover = document.getElementById("cover");
    if ("IntersectionObserver" in window && cover) {
      new IntersectionObserver(function (entries) {
        openBtn.classList.toggle("show", !entries[0].isIntersecting);
      }, { rootMargin: "-70% 0px 0px 0px" }).observe(cover);
    } else {
      openBtn.classList.add("show");
    }
  }

  /* ---------- 시작 ---------- */
  renderProgram();
  renderAbout();
  renderGreetings();
  renderNotes();
  renderConductor();
  renderMembers();
  renderStaff();
  renderAdvisors();
  renderThanks();
  wireProgramLinks();
  wireToc();

  function openFromHash() {
    if (/^#note-\d+-\d+$/.test(location.hash)) goToNote(location.hash.slice(1));
  }
  setTimeout(openFromHash, 60);
  window.addEventListener("hashchange", openFromHash);   // 뒤로 가기 · 주소 붙여넣기
})();
