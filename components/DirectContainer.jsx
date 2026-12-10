/*
  복습: 메시지 화면을 사이드바 오른쪽에 고정하기
  핵심: 주소에 conversationId가 있으면 hasSelection을 붙인다.
  이유: 사이드바가 fixed라 이 상자도 fixed로 오른쪽을 채운다. 좁은 화면은 이 클래스로 목록과 창 가운데 하나만 보인다.
  실행: useParams의 conversationId가 있으면 hasSelection이다. 없으면 목록만 보이는 상태다.
  활용: 고른 항목이 있을 때만 오른쪽 칸을 보여주는 고정 레이아웃에 쓴다.
*/

// ~/instagram-next/components/DirectContainer.jsx
"use client";

import { useParams } from "next/navigation";
import styles from "./DirectPage.module.scss";

// DM 화면의 고정 상자 - 대화방을 골랐으면(주소에 번호가 있으면) hasSelection 을 붙인다.
// 좁은 화면에서는 이 클라스로 목록과 메시지 창 가운데 하나만 보인다.
export default function DirectContainer({ children }) {
  const { conversationId } = useParams();
  
  return <div className={`${styles.container} ${conversationId ? styles.hasSelection : ""}`}>{children}</div>;
}