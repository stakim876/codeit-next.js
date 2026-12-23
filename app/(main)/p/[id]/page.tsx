/*
  복습: 게시물 주소를 직접 열면 카드 한 장으로 보여 주기
  핵심: /p/[id]는 PostCard에 번호(숫자)를 넘긴다. 번호 읽기는 Suspense 안에 둔다.
  이유: 이 페이지는 @modal 슬롯과 함께 그려진다. 주소를 직접 치면 default.js가 모달을 비우고 이 카드만 보인다.
  실행: /p/번호는 피드와 같은 카드 한 장이다. instant는 false다.
  활용: 공유된 게시물 주소를 전체 페이지로 열 때 쓴다.
*/

// ~/instagram-next/app/(main)/p/[id]/page.tsx
import { Suspense } from "react";
import page from "@/components/FeedPage.module.scss";
import PostCard from "@/components/PostCard.jsx";

export const instant = false;

// params는 Next가 주는 PageProps로 받는다. /p/[id]라서 id는 글자다.
async function PostContent({ params }: Pick<PageProps<'/p/[id]'>, 'params'>) {
  const { id } = await params;

  // 주소의 번호는 글자로 온다 — 피드 카드가 쓰는 번호(숫자)와 같은 값이 되게 숫자로 바꿔 넘긴다.
  return <PostCard postId={Number(id)} />;
}

// @modal 슬롯이 생긴 뒤로는 이 페이지도 슬롯과 함께 그려진다 — 주소의 번호를 읽는 부분은 Suspense 안에 둔다.
// 페이지도 같은 params 타입을 받는다. searchParams는 쓰지 않아서 params만 고른다.
export default function PostPage({ params }: Pick<PageProps<'/p/[id]'>, 'params'>) {
  return (
    <main className={page.mainContent}>
      <Suspense fallback={null}>
        <PostContent params={params} />
      </Suspense>
    </main>
  );
}
