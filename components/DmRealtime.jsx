/*
  복습: 로그인한 화면에서 실시간 DM을 듣기
  핵심: 이 컴포넌트는 useDmRealtime만 부르고, 화면에 그리는 것은 없다.
  이유: 메시지 창을 열지 않아도 새 메시지가 목록과 안 읽은 수에 와야 한다.
  실행: 메인 레이아웃이 이 컴포넌트를 두면, 로그인한 주소에서는 어디에 있든 소켓을 듣는다.
  활용: 화면을 그리지 않고, 로그인한 동안만 실시간 연결을 유지할 때 쓴다.
*/

// ~/instagram-next/components/DmRealtime.jsx
"use client";

import { useDmRealtime } from "@/hooks/useDmRealtime.js";

// 실시간 DM 을 듣기만 하는 컴포넌트 - 화면에 그리는 것은 없다.
export default function DmRealtime() {
  useDmRealtime();
  
  return null;
}