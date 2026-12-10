/*
  복습: 내 대화방 목록을 페이지로 받기
  핵심: queryKey는 ["conversations"]이고, 다음 커서는 서버가 준 nextCursor다.
  이유: 첫 페이지에 cursor를 실으면 서버가 그 값을 커서로 읽는다. 첫 요청만 파라미터 없이 보낸다.
  실행: useConversations는 마지막 메시지가 늦은 방부터 20개씩 받는다. pageParam이 null이면 cursor를 안 넣는다.
  활용: 메시지 화면 왼쪽 목록이 스크롤할 때마다 다음 방을 붙일 때 쓴다.
*/

// ~/instagram-next/hooks/useConversations.js
import { useInfiniteQuery } from "@tanstack/react-query";
import { conversationApi } from "@/services/api.js";

// 내 대화방 목록 - 마지막 메시지가 늦은 방부터 20개씩 받는다.
export function useConversations() {
  return useInfiniteQuery({
    queryKey: ["conversations"],
    queryFn: ({ pageParam }) => conversationApi.getPage(pageParam === null ? undefined : { cursor: pageParam }),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCusor,
  });  
}