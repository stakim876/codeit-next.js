/*
  복습: «댓글 N개 보기»를 게시물 상세로 연결하기
  핵심: 버튼 클릭이 onOpenDetail을 부른다.
  이유: 댓글 개수는 피드에 이미 있다. 목록을 보려면 그 글의 주소로 가야 한다.
  실행: 버튼을 누르면 onOpenDetail이 호출되고, 문구는 댓글 개수를 천 단위로 끊는다.
  활용: 피드 카드 아래에서 상세를 열 때 쓴다.
*/

// ~/instagram-next/components/FeedItemComments.jsx
import styles from "./FeedItem.module.scss";
const FeedItemComments = ({ commentCount, onOpenDetail }) => {
  return (
    <div className={styles.commentSection}>
      <button type="button" className={styles.viewCommentsButton} onClick={onOpenDetail}>
        댓글 {commentCount.toLocaleString()}개 보기
      </button>
    </div>
  );
};

export default FeedItemComments;
