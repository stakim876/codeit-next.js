// ~/instagram-next/components/CommentArea.jsx
import styles from "./FeedItem.module.scss";
import { Children, type ReactNode } from 'react';

interface CommentAreaProps {
  children: ReactNode;
}

const CommentArea = ({ children }: CommentAreaProps) => {
  return <div className={styles.postComments}>{children}</div>
};

export default CommentArea;