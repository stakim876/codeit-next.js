/*
  복습: 모달이 열린 채 프로필로 가면 모달 슬롯을 비우기
  핵심: @modal/[username]은 null만 돌려준다.
  이유: 프로필 주소에는 게시물 모달이 없다. 슬롯이 이전 모달을 계속 들고 있으면 프로필 위에도 모달이 남는다.
  실행: /아이디로 이동하면 이 페이지가 그려지고 모달은 사라진다.
  활용: 병렬 라우트 슬롯을 특정 주소에서만 끄고 싶을 때 쓴다.
*/

// ~/instagram-next/app/(main)/@modal/[username]/page.js
export const instant = false;

// 모달이 뜬 채 프로필(/minji)로 가면 @modal 슬롯은 이 페이지를 그린다 — 아무것도 그리지 않으니 모달이 사라진다.
export default function NoModal() {
  return null;
}
