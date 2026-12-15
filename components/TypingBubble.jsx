/*
  복습: 상대가 입력 중이면 점 세 개 말풍선 그리기
  핵심: 상대 사진 옆에 점 세 개가 위아래로 움직이는 말풍선을 둔다.
  이유: 상대가 글을 치는 동안 대화가 이어지고 있다는 것을 보여 준다.
  실행: avatarUrl이 없으면 기본 사진이다. 점은 시차를 두고 bounce한다.
  활용: 메시지 창 맨 아래에 상대의 입력 중 표시를 그릴 때 쓴다.
*/

// ~/instagram-next/components/TypingBubble.jsx
import Image from "next/image";
import styles from "./TypingBubble.module.scss";
import { DEFAULT_PROFILE_IMAGE } from "@/utils/profileImage.js";


const TypingBubble = ({ avatarUrl }) => (
  <div className={styles.row}>
    <div className={styles.avatarSlot}>
      <Image src={avatarUrl ?? DEFAULT_PROFILE_IMAGE} alt="" width={28} height={28} className={styles.avatar} />  
    </div>
    <div className={styles.bubble} aria-label="입력 중">
      <span className={styles.dot} />
      <span className={styles.dot} />
      <span className={styles.dot} />   
    </div>
  </div>  
);

export default TypingBubble;