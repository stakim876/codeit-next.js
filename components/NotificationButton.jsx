/*
  복습: 사이드바 알림 버튼으로 패널을 열고 점을 끄기
  핵심: 패널이 닫혀 있을 때만 markSeen을 부르고, 그다음 패널을 연다. 닫을 때는 점을 다시 묻지 않는다.
  이유: 여는 순간에 지금까지 온 알림은 본 것이다. 닫는 클릭은 새로 본 알림이 없다.
  실행: isNotificationOpen이 false면 markseen()을 하고 toggleNotification을 부른다. 아이콘 위에 NotificationBadge를 둔다.
  활용: 하트 메뉴가 알림 패널과 빨간 점을 같이 다룰 때 쓴다.
*/

// ~/instagram-next/components/NotificationButton.jsx
"use client";

import { FaRegHeart } from "react-icons/fa6";
import { useUiStore } from "@/stores/useUiStore.js";
import { useMarkSeen } from "@/hooks/useMarkSeen.js";
import NotificationBadge from "./NotificationBadge.jsx";
import styles from "./Sidebar.module.scss";

export default function NotificationButton() {
  const isOpen = useUiStore((state) => state.isNotificationOpen);
  const toggle = useUiStore((state) => state.toggleNotification);
  const { mutate: markseen } = useMarkSeen();

  // 패널을 «열 때» 만 서버에 알린다 - 닫을 때는 새로 본 것이 없다.
  const handleClick = () => {
    if (!isOpen) {
      markseen();
    }
    toggle();
  }
  
  return (
    <button type="button" className={styles.menuItem} onClick={handleClick}>
      <span className={styles.iconWrap}>
        <FaRegHeart size={24} />  
        <NotificationBadge />
      </span>  
      <span className={styles.menuText}>알림</span>
    </button>
  );
}