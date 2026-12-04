/*
  복습: 한 사람의 프로필 헤더를 사용자 이름마다 받아 두기
  핵심: useQuery로 GET /profiles/사용자이름을 받는다. 키는 ['profile', username]이다.
  이유: 없는 사람(404)은 다시 보내도 없다. 서버 오류만 다시 보낸다.
  실행: queryFn은 profileApi.get(username)이다. retry는 retryOnServerError다.
  활용: ProfileHeader와 SavedPosts가 같은 사람 정보를 그릴 때 쓴다.
*/

// ~/instagram-next/hooks/useProfile.js
import { useQuery } from "@tanstack/react-query";
import { profileApi } from "@/services/api.js";
import { retryOnServerError } from "@/hooks/useMe.js";

// 한 사람의 프로필 헤더 - 사용자 이름마다 따로 받아 둔다.
export function useProfile(username) {
  return useQuery({
    queryKey: ["profile", username],
    queryFn: () => profileApi.get(username),
    // 없는 사람(404)은 다시 보내도 없다 - 서버 쪽 실패만 다시 보낸다.
    retry: retryOnServerError,
  });  
}