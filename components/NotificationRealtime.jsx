/*
  복습: 로그인한 화면에서 실시간 알림을 한 번만 듣기
  핵심: 그리는 것은 없고 useNotificationRealtime만 부른다.
  이유: 알림 패널을 닫아 둔 화면에서도 점과 목록이 맞아야 한다.
  실행: 메인 레이아웃에서 DmRealtime 옆에 둔다.
  활용: 여러 화면이 소켓을 따로 듣지 않게 할 때 쓴다.
*/

// ~/instagram-next/components/NotificationRealtime.jsx
"use client";

import { useNotificationRealtime } from "@/hooks/useNotificationRealtime.js";

// 실시간 알림을 듣기만 하는 컴포넌트 - 화면에 그리는 것은 없다.
export default function NotificationRealtime() {
  useNotificationRealtime();
  
  return null;
}