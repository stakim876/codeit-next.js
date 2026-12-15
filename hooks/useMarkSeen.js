/*
  복습: 알림 패널을 열었다고 서버에 알리기
  핵심: PATCH /notifications/seen이 성공하면 unseenNotifications 캐시를 그 응답으로 바꾼다.
  이유: 패널을 연 뒤에는 점이 사라져야 하고, 목록 전체를 다시 받을 필요는 없다.
  실행: mutate를 부르면 markSeen이 가고, onSuccess에서 setQueryData(["unseenNotifications"], data)를 한다.
  활용: 알림 버튼을 처음 열 때 점을 끄고 싶을 때 쓴다.
*/

// ~/instagram-next/hooks/useMarkSeen.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationApi } from "@/services/api.js";

// 알림 패널을 열었다고 서버에 알린다 - 서버가 받으면 받아 둔 «아직 안 본 알림 수» 를 응답(0)으로 바꾼다.
export function useMarkSeen() {
  const queryClient = useQueryClient();  

  return useMutation({
    mutationFn: notificationApi.markSeen,
    onSuccess: (data) => {
      queryClient.setQueryData(["unseenNotifications"], data);  
    },
  });
}