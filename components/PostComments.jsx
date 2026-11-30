/*
  복습: 모달 옆면에 글 내용과 시간을 두기
  핵심: 댓글 목록은 아직 없고, 원글 한 줄과 timeAgo만 그린다.
  이유: 이 단계의 상세는 글 내용을 보여주는 것까지다. 댓글 데이터는 아직 받지 않는다.
  실행: 이름이나 사진을 누르면 그 사람 프로필로 간다. 시간은 timeAgo로 바꾼다.
  활용: 상세 모달의 글 영역으로 쓴다.
*/

// ~/instagram-next/components/PostComments.jsx
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./PostDetailModal.module.scss";
import { timeAgo } from "../utils/timeAgo.js";

// 댓글 목록 맨 위의 게시물 글 — 댓글은 아직 없어서 글 한 줄만 그린다.
const PostComments = ({
  username,
  profileImage = "https://picsum.photos/seed/default/40/40",
  content,
  createdAt,
}) => {
  const router = useRouter();

  // 사진이나 사용자 이름을 누르면 그 사람의 프로필로 간다.
  const handleUserClick = () => router.push(`/${username}`);

  return (
    <div className={styles.commentsContainer}>
      {/* 원본 게시글 */}
      <div className={styles.commentItem}>
        <div className={styles.postProfileImage} onClick={handleUserClick} style={{ cursor: "pointer" }}>
          <Image
            src={profileImage}
            alt="Profile"
            width={36}
            height={36}
          />
        </div>
        <div className={styles.commentContent}>
          <div>
            <span className={styles.postUsername} onClick={handleUserClick}>
              {username}
            </span>
            <span className={styles.postCaption}>{content}</span>
          </div>
          <div className={styles.postTime}>{timeAgo(createdAt)}</div>
        </div>
      </div>
    </div>
  );
};

export default PostComments;
