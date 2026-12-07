/*
  복습: 프로필 사진이 없을 때 보여줄 사진을 한곳으로 모으기
  핵심: DEFAULT_PROFILE_IMAGE는 /default-profile.svg다. 사진을 그리는 곳이 이 상수를 가져온다.
  이유: 화면마다 다른 임시 사진을 쓰면, 사진이 없는 사람이 피드와 프로필에서 다른 얼굴로 보인다.
  실행: profileImage가 null이면 이 상수를 src로 쓴다. 매개변수 기본값은 undefined일 때만 쓰이므로 null에는 ?? 를 쓴다.
  활용: 피드, 게시물, 댓글, 검색, 사이드바, 글 작성에서 빈 프로필 사진을 그릴 때 쓴다.
*/

// ~/instagram-next/utils/profileImage.js
// 프로필 사진이 없는 사람에게 보여 줄 사진 - 사진을 그리는 곳이 모두 이것 하나를 쓴다.
export const DEFAULT_PROFILE_IMAGE = "/default-profile.svg";
