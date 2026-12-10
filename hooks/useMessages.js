/*
  복습: 한 대화방의 메시지를 페이지로 받기
  핵심: queryKey는 ["messages", conversationId]이고, 서버는 가장 최근 메시지부터 20개씩 준다.
  이유: 첫 페이지에 cursor를 실으면 그 글자가 커서가 된다. 앞 메시지는 다음 커서부터다.
  실행: pageParam이 null이면 파라미터 없이 getMessages를 부른다. 다음 커서는 nextCursor다.
  활용: 메시지 창이 위로 스크롤할 때 더 오래된 메시지를 붙일 때 쓴다.
*/

// ~/instagram-next/hooks/useMessages.js
import { useInfiniteQuery } from "@tanstack/react-query";
import { conversationApi } from "@/services/api.js";

// 그 대화방의 메시지 - 서버는 가장 최근 메시지부터 20개씩 준다.
export function useMessages(conversationId) {
  return useInfiniteQuery({
    queryKey: ["messages", conversationId],
    queryFn: ({ pageParam }) => conversationApi.getMessages(conversationId, pageParam === null ? undefined : { cursor: pageParam }),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
  });  
}