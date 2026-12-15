/*
  복습: 아직 안 본 알림 수를 받아 두기
  핵심: queryKey는 ["unseenNotifications"]이고 GET /notifications/unseen의 unseenCount를 담는다.
  이유: 사이드바 점은 알림 목록과 다른 값이라 캐시를 나눈다.
  실행: notificationApi.getUnseen을 queryFn으로 둔다.
  활용: 빨간 점이 개수만 읽고, 패널을 열면 그 캐시를 0으로 바꿀 때 쓴다.
*/

// ~/instagram-next/hooks/useUnseenNotifications.js
import { useQuery } from "@tanstack/react-query";
import { notificationApi } from "@/services/api.js";

// 아직 안 본 알림 수 - 사이드바의 «알림» 옆 점이 쓴다.
export function useUnseenNotifications() {
  return useQuery({
    queryKey: ["unseenNotifications"],
    queryFn: notificationApi.getUnseen,
  });
}