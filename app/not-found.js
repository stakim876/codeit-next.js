/*
  복습: 없는 주소 화면의 바깥 상자를 프로필 화면과 맞추기
  핵심: 루트 없는 주소는 Sidebar와 함께 그리고, 메인 영역은 profileMain이다.
  이유: 해시태그 페이지 상자를 쓰면 프로필 화면과 너비가 달라진다. (main) 레이아웃 밖의 404만 사이드바를 직접 그린다.
  실행: 문장은 «이런 주소는 없어요.»다.
  활용: 프로필 목록으로 걸러 내지 못한 없는 주소가 이 화면으로 올 때 쓴다.
*/

// ~/instagram-next/app/not-found.js
import Sidebar from "@/components/Sidebar.jsx";
import styles from "@/components/StatusMessage.module.scss";
import profile from "@/components/ProfilePage.module.scss";

export default function NotFound() {
  return (
    <>
      <Sidebar />
      <main className={profile.profileMain}>
        <p className={styles.emptyHint}>이런 주소는 없어요.</p>
      </main>
    </>
  );
}
