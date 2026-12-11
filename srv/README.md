# 디어 상담 데스크 서버 (Cloudflare Workers)

- `/pair` : 태블릿 ↔ 상담사 휴대폰 짝 연결 (Durable Objects · 화면 상태만 중계 · 저장 안 함)
- `/log`  : 고객 질문 데이터 쌓기 (이름 · 번호 없음 · 숫자 · 메일 자동 가림 · 현장별 · 400일 보관 · Durable Object SQLite)
- `/stats`: 팀 열쇠가 있는 기기만 읽기 — 코드에는 열쇠의 지문(SHA-256)만 `TEAM_HASHES` 에 둠
- `/ask`  : 상담 도우미(AI) — Cloudflare 비밀 변수 `ANTHROPIC_API_KEY`, `TEAM_KEY` 를 넣었을 때만 켜짐

배포: Cloudflare → Workers & Pages → 만들기 → 저장소 가져오기(Import a repository) → 이 저장소 → 루트 디렉터리 `srv`
이 폴더에는 비밀 값이 없습니다. 열쇠는 Cloudflare 비밀 변수에만 넣습니다.
