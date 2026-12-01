/*
  복습: 게시물 하나의 댓글을 다음 페이지까지 받기
  핵심: useInfiniteQuery로 GET /posts/번호/comments를 20개씩 받는다. 다음 커서는 서버가 준 nextCursor다.
  이유: 보는 사람에 따라 달라지는 값이 댓글 응답에 없어서 키에 사용자 번호를 넣지 않는다. 404는 다시 보내도 같다.
  실행: queryKey는 ['comments', postId]다. 첫 페이지는 커서가 없고, getNextPageParam이 nextCursor를 다음 요청에 싣는다. retry는 retryOnServerError다.
  활용: PostComments가 목록과 «댓글 더 보기» 버튼에 이 결과를 쓸 때 쓴다.
*/

// ~/instagram-next/hooks/useComments.js
import { useInfiniteQuery } from "@tanstack/react-query";
import { commentApi } from "@/services/api.js";
import { retryOnServerError } from "@/hooks/useMe.js";

const PER_PAGE = 20;

function getCommentPage(postId, pageParam) {
  const params = { limit: PER_PAGE };
  
  // 첫 페이지에는 커서가 없다 ㅡ 피드의 getPostPage 와 같다.
  if (pageParam !== null) {
    params.cursor = pageParam;
  }

  return commentApi.getPage(postId, params);
}

// 게시물 하나의 댓글 ㅡ 오래된 것부터 20개씩 받는다.
// 보는 사람의 번호는 키에 넣지 않는다. 댓글 응답에는 누가 보느냐에 따라 달라지는 값이 없다.
export function useComments(postId) {
  return useInfiniteQuery({
    queryKey: ["comments", postId],
    queryFn: ({ pageParam }) => getCommentPage(postId, pageParam),
    initialPageParam: null, 
    // 서버가 준 커서를 다음 요청에 그대로 싣는다 ㅡ 마지막 페이지면 null 이 와서 다음 페이지가 없다.
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    // 없는 게시물(404)은 다시 보내도 같은 답이다 ㅡ 연결 실패와 5xx 만 다시 보낸다.
    retry: retryOnServerError,
  });  
}