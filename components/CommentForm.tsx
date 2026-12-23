/*
  복습: 댓글 입력창에서 글을 실제로 달기
  핵심: 빈 글이거나 보내는 중이면 «게시»를 막는다. 성공하면 입력창을 비우고, 실패하면 쓴 글을 두고 토스트를 띄운다.
  이유: 빈 글을 보내면 서버가 거절한다. 실패했는데 입력창을 비우면 쓴 글이 사라진다.
  실행: useAddComment(viewerId)로 보낸다. canSubmit이 아니면 버튼이 disabled다. onSuccess는 setContent(""), onError는 showToast다.
  활용: 피드 카드와 게시물 상세가 같은 입력창을 쓸 때 쓴다.
*/

// ~/instagram-next/components/CommentForm.tsx
import { useState } from "react";
import type { SubmitEvent } from "react";
import styles from "./FeedItem.module.scss";
import { ApiError } from "@/services/api.js";
import { useAddComment } from "@/hooks/useAddComment.ts";
import { useUiStore } from "@/stores/useUiStore.ts";

// 게시물 번호는 필수다. 보는 사람의 번호는 내 정보를 받기 전이면 undefined다.
interface CommentFormProps {
  postId: number;
  viewerId: number | undefined;
}

// 피드 카드와 상세 모달이 함께 쓰는 댓글 입력창이다. 어느 게시물에 달지는 postId 로 받는다.
// viewerId 는 지금 보는 사람이다. 댓글 수를 바꿀 캐시의 키를 맞추는 데 쓴다.
const CommentForm = ({ postId, viewerId }: CommentFormProps) => {
  const [content, setContent] = useState("");
  const { mutate, isPending } = useAddComment(viewerId);
  const showToast = useUiStore((state) => state.showToast);

  // 앞뒤 공백을 뗀 글이 비었거나 보내는 중이면 «게시» 를 누를 수 없다.
  const canSubmit = content.trim() !== "" && !isPending;

  // form을 보낼 때 오는 이벤트라서 대상은 form이다.
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    mutate(
      { postId, content: content.trim() },
      {
        // 달았으면 입력창을 비운다.
        onSuccess: () => setContent(""),
        // 달지 못했으면 쓴 글을 그대로 두고 알림을 띄운다.
        onError: (error) => {
          showToast(error instanceof ApiError ? error.message : "댓글을 달지 못했어요. 다시 시도해 주세요.", "error");
        },
      },
    );
  };

  return (
    <form className={styles.commentForm} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="댓글 달기..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className={styles.commentInput}
      />
      <button
        type="submit"
        className={styles.commentSubmit}
        disabled={!canSubmit}
      >
        게시
      </button>
    </form>
  );
};

export default CommentForm;
