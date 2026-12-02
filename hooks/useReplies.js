/*
  복습: 원댓글 하나의 답글을 다음 페이지까지 받기
  핵심: useInfiniteQuery로 GET /posts/번호/comments/원댓글번호/replies를 3개씩 받는다. enabled가 false면 요청하지 않는다.
  이유: 펼치지 않은 원댓글까지 받으면 상세를 열 때 요청이 댓글 수만큼 나간다.
  실행: queryKey는 ['replies', postId, commentId]다. 첫 페이지는 커서가 없고, getNextPageParam이 nextCursor를 다음 요청에 싣는다. retry는 retryOnServerError다.
  활용: RootComment가 «답글 보기»를 눌렀을 때 쓴다.
*/

// ~/instagram-next/hooks/useReplies.js
import { useInfiniteQuery } from "@tanstack/react-query";
import { commentApi } from "@/services/api.js";
import { retryOnServerError } from "@/hooks/useMe.js";

const PER_PAGE = 3;

function getReplyPage(postId, commentId, pageParam) {
  const params = { limit: PER_PAGE };
  
  //첫 페이지에서는 커서가 없다. 댓글 목록의 getCommentPage 와 같다.
  if (pageParam !== null) {
    params.cursor = pageParam;
  }

  return commentApi.getReplies(postId, commentId, params);
}

// 원댓글 하나에 달린 답글을 오래된 것부터 3개씩 받는다.
// enabled 가 false 인 동안은 받지 않는다. «답글 보기» 를 누른 원댓글만 받는다.
export function useReplies(postId, commentId, enabled) {
  return useInfiniteQuery({
    queryKey: ["replies", postId, commentId],
    queryFn: ({ pageParam }) => getReplyPage(postId, commentId, pageParam),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    enabled,
    // 없는 댓글(404)이나 답글 번호(400)는 다시 보내도 같은 답이다. 연결 실패와 5xx 만 다시 보낸다.
    retry: retryOnServerError,
  });  
} 