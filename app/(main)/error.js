/*
  복습: 메인 화면 실패의 바깥 상자를 프로필 화면과 맞추기
  핵심: 에러 화면의 메인은 profileMain이다.
  이유: 해시태그 페이지 상자를 쓰면 프로필 화면과 너비가 달라진다.
  실행: 문장은 «화면을 불러오지 못했습니다. 잠시 뒤에 새로고침해주세요.»다.
  활용: (main) 아래 화면이 실패할 때 쓴다.
*/

// ~/instagram-next/app/(main)/error.js
"use client";

import { useEffect } from "react";
import styles from "@/components/StatusMessage.module.scss";
import profile from "@/components/ProfilePage.module.scss";

export default function ErrorPage({ error }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={profile.profileMain}>
      <p className={styles.errorText}>화면을 불러오지 못했습니다. 잠시 뒤에 새로고침해주세요.</p>
    </main>
  );
}
