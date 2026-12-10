/*
  복습: 고른 대화방의 메시지 창을 주소 번호로 열기
  핵심: params의 conversationId를 숫자로 바꿔 MessagePane에 넘긴다. instant는 false다.
  이유: 주소의 번호는 글자이고, 목록의 방 번호는 숫자다. 번호를 읽는 부분은 Suspense 안에 둔다.
  실행: /direct/t/번호는 pane 안에 MessagePane을 그린다.
  활용: 동적 주소의 값을 기다린 뒤에 그 번호의 화면을 그릴 때 쓴다.
*/

// ~/instagram-next/app/(main)/direct/t/[conversationId]/page.js
import { Suspense } from "react";
import styles from "@/components/DirectPage.module.scss";
import MessagePane from "@/components/MessagePane.jsx";

export const instant = false;

async function PaneContent({ params }) {
  const { conversationId } = await params;

  // 주소의 번호는 글자로 온다 - 목록이 쓰는 대화방 번호(숫자)와 같은 값이 되게 숫자로 바꿔 넘긴다.
  return <MessagePane conversationId={Number(conversationId)} />;
}

// 고른 대화방의 메시지 창 - 주소의 번호를 읽는 부분은 Suspense 안에 둔다.
export default function ConversationPage({ params }) {
  return (
    <div className={styles.pane}>
      <Suspense fallback={null}>
        <PaneContent params={params} />
      </Suspense>
    </div>
  );
}
