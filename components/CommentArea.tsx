// ~/instagram-next/components/CommentArea.tsx
import styles from "./FeedItem.module.scss";
import type { ReactNode } from 'react';

// children은 글자, 요소 하나, 여러 요소가 올 수 있다. 없으면 타입이 막는다.
interface CommentAreaProps {
  children: ReactNode;
}

const CommentArea = ({ children }: CommentAreaProps) => {
  return <div className={styles.postComments}>{children}</div>
};

export default CommentArea;
