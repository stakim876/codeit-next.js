/*
  복습: 모달의 하트와 좋아요 수를 피드 버튼과 같이 두기
  핵심: 하트만 onToggleLike를 부른다. 누르는 중이면 버튼을 막는다.
  이유: 좋아요 요청은 부모가 useLikePost로 보낸다. 이 컴포넌트는 버튼만 그린다.
  실행: liked면 채워진 하트, 아니면 빈 하트다. 개수는 toLocaleString이다.
  활용: 상세 모달의 액션 줄로 쓴다.
*/

// ~/instagram-next/components/PostActions.jsx
import { FaHeart, FaRegBookmark, FaRegComment, FaRegHeart, FaRegPaperPlane } from "react-icons/fa6";
import styles from "./PostDetailModal.module.scss";

const PostActions = ({ likeCount, liked, isPending, onToggleLike }) => {
  return (
    <div className={styles.postActions}>
      <div className={styles.actionButtons}>
        <div className={styles.actionButtonsLeft}>
          <button
            type="button"
            className={styles.actionButton}
            onClick={onToggleLike}
            disabled={isPending}
            aria-busy={isPending}
          >
            {liked ? <FaHeart className={styles.liked} /> : <FaRegHeart />}
          </button>
          <button className={styles.actionButton}><FaRegComment /></button>
          <button type="button" className={styles.actionButton}>
            <FaRegPaperPlane />
          </button>
        </div>
        <button className={styles.actionButton}><FaRegBookmark /></button>
      </div>
      <div className={styles.likesCount}>좋아요 {likeCount.toLocaleString()}개</div>
    </div>
  );
};

export default PostActions;
