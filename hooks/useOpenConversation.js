/*
  복습: 프로필에서 그 사람과의 대화방을 열기
  핵심: username으로 방을 연 뒤 그 방 번호의 메시지 창으로 간다. 없으면 서버가 만든다.
  이유: 받은 방을 캐시에 넣어 두면 창이 열리자마자 상대 머리를 그릴 수 있다. 새 방은 목록에 없다.
  실행: conversationApi.open이다. 성공하면 ["conversation", id]에 넣고 ["conversations"]를 다시 받는다. 주소는 /direct/t/번호다.
  활용: 남의 프로필 «메시지 보내기»가 방을 만들거나 기존 방으로 갈 때 쓴다.
*/

// ~/instagram-next/hooks/useOpenConversation.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { conversationApi } from "@/services/api.js";

// 그 사람과의 대화방을 열고 그 방의 메시지 창으로 간다.
export function useOpenConversation() {
  const queryClient = useQueryClient();
  const router = useRouter();
  
  return useMutation({
     mutationFn: (username) => conversationApi.open(username),
     onSuccess: (conversation) => {
       // 받은 대화방은 메시지 창이 그대로 쓴다 - 창이 열리자마자 머리를 그린다. 
       queryClient.setQueryData(["conversation", conversation.id], conversation);
       // 새로 만든 방이면 목록에 없다 - 목록을 다시 받는다.
       queryClient.invalidateQueries({ queryKey: ["conversations"] });
       router.push(`/direct/t/${conversation.id}`);
    },
  });
}