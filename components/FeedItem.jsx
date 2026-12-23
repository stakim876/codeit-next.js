/*
  복습: 피드 카드의 댓글 버튼과 «댓글 N개 보기»를 상세로 연결하기
  핵심: onOpenDetail을 액션 줄과 댓글 보기 버튼에 그대로 넘긴다.
  이유: 주소로 가는 일은 목록이 정한다. 카드는 버튼만 눌러 준다.
  실행: 말풍선과 댓글 개수 버튼이 onOpenDetail을 호출한다. … 버튼은 onOpenOptions를 헤더로 넘긴다.
  활용: 피드에서는 /p/번호로 가고, 이미 그 주소인 카드는 이 함수를 넘기지 않을 때 쓴다.
*/

// ~/instagram-next/components/FeedItem.jsx
import styles from "./FeedItem.module.scss";
// TypeScript로 바꾼 파일은 확장자를 .tsx로 가져온다.
import Carousel from "./Carousel.tsx";
import FeedItemHeader from "./FeedItemHeader.jsx";
import FeedItemActions from "./FeedItemActions.jsx";
import FeedItemContent from "./FeedItemContent.tsx";
import FeedItemComments from "./FeedItemComments.jsx";
// CommentForm이 .tsx가 되어서 확장자를 맞춘다.
import CommentForm from "./CommentForm.tsx";
import CommentArea from "./CommentArea.tsx";
import { useLikePost } from "@/hooks/useLikePost.js";

const FeedItem = ({
  postId,
  username,
  profileImage,
  imageUrls,
  postAlt,
  content,
  createdAt,
  likeCount,
  liked,
  commentCount,
  isFirst,
  viewerId,
  onOpenDetail,
  onOpenOptions,
}) => {
  const { mutate, isPending } = useLikePost(viewerId);
  const toggleLike = () => mutate({ postId, liked: !liked });

  // 사진을 두 번 누르는 것은 «누르기» 만 한다 — 이미 눌렀거나 보내는 중이면 보내지 않는다.
  const likeByDoubleClick = () => {
    if (liked || isPending) return;
    mutate({ postId, liked: true });
  };

  return (
    <article className={styles.post}>
      <FeedItemHeader
        postId={postId}
        username={username}
        profileImage={profileImage}
        onOpenOptions={onOpenOptions}
      />

      <div className={styles.imageContainer}>
        <Carousel
          imageUrls={imageUrls}
          alt={postAlt}
          isFirst={isFirst}
          onImageDoubleClick={likeByDoubleClick}
        />
      </div>

      <FeedItemActions
        likeCount={likeCount}
        liked={liked}
        isPending={isPending}
        onToggleLike={toggleLike}
        onOpenDetail={onOpenDetail}
      />

      <div className={styles.content}>
        <FeedItemContent
          username={username}
          content={content}
          createdAt={createdAt}
        />
      </div>

      <CommentArea>
        <FeedItemComments commentCount={commentCount} onOpenDetail={onOpenDetail} />
        <CommentForm postId={postId} viewerId={viewerId} />
      </CommentArea>
    </article>
  );
};

export default FeedItem;
