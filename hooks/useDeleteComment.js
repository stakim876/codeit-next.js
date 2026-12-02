/*
  복습: 지운 댓글을 목록에서 빼고 댓글 수를 맞추기
  핵심: DELETE가 성공하면 그 댓글만 빼고, 서버가 센 commentCount로 피드와 상세를 같이 바꾼다. 404면 이미 지운 것으로 보고 두 캐시를 다시 받는다.
  이유: 다른 탭에서 먼저 지웠으면 지금 댓글 수를 응답으로 알 수 없다.
  실행: commentApi.remove가 404면 null을 돌려준다. null이면 ["posts", userId]와 ["post", postId, userId]를 invalidate한다. 그 밖에는 setQueryData로 commentCount를 넣는다.
  활용: 댓글 삭제 확인에서 «삭제»를 눌렀을 때 쓴다.
*/

// ~/instagram-next/hooks/useDeleteComment.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentApi, ApiError } from "@/services/api.js";
import { changePost, changeDetail } from "@/hooks/useLikePost.js";

// 받아 둔 댓글 페이지들에서 그 댓글만 뺀 새 데이터를 만든다. 받아 둔 목록이 없으면 그대로 둔다.
function removeFromPages(data, commentId) {
  if (data === undefined) return data;

  return {
    ...data,
    pages: data.pages.map((page) => ({
      ...page,
      items: page.items.filter((comment) => comment.id !== commentId),
    })),
  };
}

// 댓글을 지운다. 다른 탭에서 먼저 지웠으면 404 가 온다. 이미 없는 댓글이니 지운 것으로 보고 null 을 돌려준다.
async function removeComment({ postId, commentId }) {
  try {
    return await commentApi.remove(postId, commentId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

// 쓴 사람이나 게시물 주인인지는 서버가 로그인 정보로 확인한다.
// userId 는 지금 보는 사람이다. 피드 목록과 상세 화면의 캐시 키를 맞추는 데만 쓴다.
export function useDeleteComment(userId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeComment,
    onSuccess: async (result, { postId, commentId }) => {
      // 받아 둔 목록에서 그 댓글을 뺀다.
      queryClient.setQueryData(["comments", postId], (data) => removeFromPages(data, commentId));

      // 이미 지워져 있었으면 지금 댓글 수를 모른다. 두 캐시를 서버에서 다시 받는다.
      if (result === null) {
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["posts", userId] }),
          queryClient.invalidateQueries({ queryKey: ["post", postId, userId] }),
        ]);
        return;
      }

      // 지웠으면 서버가 센 commentCount 로 두 캐시의 그 게시물을 바꾼다.
      const { commentCount } = result;
      queryClient.setQueryData(["posts", userId], (data) => changePost(data, postId, () => ({ commentCount })));
      queryClient.setQueryData(["post", postId, userId], (post) => changeDetail(post, () => ({ commentCount })));
    },
  });
}