/*
  복습: 피드에서 게시물 주소로 갈 때 피드 위에 모달만 띄우기
  핵심: (.)p/[id]는 같은 단계의 /p/[id]를 가로챈다. 주소의 id는 Suspense 안에서 읽는다.
  이유: 모달과 피드가 함께 그려진다. params를 페이지 맨 위에서 기다리면 피드까지 같이 기다린다.
  실행: /p/번호로 이동하면 PostDetailModal에 그 번호를 숫자로 넘긴다. instant는 false다.
  활용: 목록은 남기고 그 위에 상세만 열 때 쓴다.
*/

// ~/instagram-next/app/(main)/@modal/(.)p/[id]/page.js
import { Suspense } from "react";
import PostDetailModal from "@/components/PostDetailModal.jsx";

export const instant = false;

async function ModalContent({ params }) {
  const { id } = await params;

  return <PostDetailModal postId={Number(id)} />;
}

// 피드에서 /p/9 로 갈 때 Next.js 가 이 페이지로 가로챈다 — 피드는 그대로 두고 그 위에 모달을 띄운다.
// 이 페이지는 피드 페이지와 함께 그려진다 — 주소의 번호를 읽는 부분은 Suspense 안에 둔다.
export default function PostModalPage({ params }) {
  return (
    <Suspense fallback={null}>
      <ModalContent params={params} />
    </Suspense>
  );
}
