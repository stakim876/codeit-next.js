/*
  복습: 팔로워 목록이나 팔로잉 목록을 20명씩 받기
  핵심: list가 "followers"면 팔로워, "following"이면 팔로잉이다. 다음 페이지는 nextCursor다.
  이유: 한 번에 전원을 받지 않는다. 커서 없이 첫 페이지를 받고, 커서가 있으면 그다음을 받는다.
  실행: queryKey는 ["followList", username, list]다. pageParam이 null이면 params 없이 getFollowList를 부른다.
  활용: 팔로워·팔로잉 모달이 목록을 이어서 받을 때 쓴다.
*/

// ~/instagram-next/hooks/useFollowList.js
import { useInfiniteQuery } from "@tanstack/react-query";
import { profileApi } from "@/services/api.js";

// 그 사람의 팔로워 목록(list = "followers")이나 팔로잉 목록(list = "following")을 20명씩 받는다.
export function useFollowList(username, list) {
  return useInfiniteQuery({
    queryKey: ["followList", username, list],
    queryFn: ({ pageParam }) => profileApi.getFollowList(username, list, pageParam === null ? undefined : { cursor: pageParam }),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });  
}