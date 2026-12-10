/*
  복습: 메시지 말풍선 하나 그리기
  핵심: 내 메시지는 오른쪽, 상대 메시지는 왼쪽이다. position으로 묶음의 모서리를 줄인다.
  이유: 같은 사람이 잇달아 보낸 말은 첫·가운데·끝의 둥근 모서리가 다르다.
  실행: isMine이면 mine과 bubbleMine, 아니면 other와 bubbleOther다. showAvatar일 때만 사진을 그린다.
  활용: 한 메시지를 보낸 사람과 묶음 위치에 따라 다르게 그릴 때 쓴다.
*/

// ~/instagram-next/components/MessageBubble.jsx
import Image from "next/image";
import styles from "./MessageBubble.module.scss";
import { DEFAULT_PROFILE_IMAGE } from "@/utils/profileImage.js";

// 말풍선 하나 - 내 메시지는 오른쪽, 상대 메시지는 왼쪽이다.
// position 은 같은 사람이 잇달아 보낸 말풍선 묶음에서 이 말풍선의 자리(single . first . middle . last)다.
const MessageBubble = ({ message, isMine, showAvatar, avatarUrl, position }) => {
  const positionClass = styles[`pos-${position}`] || "";

  return (
    <div className={`${styles.row} ${isMine ? styles.mine : styles.other}`}>
      {!isMine && (
        <div className={styles.avatarSlot}>
          {showAvatar && (
            <Image src={avatarUrl ?? DEFAULT_PROFILE_IMAGE} alt="" width={28} height={28} className={styles.avatar} />
          )}
        </div>
      )}
      <div className={`${styles.bubble} ${isMine ? styles.bubbleMine : styles.bubbleOther} ${positionClass}`}>
        {message.content}
      </div>
    </div>
  );
};

export default MessageBubble;