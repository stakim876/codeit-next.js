/*
  복습: 대화방 목록의 한 줄을 상대와 마지막 메시지로 그리기
  핵심: 상대 사진과 이름, 마지막 메시지, 그 시각을 보여 준다. 안 읽은 메시지가 있으면 미리보기를 굵게 하고 파란 점을 둔다. 누르면 부모가 넘긴 onClick이다.
  이유: 메시지가 없는 방은 lastMessage가 null이라 미리보기는 빈 글자다.
  실행: 사진이 없으면 기본 이미지다. 시각은 timeAgo다. isActive면 고른 줄이다.
  활용: 목록의 한 칸이 서버가 준 대화방 하나를 그릴 때 쓴다.
*/

// ~/instagram-next/components/ConversationItem.jsx
import Image from "next/image";
import styles from "./ConversationItem.module.scss";
import { DEFAULT_PROFILE_IMAGE } from "@/utils/profileImage.js";
import { timeAgo } from "@/utils/timeAgo.js";

// 대화방 목록의 한 줄 - 상대의 사진과 이름, 마지막 메시지와 그 시각, 안 읽은 메시지가 있으면 파란 점
const ConversationItem = ({ conversation, isActive, onClick }) => {
  const { otherUser, lastMessage, lastMessageAt, unreadCount } = conversation;

  // 메시지가 하나도 없는 방은 lastMessage 가 null 이다.
  const previewText = lastMessage?.content ?? "";
  const timeText = timeAgo(lastMessageAt);
  const hasUnread = unreadCount > 0;

  return (
    <button type="button" className={`${styles.item} ${isActive ? styles.active : ""}`} onClick={onClick}>
      <div className={styles.avatar}>
        {/* 목록은 화면 맨 위에 보이는 사진이라 미루지 않고 바로 받는다. */}
        <Image
          src={otherUser.profileImage ?? DEFAULT_PROFILE_IMAGE}
          alt={otherUser.username}
          width={56}
          height={56}
          loading="eager"
        />
      </div>
      <div className={styles.body}>
        <span className={styles.username}>{otherUser.username}</span>
        <span className={`${styles.preview} ${hasUnread ? styles.unread : ""}`}>
          {previewText && <span className={styles.previewText}>{previewText}</span>}
          {previewText && timeText && <span className={styles.dot}>·</span>}
          {timeText && <span className={styles.time}>{timeText}</span>}
        </span>
      </div>
      {hasUnread && <span className={styles.unreadDot} aria-label={`${unreadCount}개 안 읽음`} />}
    </button>
  );
};

export default ConversationItem;
