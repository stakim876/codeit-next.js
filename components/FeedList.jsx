/*
  복습: 글 목록을 두 개씩 이어서 받기
  핵심: postApi.getPage는 limit만 보내고, 다음 페이지부터는 cursor를 더한다. 누가 보는지는 서버가 로그인 정보로 정한다.
  이유: 첫 페이지에 cursor=null을 실으면 서버가 그 글자를 커서로 읽는다. 커서는 두 번째 요청부터 넣는다.
  실행: me가 오기 전에는 요청하지 않는다. 맨 아래 칸이 보이면 다음 페이지를 요청하고, 카드에는 그 사람 번호를 viewerId로 넘긴다. 말풍선과 «댓글 N개 보기»는 /p/게시물번호로 간다.
  활용: 피드를 스크롤할 때마다 다음 글을 붙일 때 쓴다.
*/

// ~/instagram-next/components/FeedList.jsx
"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useInfiniteQuery } from "@tanstack/react-query";
import styles from "./FeedList.module.scss";
import stateStyles from "./StatusMessage.module.scss";
import FeedItem from "./FeedItem.jsx";
import FeedSkeleton from "./FeedSkeleton.jsx";
import { postApi } from "@/services/api.js";
import { useMe } from "@/hooks/useMe.js";

const PER_PAGE = 2;

function getPostPage(pageParam) {
  const params = { limit: PER_PAGE };

  // 첫 페이지에는 커서가 없다 — null 을 그대로 넣으면 주소에 cursor=null 이라는 글자가 실린다.
  if (pageParam !== null) {
    params.cursor = pageParam;
  }

  return postApi.getPage(params);
}

const FeedList = () => {
  const router = useRouter();
  const { data: me } = useMe();
  const { data, isPending, error, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      // 누가 보느냐에 따라 liked 가 달라진다 — 서버는 로그인 정보로 정하고, 화면은 보는 사람의 번호를 키에 넣는다.
      queryKey: ["posts", me?.id],
      queryFn: ({ pageParam }) => getPostPage(pageParam),
      // 누가 보는지 알기 전에는 보내지 않는다.
      enabled: me !== undefined,
      initialPageParam: null,
      // 서버가 준 커서를 그대로 돌려준다 — 끝이면 null 이 와서 다음 페이지가 없다.
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    });
  const loaderRef = useRef(null);

  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) {
      return;
    }

    const target = loaderRef.current;
    if (target === null) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        fetchNextPage();
      }
    });

    observer.observe(target);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isPending) {
    return (
      <div className={styles.loader}>
        <FeedSkeleton />
        <FeedSkeleton />
      </div>
    );
  }

  if (data === undefined) {
    return <p className={stateStyles.errorText}>게시물을 불러오지 못했습니다.</p>;
  }

  const posts = data.pages.flatMap((page) => page.items);

  return (
    <>
      {error && <p className={stateStyles.errorText}>게시물을 새로 받지 못했습니다.</p>}
      <div className={styles.feedList}>
        {posts.map((post, index) => (
          <FeedItem
            key={post.id}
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
            isFirst={index === 0}
            viewerId={me.id}
            // 말풍선 버튼과 «댓글 N개 보기» 는 게시물 하나의 주소로 간다.
            onOpenDetail={() => router.push(`/p/${post.id}`)}
          />
        ))}
      </div>
      <div ref={loaderRef} className={styles.loader}>
        {isFetchingNextPage && (
          <>
            <FeedSkeleton />
            <FeedSkeleton />
          </>
        )}
      </div>
    </>
  );
};

export default FeedList;
