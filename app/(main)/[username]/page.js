/*
  복습: 프로필 화면을 서버 프로필과 게시물 그리드로 나누기
  핵심: 탭 제목은 @이름만 싣고, 헤더와 그리드는 Suspense 안에서 서로를 기다리지 않고 함께 받는다.
  이유: 이름과 숫자는 클라이언트가 프로필 API로 받는다. 로컬 프로필 표와 generateStaticParams는 쓰지 않는다.
  실행: ProfileHeader와 ProfilePosts에 주소의 사용자 이름을 넘긴다.
  활용: /사용자이름 화면이 헤더와 그리드를 같이 열 때 쓴다.
*/

// ~/instagram-next/app/(main)/[username]/page.js
import { Suspense } from "react";
import styles from "@/components/ProfilePage.module.scss";
import ProfileHeader from "@/components/ProfileHeader.jsx";
import ProfilePosts from "@/components/ProfilePosts.jsx";

export const instant = false;

// 탭 제목에는 주소의 사용자 이름만 싣는다 - 이름과 숫자는 화면이 서버에서 받는다.
export async function generateMetadata({ params }) {
  const { username } = await params;

  return { title: `@${username}` };
}

async function ProfileContent({ params }) {
  const { username } = await params;

  // 헤더와 그리드는 서로를 기다리지 않고 함께 받는다.
  return (
    <>
      <ProfileHeader username={username} />
      <ProfilePosts username={username} />
    </>
  );
}

// 주소의 사용자 이름을 읽는 부분은 Suspense 안에 둔다 - 상세 페이지가 주소의 번호를 읽을 때와 같다.
export default function ProfilePage({ params }) {
  return (
    <main className={styles.profileMain}>
      <Suspense fallback={null}>
        <ProfileContent params={params} />
      </Suspense>
    </main>
  );
}