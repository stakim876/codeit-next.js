/*
  복습: 게시물 글 아래에 원댓글을 20개씩 보여주고 답글 입력창은 하나만 열기
  핵심: useComments가 원댓글을 받고, 각 줄은 RootComment가 그린다. 답글 입력창은 replyTo 하나로만 연다.
  이유: 답글 받기와 답글 입력은 원댓글마다 따로다. 목록이 그 상태를 가지면 줄마다 Hook을 부를 수 없다.
  실행: 받는 중이면 스켈레톤 4줄, 실패면 오류 문장, 없으면 «댓글이 없습니다.»다. 원글은 HashtagText로 그린다. 원글 사진이 null이면 DEFAULT_PROFILE_IMAGE를 쓴다. «답글 달기»는 replyTo에 원댓글 번호와 이름을 넣는다. 그 원댓글에만 replyUsername을 넘긴다.
  활용: 게시물 상세의 옆면에서 글, 원댓글, 답글을 함께 볼 때 쓴다.
*/

// ~/instagram-next/components/PostComments.jsx
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./PostDetailModal.module.scss";
import { timeAgo } from "../utils/timeAgo.js";
// HashtagText가 .tsx가 되어서 확장자를 맞춘다.
import HashtagText from "./HashtagText.tsx";
// useComments가 .ts가 되어서 확장자를 맞춘다.
import { useComments } from "@/hooks/useComments.ts";
import RootComment from "./RootComment.jsx";
import { DEFAULT_PROFILE_IMAGE } from "@/utils/profileImage.js";

// 맨 위에 게시물 글 한 줄, 그 아래에 댓글 목록을 그린다.
// authorId 는 게시물을 쓴 사람이고 viewerId 는 지금 보는 사람이다. 둘을 보고 줄마다 «삭제» 를 보일지 정한다.
// «삭제» 를 누르면 onDeleteComment 에 그 댓글을 넘긴다. 정말 지울지는 부르는 쪽이 묻는다.
const PostComments = ({
  postId,
  authorId,
  viewerId,
  username,
  profileImage,
  content,
  createdAt,
  onDeleteComment,
}) => {
  const router = useRouter();
  // 답글 입력창을 연 원댓글의 번호와 입력창에 채울 이름이다. 입력창은 한 번에 하나만 연다.
  const [replyTo, setReplyTo] = useState(null);
  const { data, isPending, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useComments(postId);

  // 받은 페이지들의 댓글을 차례대로 이어 붙인다 — 피드가 게시물을 이어 붙이는 것과 같다.
  const comments = data?.pages.flatMap((page) => page.items) ?? [];

  // 내 댓글이거나 내 게시물에 달린 댓글이면 지울 수 있다. 서버도 같은 규칙으로 확인한다.
  const canDelete = (comment) => comment.authorId === viewerId || authorId === viewerId;

  // «답글 달기» 를 누르면 그 원댓글 아래에 입력창을 연다. target 은 누른 줄의 댓글이고 rootId 는 그 줄이 속한 원 댓글이다.
  const startReply = (target, rootId) => setReplyTo({ rootId, username: target.username });

  // 사진이나 사용자 이름을 누르면 그 사람의 프로필로 간다.
  const handleUserClick = (name) => router.push(`/${name}`);

  return (
    <div className={styles.commentsContainer}>
      {/* 원본 게시글 */}
      <div className={styles.commentItem}>
        <div className={styles.postProfileImage} onClick={() => handleUserClick(username)} style={{ cursor: "pointer" }}>
          <Image
            // 사진이 없는 사람은 profileImage 가 null 로 온다 - 매개변수 기본값은 undefined 일 때만 쓰인다.
            src={profileImage ?? DEFAULT_PROFILE_IMAGE}
            alt="Profile"
            width={36}
            height={36}
          />
        </div>
        <div className={styles.commentContent}>
          <div>
            <span className={styles.postUsername} onClick={() => handleUserClick(username)}>
              {username}
            </span>
            <span className={styles.postCaption}>
              <HashtagText text={content} />
            </span>
          </div>
          <div className={styles.postTime}>{timeAgo(createdAt)}</div>
        </div>
      </div>

      {/* 댓글 리스트 */}
      <div>
        {/* 받는 중이면 스켈레톤 · 받지 못했으면 그 에러의 문장 · 받았는데 없으면 «댓글이 없습니다.» · 있으면 댓글 줄 */}
        {isPending ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={styles.skeletonItem}>
              <div className={styles.skeletonAvatar} />
              <div className={styles.skeletonContent}>
                <div className={`${styles.skeletonText} ${styles.skeletonTextShort}`} />
                <div className={`${styles.skeletonText} ${styles.skeletonTextLong}`} />
              </div>
            </div>
          ))
        ) : data === undefined ? (
          <div className={styles.noCommentsContainer}>
            <p className={styles.noComments}>{error.message}</p>
          </div>
        ) : comments.length === 0 ? (
          <div className={styles.noCommentsContainer}>
            <p className={styles.noComments}>댓글이 없습니다.</p>
            <p className={styles.noCommentsAdditional}>첫 번째 댓글을 남겨보세요!</p>
          </div>
        ) : (
          comments.map((comment) => (
           <RootComment
             key={comment.id}
             postId={postId}
             viewerId={viewerId}
             comment={comment}
             replyUsername={replyTo?.rootId === comment.id ? replyTo.username : null}
             canDelete={canDelete}
             onDeleteComment={onDeleteComment}
             onStartReply={startReply}
             onReplied={() => setReplyTo(null)}
             onUserClick={handleUserClick}
            />
          ))
        )}      
                  
        {/* 다음 페이지가 있으면 + 버튼 — 받는 동안은 눌러도 다시 보내지 않는다. */}
        {hasNextPage && (
          <div className={styles.loadMoreContainer}>
            <button type="button" className={styles.loadMoreButton} onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
              <svg aria-label="댓글 더 보기" fill="currentColor" height="28" role="img" viewBox="0 0 24 24" width="28">
                <circle cx="12" cy="12" fill="none" r="11" stroke="currentColor" strokeWidth="2"></circle>
                <path d="M12 6v12M6 12h12" fill="none" stroke="currentColor" strokeWidth="2"></path>
              </svg>
              </button> 
          </div>
        )}
      </div>
    </div>
  );
};

export default PostComments;