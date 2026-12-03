/*
  복습: 로그인이 풀리면 보던 주소로 다시 돌아오게 로그인으로 보내기
  핵심: 401이면 /login으로 보낸다. next에는 경로와 검색어를 함께 싣는다.
  이유: 태그 페이지는 어느 태그인지가 ?q=에 있다. 경로만 남기면 로그인 뒤에 태그가 사라진다.
  실행: useMe가 401이면 next는 pathname과 window.location.search다.
  활용: 세션이 없는 채로 홈이나 태그 페이지에 있을 때 쓴다.
*/

// ~/instagram-next/components/AuthGuard.jsx
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useMe } from "@/hooks/useMe.js";
import { ApiError } from "@/services/api.js";

// «나는 누구»가 401(로그인이 필요해요)이면 로그인 화면으로 보낸다 — 보던 주소는 ?next= 에 싣는다.
export default function AuthGuard() {
  const router = useRouter();
  const pathname = usePathname();
  const { error } = useMe();
  const needsLogin = error instanceof ApiError && error.status === 401;

  useEffect(() => {
    if (needsLogin) {
      router.replace(`/login?${new URLSearchParams({ next: pathname  + window.location.search })}`);
    }
  }, [needsLogin, router, pathname]);

  // 화면에 그리는 것은 없다 — 지켜보다가 보내기만 한다.
  return null;
}
