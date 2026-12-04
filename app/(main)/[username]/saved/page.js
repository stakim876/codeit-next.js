/*
  복습: 저장한 게시물 주소를 프로필 확인 뒤에 그리기
  핵심: 주소의 사용자 이름을 Suspense 안에서 SavedPosts에 넘긴다.
  이유: 있는 사람인가는 화면이 useProfile로 묻는다. proxy의 프로필 목록 확인은 없다.
  실행: 바깥 상자는 profileMain이다.
  활용: /사용자이름/saved 가 빈 저장 목록을 보여줄 때 쓴다.
*/

// ~/instagram-next/app/(main)/[username]/saved/page.js
import { Suspense } from "react";
import styles from "@/components/ProfilePage.module.scss";
import SavedPosts from "@/components/SavedPosts.jsx";

export const instant = false;

async function SavedContent({ params }) {
  const { username } = await params;

  return <SavedPosts username={username} />;
}

export default function SavedPage({ params }) {
  return (
    <main className={styles.profileMain}>
      <Suspense fallback={null}>
        <SavedContent params={params} />
      </Suspense>
    </main>
  );
}