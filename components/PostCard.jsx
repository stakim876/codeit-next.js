/*
  복습: 게시물 하나를 피드와 같은 카드로 그리기
  핵심: usePost로 글을 받고 FeedItem에 넘긴다. onOpenDetail은 넘기지 않는다.
  이유: 이 화면은 이미 /p/번호다. 댓글 버튼이 다시 같은 주소로 가면 페이지가 한 번 더 쌓인다.
  실행: 받는 중이면 뼈대 카드, 실패면 에러 문장, 성공이면 카드 한 장이다.
  활용: 주소창에 친 게시물 주소의 본문으로 쓴다.
*/

// ~/instagram-next/components/PostCard.jsx
"use client";

import listStyles from "./FeedList.module.scss";
import stateStyles from "./StatusMessage.module.scss";
import FeedItem from "./FeedItem.jsx";
import FeedSkeleton from "./FeedSkeleton.jsx";
import { usePost } from "@/hooks/usePost.js";
import { useMe } from "@/hooks/useMe.js";
import { ApiError } from "@/services/api.js";

// 게시물 하나를 피드 카드 한 장으로 그린다 — 카드와 그 둘레는 피드와 같은 마크업이다.
const PostCard = ({ postId }) => {
  const { data: me } = useMe();
  const { data: post, isPending, error } = usePost(postId);

  if (isPending) {
    return (
      <div className={listStyles.loader}>
        <FeedSkeleton />
      </div>
    );
  }

  if (post === undefined) {
    // 응답을 받았으면 request() 가 만든 문장(없는 번호면 «그런 게시물은 없어요»)을, 응답조차 못 받았으면 피드와 같은 문장을 보여 준다.
    const message = error instanceof ApiError ? error.message : "게시물을 불러오지 못했습니다.";
    return <p className={stateStyles.errorText}>{message}</p>;
  }

  // 이미 이 게시물의 주소다 — 상세로 가는 버튼에 할 일(onOpenDetail)을 넘기지 않는다.
  return (
    <div className={listStyles.feedList}>
      <FeedItem
        postId={post.id}
        username={post.username}
        profileImage={post.profileImage}
        imageUrls={post.imageUrls}
        postAlt={post.postAlt}
        content={post.content}
        createdAt={post.createdAt}
        likeCount={post.likeCount}
        liked={post.liked}
        commentCount={post.commentCount}
        isFirst
        viewerId={me.id}
      />
    </div>
  );
};

export default PostCard;
