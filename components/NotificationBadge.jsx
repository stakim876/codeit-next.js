/*
  복습: 사이드바 알림 아이콘에 아직 안 본 알림이 있으면 빨간 점을 그리기
  핵심: unseenCount가 0보다 크면 점을 그린다. 0이거나 아직 답이 없으면 그리지 않는다.
  이유: 알림 목록을 다 받지 않아도 점은 개수만 있으면 된다.
  실행: useUnseenNotifications의 unseenCount를 본다. 점은 Sidebar의 badgeDot이다.
  활용: 알림 버튼을 열기 전에 새 알림이 있는지만 사이드바에 보여줄 때 쓴다.
*/

// ~/instagram-next/componts/NotificationBade.jsx
"use client";

import styles from "./Sidebar.module.scss";
import { useUnseenNotifications } from "@/hooks/useUnseenNotifications.js";

// 사이드바 «알림» 아이콘 위의 빨간 점 - 알림 패널을 마지막으로 연 뒤에 온 알림이 하나라도 있으면 그린다.
export default function NotificationBadge() {
  const { data } = useUnseenNotifications();
  
  if (!data || data.unseenCount === 0) return null;

  return <span className={styles.badgeDot} aria-label="새 알림" />;
}