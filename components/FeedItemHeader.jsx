/*
  복습: 피드 카드의 … 버튼을 메뉴로 연결하기
  핵심: … 버튼을 누르면 onOpenOptions가 호출된다.
  이유: 수정과 삭제는 헤더가 하지 않는다. 메뉴를 열지 말지는 카드를 그리는 쪽이 정한다.
  실행: 버튼을 누르면 onOpenOptions가 호출된다. 넘기지 않으면 눌러도 메뉴가 열리지 않는다. profileImage가 null이면 DEFAULT_PROFILE_IMAGE를 쓴다.
  활용: 게시물 페이지 카드에서 … 메뉴를 열 때 쓴다.
*/

// ~/instagram-next/components/FeedItemHeader.jsx
import Link from "next/link";
import Image from "next/image";
import styles from "./FeedItem.module.scss";
import { FaEllipsis } from "react-icons/fa6";
import { DEFAULT_PROFILE_IMAGE } from "@/utils/profileImage.js";
const FeedItemHeader = ({
  username,
  profileImage,
  onOpenOptions,
}) => {
  return (
    <header className={styles.header}>
      <div className={styles.userInfo}>
        <Link href={`/${username}`} className={styles.profileLink}>
          <div className={styles.profileImage}>
            <Image
              // 사진이 없는 사람은 profileImage가 null로 온다. 매개변수 기본값은 undefined일 때만 쓰인다. 
              src={profileImage ?? DEFAULT_PROFILE_IMAGE}
              alt={`${username}의 프로필`}
              width={40}
              height={40}
            />
          </div>
        </Link>
        <div className={styles.userDetails}>
          <Link href={`/${username}`} className={styles.username}>{username}</Link>
        </div>
      </div>
      <button className={styles.optionsButton} onClick={onOpenOptions}><FaEllipsis /></button>
    </header>
  );
};

export default FeedItemHeader;
