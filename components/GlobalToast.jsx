/*
  복습: 어느 화면에서 띄운 알림이든 한곳에서 그리기
  핵심: useUiStore의 toast와 hideToast만 고른다. Toast에 글자, 보임, 3초, 종류를 넘긴다.
  이유: 알림을 페이지 안에 두면 화면이 바뀔 때 사라진다. 글자와 종류는 스토어가 갖고, 그리는 일은 루트 레이아웃이 맡는다.
  실행: toast가 null이면 안 보인다. 값이 있으면 message와 variant를 Toast에 넘기고, 3초 뒤 hideToast가 닫는다.
  활용: 소셜 계정 연결 결과처럼 화면이 달라도 같은 알림을 띄울 때 쓴다.
*/

// ~/instagram-next/components/GlobalToast.jsx
"use client";

import { useUiStore } from "@/stores/useUiStore.js";
import Toast from "./Toast.jsx";

// 어느 화면에서 띄운 알림이든 여기서 그린다 — 알림의 글자와 종류는 store 에 있다.
export default function GlobalToast() {
  const toast = useUiStore((state) => state.toast);
  const hideToast = useUiStore((state) => state.hideToast);

  return (
    <Toast
      message={toast?.message}
      isVisible={toast !== null}
      onClose={hideToast}
      duration={3000}
      variant={toast?.variant}
    />
  );
}
