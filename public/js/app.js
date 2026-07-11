// 프로그램 아코디언: 한 번에 한 곡만 펼치고,
// 유튜브 iframe은 펼칠 때 넣고 접을 때 제거해 재생을 멈춘다.

(function () {
  const list = document.getElementById("program-list");
  let openSong = null; // 현재 펼쳐진 .song 요소

  function esc(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  function storyHtml(story) {
    return story
      .split(/\n\n+/)
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");
  }

  function buildSong(song, indexInPart) {
    const el = document.createElement("article");
    el.className = "song";
    el.innerHTML = `
      <button class="song-head" aria-expanded="false">
        <span class="song-no">${indexInPart}</span>
        <span class="song-meta">
          <span class="song-title">${esc(song.titleKo)}</span>
          <span class="song-composer">${esc(song.composer)}</span>
        </span>
        <span class="song-chev" aria-hidden="true">▼</span>
      </button>
      <div class="song-body">
        <div class="song-body-inner">
          <div class="song-story">${storyHtml(song.story)}</div>
          <div class="song-video" data-yt="${esc(song.youtubeId)}"></div>
          <p class="video-credit">영상: ${esc(song.videoCredit)}</p>
        </div>
      </div>`;

    el.querySelector(".song-head").addEventListener("click", () => toggle(el));
    return el;
  }

  function setHeight(el, target) {
    const body = el.querySelector(".song-body");
    body.style.height = body.scrollHeight + "px";
    if (target === 0) {
      // 강제 리플로우 후 0으로 → 접힘 애니메이션
      void body.offsetHeight;
      body.style.height = "0px";
    } else {
      body.addEventListener(
        "transitionend",
        () => {
          if (el.classList.contains("open")) body.style.height = "auto";
        },
        { once: true }
      );
    }
  }

  function insertVideo(el) {
    const box = el.querySelector(".song-video");
    if (box.querySelector("iframe")) return;
    const iframe = document.createElement("iframe");
    iframe.src =
      "https://www.youtube-nocookie.com/embed/" +
      box.dataset.yt +
      "?rel=0&modestbranding=1";
    iframe.title = "YouTube video player";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    box.appendChild(iframe);
  }

  function removeVideo(el) {
    const iframe = el.querySelector(".song-video iframe");
    if (iframe) iframe.remove(); // iframe 제거 = 재생 정지
  }

  function close(el) {
    el.classList.remove("open");
    el.querySelector(".song-head").setAttribute("aria-expanded", "false");
    setHeight(el, 0);
    // 접힘 애니메이션이 끝난 뒤 영상 제거 (소리는 즉시 끊기지 않아도 무방하나
    // 바로 제거하면 높이 계산이 어긋날 수 있어 지연)
    setTimeout(() => {
      if (!el.classList.contains("open")) removeVideo(el);
    }, 500);
  }

  function open(el) {
    el.classList.add("open");
    el.querySelector(".song-head").setAttribute("aria-expanded", "true");
    insertVideo(el);
    setHeight(el, 1);
    // 펼쳐진 곡이 화면에 들어오도록 살짝 스크롤
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 480);
  }

  function toggle(el) {
    if (openSong === el) {
      close(el);
      openSong = null;
      return;
    }
    if (openSong) close(openSong);
    open(el);
    openSong = el;
  }

  // 목록 렌더링 (1부/2부 구분)
  [1, 2].forEach((part) => {
    const songs = SONGS.filter((s) => s.part === part).sort((a, b) => a.no - b.no);
    if (!songs.length) return;
    const label = document.createElement("div");
    label.className = "part-label";
    label.innerHTML = `<span>${part}부</span>`;
    list.appendChild(label);
    songs.forEach((song, i) => list.appendChild(buildSong(song, i + 1)));
  });
})();
