/*
  복습: 피드와 프로필 화면에 사이드바와 연결 결과를 두기
  핵심: AuthGuard와 Sidebar는 그대로 두고, DmRealtime과 NotificationRealtime으로 실시간 DM과 알림을 듣는다. LinkResult만 Suspense로 감싼다. @modal 슬롯은 children 다음에 그린다.
  이유: LinkResult는 주소의 쿼리를 읽는다. 그 값은 요청이 와야 알 수 있으므로 Suspense가 필요하다. 그리는 것이 없어서 fallback은 null이다.
  실행: 로그인된 /와 /아이디에서 왼쪽 메뉴가 있고, 알림 점과 패널은 NotificationRealtime이 맞춘다. ?linked=나 ?error=가 있으면 알림만 뜨고 주소는 쿼리 없이 남는다. 피드에서 게시물을 열면 modal이 그 위에 그려진다.
  활용: 로그인 화면에는 메뉴를 두지 않고, 로그인 후 화면에서만 연결 결과를 읽을 때 쓴다.
*/

// ~/instagram-next/app/(main)/layout.js
import { Suspense } from "react";
import Sidebar from "@/components/Sidebar.jsx";
import AuthGuard from "@/components/AuthGuard.jsx";
import LinkResult from "@/components/LinkResult.jsx";
import DmRealtime from "@/components/DmRealtime.jsx";
import NotificationRealtime from "@/components/NotificationRealtime.jsx";

export default function MainLayout({ children, modal }) {
  return (
    <>
      <AuthGuard />
      {/* 로그인한 화면이면 어디에 있든 실시간 DM 을 듣는다. */}
      <DmRealtime />
       {/* 실시간 알림도 같은 자리에서 듣는다 - 사이드바 «알림» 의 점과 알림 패널이 쓴다. */}
      <NotificationRealtime />
      {/* 주소의 쿼리를 읽는 컴포넌트라 Suspense 로 감싼다 — 그리는 것이 없어서 fallback 도 없다. */}
      <Suspense fallback={null}>
        <LinkResult />
      </Suspense>
      <Sidebar />
      {children}
      {/* @modal 폴더가 그리는 것 — 피드에서 게시물을 누르면 모달, 그 밖에는 아무것도 없다. */}
      {modal}
    </>
  );
}
