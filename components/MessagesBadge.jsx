/*
  복습: 안 읽은 대화방이 있으면 메시지 아이콘에 점 그리기
  핵심: useUnreadConversations로 안 읽은 방 수를 받고, conversationCount가 0이면 그리지 않는다.
  이유: 목록을 열지 않아도 사이드바에서 새 메시지가 있는지 보여 준다.
  실행: 수가 1 이상이면 badgeDot을 그린다. 아직 받지 못했으면 점도 없다.
  활용: 메뉴 아이콘 위에 안 읽은 표시만 붙이고, 숫자는 보여 주지 않을 때 쓴다.
*/

// ~/instagram-next/components/MessagesBadge.jsx
"use client";

import styles from "./Sidebar.module.scss";
import { useUnreadConversations } from "@/hooks/useUnreadConversations.js";


export default function MessagesBadge() {
  const { data } = useUnreadConversations();
  
  if (!data || data.conversationCount === 0) return null;

  return <span className={styles.badgeDot} aria-label="안읽음" />;
}