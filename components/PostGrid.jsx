/*
  복습: 게시물 목록을 세 칸 그리드로 그리기
  핵심: 글이 없으면 «게시물이 없습니다.»다. 있으면 PostGridItem에 넘기고, 첫 줄 세 칸만 바로 받는다.
  이유: 첫 줄은 화면 맨 위라 늦게 받으면 빈 칸이 먼저 보인다.
  실행: posts를 돌며 index가 3보다 작으면 isFirstRow가 true다. 칸 키는 post.id다.
  활용: 태그 페이지처럼 글을 격자 사진으로 볼 때 쓴다.
*/

// ~/instagram-next/components/PostGrid.jsx
import styles from "./PostGrid.module.scss";
import PostGridItem from "./PostGridItem.jsx";

const PostGrid = ({ posts }) => {
  if (posts.length === 0) {
    return <p className={styles.noPosts}>게시물이 없습니다.</p>;
  }  

  return (
    <div className={styles.postGrid}>
      {posts.map((post, index) => (
        // 첫 줄의 세 칸은 화면 맨 위 사진이라 바로 받는다.
        <PostGridItem key={post.id} post={post} isFirstRow={index < 3} />
      ))}   
    </div>
  );
};  

export default PostGrid;