/*
  복습: 수업용 프로필 표와 한 사람을 찾는 함수
  핵심: 표는 seungtae, minji, seungwoo다. 사진은 picsum 주소다. getProfile은 username으로 한 사람을 찾고 캐시에 둔다.
  이유: 강사 코드는 로컬 사진 파일을 두지 않는다. 없는 아이디는 undefined라 부르는 쪽이 404를 정한다.
  실행: getProfile("seungtae")는 김승태다. "use cache"와 cacheLife("hours")로 같은 아이디를 시간 단위로 다시 쓴다.
  활용: 프로필 페이지와 주소 검사가 같은 표를 볼 때 쓴다.
*/

// ~/instagram-next/data/profiles.js
import { cacheLife } from "next/cache";

export const profiles = [
  {
    username: "seungtae",
    name: "김승태",
    profileImage: "https://picsum.photos/seed/seungtae/150/150",
    postCount: 3,
    followerCount: 1240,
    followingCount: 312,
  },
  {
    username: "minji",
    name: "이민지",
    profileImage: "https://picsum.photos/seed/minji/150/150",
    postCount: 3,
    followerCount: 8520,
    followingCount: 401,
  },
  {
    username: "seungwoo",
    name: "박승우",
    profileImage: "https://picsum.photos/seed/seungwoo/150/150",
    postCount: 3,
    followerCount: 974,
    followingCount: 233,
  },
];

// 한 사람의 프로필을 돌려줘요.
export async function getProfile(username) {
  "use cache";
  cacheLife("hours");

  return profiles.find((item) => item.username === username);
}
