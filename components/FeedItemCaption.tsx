/*
  복습: 피드 카드의 글과 시간을 그리기
  핵심: 글은 HashtagText에 넘긴다. 시간은 timeAgo로 바꾼다.
  이유: 피드 글 안의 태그를 누르면 그 태그 페이지로 가야 한다. 글자만 그리면 링크가 없다.
  실행: content는 HashtagText의 text다. createdAt은 카드 아래 시각이다.
  활용: 피드 카드의 캡션에 쓴다.
*/

// ~/instagram-next/components/FeedItemCaption.tsx
import styles from "./FeedItem.module.scss";
import { timeAgo } from "../utils/timeAgo.js";
import HashtagText from "./HashtagText.tsx";
import type { Post } from '@/types/post.ts';

// 게시물 전체 대신 글과 작성 시각만 받는다.
type FeedItemCaptionProps = Pick<Post, 'content' | 'createdAt'>;

const FeedItemCaption = ({ content, createdAt }: FeedItemCaptionProps) => {
  return (
    <>
      <span className={styles.caption}>
        <HashtagText text={content} />
      </span>
      <div className={styles.time}>{timeAgo(createdAt)}</div>
    </>
  );
};

export default FeedItemCaption;