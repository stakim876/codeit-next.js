/*
  복습: 모달 슬롯에 맞는 페이지가 없을 때 아무것도 그리지 않기
  핵심: @modal/default.js는 null을 돌려준다.
  이유: Next.js 16은 병렬 라우트 슬롯마다 default.js가 있어야 빌드가 된다. 피드, 저장함, 주소창에 친 게시물 주소에는 모달이 없다.
  실행: 슬롯에 맞는 페이지가 없으면 이 파일이 그려지고 화면에는 모달이 없다.
  활용: 모달을 띄우지 않는 주소의 기본 슬롯으로 쓴다.
*/

// ~/instagram-next/app/(main)/@modal/default.js
// @modal 슬롯에 맞는 페이지가 없을 때(피드 · 저장함 · 주소창에 친 게시물 주소) — 아무것도 그리지 않는다.
export default function Default() {
  return null;
}
