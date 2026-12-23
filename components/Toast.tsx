/*
  복습: 화면 위에 잠깐 떴다가 사라지는 알림 그리기
  핵심: isVisible이 true일 때만 그린다. duration이 지나면 onClose를 부른다. variant가 error면 빨간 바탕이다.
  이유: 닫는 상태는 이 컴포넌트가 갖지 않는다. 부모가 보임과 onClose를 넘긴다.
  실행: 보이기 시작하면 duration 밀리초 타이머를 켠다. 그 전에 사라지거나 글자가 바뀌면 앞 타이머를 취소한다.
  활용: 성공은 기본 바탕, 실패는 error로 같은 알림 칸을 쓸 때 쓴다.
*/

// ~/instagram-next/components/Toast.tsx
import { useEffect } from "react";
import styles from "./Toast.module.scss";
import type { ToastVariant } from '@/stores/useUiStore.ts';

interface ToastProps {
  message?: string;
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
  variant?: ToastVariant;
}

// 화면 위쪽에 잠깐 떴다가 사라지는 알림 — 보이기 시작하고 duration 밀리초가 지나면 onClose 를 부른다.
// variant 가 "error" 면 빨간 바탕으로 그린다.
export default function Toast({ 
  message, 
  isVisible, 
  onClose, 
  duration = 3000, 
  variant = 'default', 
}: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  const contentClass = 
    variant === 'error' 
    ? `${styles.toastContent} ${styles.toastContentError}` 
    : styles.toastContent;

  return (
    <div className={styles.toastContainer}>
      <div className={contentClass}>{message}</div>
    </div>
  );
}
