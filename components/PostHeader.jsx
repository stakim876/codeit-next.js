/*
  복습: 모달 위쪽에 작성자 이름과 사진을 두기
  핵심: 이름이나 사진을 누르면 /사용자이름 으로 간다.
  이유: 상세에서 작성자 프로필로 바로 갈 수 있어야 한다. 그 주소의 @modal 슬롯은 비워서 모달이 닫힌다.
  실행: router.push(`/${username}`)를 사진과 이름 클릭에 건다. … 버튼은 onOpenOptions를 호출한다.
  활용: 게시물 상세의 작성자 줄로 쓴다.
*/

// ~/instagram-next/components/PostHeader.jsx
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaEllipsis } from "react-icons/fa6";
import styles from "./PostDetailModal.module.scss";

const PostHeader = ({
  username,
  profileImage = "https://picsum.photos/seed/default/40/40",
  onOpenOptions,
}) => {
  const router = useRouter();

  // 사진이나 사용자 이름을 누르면 그 사람의 프로필로 간다.
  const handleUserClick = () => router.push(`/${username}`);

  return (
    <header className={styles.postHeader}>
      <div className={styles.postUserInfo}>
        <div className={styles.postProfileImage} onClick={handleUserClick} style={{ cursor: "pointer" }}>
          <Image
            src={profileImage}
            alt="Profile"
            width={40}
            height={40}
          />
        </div>
        <span className={styles.postUsername} onClick={handleUserClick}>
          {username}
        </span>
      </div>
      <div className={styles.postHeaderRight}>
        <button type="button" className={styles.postOptionsButton} onClick={onOpenOptions}>
          <FaEllipsis />
        </button>
      </div>
    </header>
  );
};

export default PostHeader;
