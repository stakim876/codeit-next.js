/*
  복습: 프로필 헤더를 서버 프로필로 그리기
  핵심: useProfile로 사진, 사용자 이름, 게시물·팔로워·팔로우 수, 이름을 그린다. 팔로워 수나 팔로우 수를 누르면 그 목록 모달이 열린다. 남의 프로필에는 팔로우 버튼이 있다.
  이유: 헤더는 클라이언트에서 받고, 없는 사람은 404로 없는 주소와 같은 문장을 보여 준다. 숫자만으로는 누가 팔로우하는지 알 수 없다.
  실행: 기다리는 중은 로딩 중, 404는 «이런 주소는 없어요.», 그 밖은 프로필을 불러오지 못했습니다. editable은 me.username과 profile.username이 같을 때다. openList는 "followers", "following", null이다. 버튼은 useFollow로 팔로우 여부를 뒤집는다. 남의 프로필 «메시지 보내기»는 useOpenConversation으로 그 사람 방을 연다.
  활용: 프로필 페이지가 그리드와 함께 이 헤더를 올릴 때 쓴다.
*/

// ~/instagram-next/components/ProfileHeader.jsx
"use client";

import { useState } from "react";
import styles from "./ProfilePage.module.scss";
import status from "./StatusMessage.module.scss";
import ProfileImage from "./ProfileImage.jsx";
import FollowModal from "./FollowModal.jsx";
import { useProfile } from "@/hooks/useProfile.js";
import { useMe } from "@/hooks/useMe.js";
import { useFollow } from "@/hooks/useFollow.js";
import { useOpenConversation } from "@/hooks/useOpenConversation.js";
import { useUiStore } from "@/stores/useUiStore.js";

// 프로필 헤더 - 사진 · 사용자 이름 · 세 숫자(게시물 · 팔로워 · 팔로우) · 이름을 서버에서 받아 그린다.
const ProfileHeader = ({ username }) => {
  const { data: profile, isPending, error } = useProfile(username);
  // 지금 로그인한 사람 - 사이드바가 이미 받아 둔 «나는 누구» 다.
  const { data: me } = useMe();
  const follow = useFollow(username);
  const openConversation = useOpenConversation();
  const showToast = useUiStore((state) => state.showToast);
  // 열려 있는 목록 - "followers" · "following" · null(닫힘)
  const [openList, setOpenList] = useState(null);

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

  const editable = me?.username === profile.username;

  return (
    <>
      <header className={styles.profileHeader}>
        {/* 내 프로필일 때만 사진을 눌러 바꿀 수 있다. */}
        <ProfileImage imageUrl={profile.profileImage} username={profile.username} editable={editable} />

        <div className={styles.profileInfo}>
          <div className={styles.profileActions}>
            <h2 className={styles.username}>{profile.username}</h2>
            {/* 팔로우 버튼은 남의 프로필에서만 - «나는 누구» 를 받기 전에는 내 프로필인지 몰라서 그리지 않는다. */}
            {me && !editable && (
              <div className={styles.actionButtons}>
                <button
                  className={`${styles.followButton} ${profile.isFollowing ? styles.following : ""}`}
                  onClick={() => follow.mutate(!profile.isFollowing)}
                  disabled={follow.isPending}
                >
                  {profile.isFollowing ? "팔로잉" : "팔로우"}
                </button>
                <button 
                  className={styles.messageButton}
                  onClick={() =>
                    openConversation.mutate(profile.username, {
                      onError: (error) => showToast(error.message, "error"),
                    })
                  }
                  disabled={openConversation.isPending}
                 >
                  메시지 보내기
                </button> 
              </div>
            )}
          </div>

          <ul className={styles.profileStats}>
            <li>
              게시물 <span className={styles.statsNumber}>{profile.postCount}</span>
            </li>
            {/* 숫자를 누르면 그 목록을 모달로 연다. */}
            <li onClick={() => setOpenList("followers")} style={{ cursor: "pointer" }}>
              팔로워 <span className={styles.statsNumber}>{profile.followerCount}</span>
            </li>
            <li onClick={() => setOpenList("following")} style={{ cursor: "pointer" }}>
              팔로우 <span className={styles.statsNumber}>{profile.followingCount}</span>
            </li>
          </ul>

          <div className={styles.profileBio}>
            <span className={styles.fullName}>{profile.name}</span>
          </div>
        </div>
      </header>
      {openList && <FollowModal username={profile.username} list={openList} onClose={() => setOpenList(null)} />}
    </>
  );
};

export default ProfileHeader;