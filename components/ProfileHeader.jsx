/*
  복습: 프로필 헤더를 서버 프로필로 그리기
  핵심: useProfile로 사진, 사용자 이름, 게시물 수, 이름만 그린다. 로그인한 사람과 같으면 사진을 눌러 바꿀 수 있다.
  이유: 헤더는 클라이언트에서 받고, 없는 사람은 404로 없는 주소와 같은 문장을 보여 준다.
  실행: 기다리는 중은 로딩 중, 404는 «이런 주소는 없어요.», 그 밖은 프로필을 불러오지 못했습니다. ProfileImage의 editable은 me.username과 profile.username이 같을 때다.
  활용: 프로필 페이지가 그리드와 함께 이 헤더를 올릴 때 쓴다.
*/

// ~/instagram-next/components/ProfileHeader.jsx
"use client";

import styles from "./ProfilePage.module.scss";
import status from "./StatusMessage.module.scss";
import ProfileImage from "./ProfileImage.jsx";
import { useProfile } from "@/hooks/useProfile.js";
import { useMe } from "@/hooks/useMe.js";

// 프로필 헤더 - 사진 · 사용자 이름 · 게시물 수 · 이름을 서버에서 받아 그린다.
const ProfileHeader = ({ username }) => {
  const { data: profile, isPending, error } = useProfile(username);
  // 지금 로그인한 사람 - 사이드바가 이미 받아 둔 «나는 누구» 다.
  const { data: me } = useMe();

  if (isPending) {
    return <p className={status.loadingText}>로딩 중...</p>;
  }

  // 그런 사람이 없다는 답(404)이면 없는 주소와 같은 문장을 보여 준다.
  if (error?.status === 404) {
    return <p className={status.emptyHint}>이런 주소는 없어요.</p>;
  }

  if (error) {
    return <p className={status.errorText}>프로필을 불러오지 못했습니다.</p>;
  }

  return (
    <header className={styles.profileHeader}>
      {/* 내 프로필일 때만 사진을 눌러 바꿀 수 있다. */}
      <ProfileImage imageUrl={profile.profileImage} username={profile.username} editable={me?.username === profile.username} />

      <div className={styles.profileInfo}>
        <div className={styles.profileActions}>
          <h2 className={styles.username}>{profile.username}</h2>
        </div>

        <ul className={styles.profileStats}>
          <li>
            게시물 <span className={styles.statsNumber}>{profile.postCount}</span>
          </li>
        </ul>

        <div className={styles.profileBio}>
          <span className={styles.fullName}>{profile.name}</span>
        </div>
      </div>
    </header>
  );
};

export default ProfileHeader;
