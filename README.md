# Piacevole RE:SOUND — 디지털 프로그램북

순천향대학교 의과대학 오케스트라 **피아체볼레** 제43회 정기연주회
**RE:SOUND** (2026. 08. 28. FRI 19:30, 부천시청 어울마당)의 모바일 프로그램 사이트입니다.
초대장 뒷면의 QR 코드로 접속하며, 곡을 누르면 곡 이야기와 연주 영상이 펼쳐집니다.

## 내용 수정하는 법

**`public/js/songs-data.js`** 파일 하나만 고치면 됩니다.
곡 제목, 작곡가, 곡 이야기(`story`), 유튜브 영상(`youtubeId`)이 모두 이 파일에 있습니다.
유튜브 영상을 바꾸려면 주소에서 `v=` 뒤의 11자리를 `youtubeId`에 넣으세요.

단체/지휘자 소개 글은 `public/index.html`의 `<section class="about">` 부분에 있습니다.

## 로컬 실행

```bash
npm install
npm start        # http://localhost:3000
```

## 배포

Railway에서 이 GitHub 저장소를 연결하면 자동으로 빌드·배포됩니다.
(`npm start`를 자동 인식, `PORT` 환경변수 사용)
