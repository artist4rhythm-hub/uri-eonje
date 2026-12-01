# 우리 언제 만날까?

로그인 없이 링크 하나로, 다 같이 되는 시간을 찾는 앱이에요.

- 주소 1 (GitHub Pages): https://artist4rhythm-hub.github.io/uri-eonje/
- 주소 2 (Cloudflare Pages): https://uri-eonje.pages.dev/  ← GitHub에 올리면 자동으로 같이 바뀌어요
- 관리자: 주소 뒤에 admin.html

## 할 수 있는 것 (v1, 모두 무료)
- 모임 만들기: 이름·설명·종류, 날짜 고르기, 시간 범위(양 끝 당기기), 칸 크기 1시간/30분, 세부 시간(10·5·1분)
- 칠하기: 되는 칸을 눌러 칠하고, 누른 채 끌면 여러 칸을 한 번에. 칸을 길게 누르면 분 단위로
- 현황: 다른 사람이 몇 명 되는지 진하기 3단계(조금·절반 이상·모두) + 점(한 명 = 점 하나, 빈 점 = 일부만)
- 추천 시간 TOP3, 누르면 사람별 막대
- 카톡 글 붙여넣기: 단톡방에 쓴 가능 시간을 그대로 붙여 넣으면 자동으로 칠해요
- 단톡방에 알리기: 누를 때마다 지금 현황으로 새 글/카드를 만들어요 (카카오톡·다른 앱·글 복사)
- 아직 안 한 사람 콕 찌르기, 시간 확정, 내 캘린더에 넣기(.ics)
- 밝게/어둡게/기기 따라, 큰 글자 3단계, 홈 화면에 설치

## 파일
- `index.html` 화면 뼈대 · `css/style.css` 꾸밈 · `js/app.js` 화면과 동작
- `js/store.js` 저장(Firebase) · `js/time.js` 시간 계산 · `js/parse.js` 카톡 글 읽기
- `js/config.js` Firebase·카카오 설정값 · `firestore.rules` 보안 규칙
- `sw.js` 오프라인 보관 · `manifest.webmanifest` 홈 화면 설치

`js/config.js`가 비어 있으면 이 기기 안에서만 도는 '체험 모드'로 열려요.
