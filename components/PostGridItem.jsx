/*
  복습: 그리드 칸 하나를 누르며 게시물로 가기
  핵심: 칸을 누르면 /p/번호로 간다. 첫 줄 사진은 바로 받고, 여러 장이면 배지를 그린다.
  이유: 그리드는 썸네일만 보여 준다. 본문과 댓글은 그 게시물 주소에서 본다.
  실행: isFirstRow면 loading은 eager, 아니면 lazy다. 마우스를 올리면 좋아요 수와 댓글 수가 보인다.
  활용: PostGrid가 게시물 하나를 칸으로 그릴 때 쓴다.
*/

// ~/instagram-next/components/PostGridItem.jsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaHeart, FaComment } from "react-icons/fa6";
import styles from "./PostGridItem.module.scss";

// 그리드의 칸 하나 - 누르면 게시물 하나의 주소로 간다. 사진 위에 마우스를 올리면 좋아요 수와 댓글 수가 보인다.
const PostGridItem = ({ post, isFirstRow }) => {
  const router = useRouter();
  
  return (
    <div className={styles.gridItem} onClick={() => router.push(`/p/${post.id}`)}>
      <Image
        src={post.thumbnailUrl}
        alt="게시물 썸네일"
        className={styles.thumbnail}
        width={300}
        height={300}
        loading={isFirstRow ? "eager" : "lazy"}
       />
       {post.multipleImages && (
         <div className={styles.multiImageBadge} aria-label="여러 장의 이미지가 포함된 게시물">
           <span className={styles.multiImageBack} />
           <span className={styles.multiImageFront} />
        </div>    
       )}   
       <div className={styles.overlay}>
         <span>
           <FaHeart /> {post.likeCount.toLocaleString()} 
         </span>
         <span>
           <FaComment /> {post.commentCount.toLocaleString()} 
         </span>
       </div>
    </div> 
  );  
}

export default PostGridItem;