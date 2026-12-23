// ~/instagram-next/components/FeedItemContent.tsx
import Link from "next/link";
import styles from "./FeedItem.module.scss";
import FeedItemCaption from "./FeedItemCaption.tsx";
import type { Post } from '@/types/post.ts';

// 게시물 전체 대신 이름, 글, 작성 시각만 받는다.
type FeedItemContentProps = Pick<Post, 'username' | 'content' | 'createdAt'>;

const FeedItemContent = ({
  username,
  content,
  createdAt,
}: FeedItemContentProps) => {
  return (
    <div className={styles.text}>
      <Link
        href={`/${username}`}
        className={styles.username}>
        {username}
      </Link>
      <FeedItemCaption
        content={content}
        createdAt={createdAt}
      />
    </div>
  );
};

export default FeedItemContent;