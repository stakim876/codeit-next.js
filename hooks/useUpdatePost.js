/*
  복습: 게시물 글을 보내고 피드와 상세 캐시를 같이 바꾸기
  핵심: PATCH에는 글만 보낸다. 성공하면 changePost와 changeDetail로 두 캐시를 서버가 돌려준 글로 바꾼다.
  이유: 사진은 고치지 않는다. 다시 받지 않아도 고친 글이 바로 보여야 한다. 글쓴이인지는 서버가 로그인으로 확인한다.
  실행: mutationFn은 postApi.update(postId, { content })다. 캐시 키는 ['posts', userId]와 ['post', postId, userId]다.
  활용: 정보 수정 화면의 «완료»가 글을 저장할 때 쓴다.
*/

// ~/instagram-next/hooks/useUpdatePost.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postApi } from "@/services/api.js";
import { changePost, changeDetail } from "@/hooks/useLikePost.js";

// 게시물의 글을 고친다 — 사진은 고치지 않아서 글만 보낸다. 글쓴이인지는 서버가 로그인 정보로 확인한다.
// userId 는 지금 보는 사람 — 캐시 키를 맞추는 데만 쓴다.
export function useUpdatePost(userId) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, content }) => postApi.update(postId, { content }),
    // 서버가 돌려준 게시물로 두 캐시의 그 게시물을 바꾼다 — 다시 받지 않아도 고친 글이 바로 보인다.
    onSuccess: (post) => {
      queryClient.setQueryData(["posts", userId], (data) => changePost(data, post.id, () => post));
      queryClient.setQueryData(["post", post.id, userId], (data) => changeDetail(data, () => post));
    },
  });
}
