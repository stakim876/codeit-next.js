/*
  복습: 안 읽은 메시지가 있는 내 대화방 수 받기
  핵심: queryKey는 ["unreadConversations"]이고, 서버는 conversationCount를 준다.
  이유: 사이드바 점은 목록을 받지 않은 화면에서도 맞아야 한다. 목록의 안 읽은 수를 세지 않는다.
  실행: conversationApi.getUnread다. 방을 읽거나 새 메시지가 오면 이 쿼리를 다시 받는다.
  활용: 메뉴 배지가 서버가 준 안 읽은 방 수만 볼 때 쓴다.
*/

// ~/instagram-next/hooks/useUnreadConversations.js
import { useQuery } from "@tanstack/react-query";
import { conversationApi } from "@/services/api.js";


export function useUnreadConversations() {
  return useQuery({
    queryKey: ["unreadConversations"],
    queryFn: conversationApi.getUnread,
  });  
}