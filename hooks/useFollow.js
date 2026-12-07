/*
  복습: 다른 사람을 팔로우하거나 그만두기
  핵심: following이 true면 팔로우, false면 취소다. 성공하면 그 사람 프로필의 팔로우 여부와 팔로워 수만 바꾼다.
  이유: 누가 누르는지는 서버가 로그인 정보로 정한다. 팔로워 수는 화면이 더하지 않고 서버가 센 값을 쓴다.
  실행: profileApi.follow는 PUT /profiles/이름/followers/me, unfollow는 DELETE다. onSuccess는 ['profile', username]에 isFollowing과 followerCount를 넣는다.
  활용: 남의 프로필 헤더에서 팔로우 버튼을 누를 때 쓴다.
*/

// ~/instagram-next/hooks/useFollow.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { profileApi } from "@/services/api.js";

// 그 사람을 팔로우하거나 그만둔다 - following 은 «바꾸고 싶은» 상태다.
export function useFollow(username) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (following) => (following ? profileApi.follow(username) : profileApi.unfollow(username)),
    // 서버가 돌려준 { following, followerCount } 로 그 사람의 프로필 헤더를 고친다.
    // 팔로워 수는 화면이 1을 더해 계산하지 않고 서버가 센 값을 그대로 넣는다.
    onSuccess: ({ following, followerCount }) => {
      queryClient.setQueryData(["profile", username], (data) => ({ ...data, isFollowing: following, followerCount }));
    },
  });
}