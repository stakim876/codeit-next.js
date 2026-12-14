/*
  복습: 안 읽은 메시지 앞에 New messages 줄 넣기
  핵심: 양옆 선 사이에 New messages를 적는다.
  이유: 창을 연 순간 안 읽었던 메시지가 어디서부터인지 보여 준다. 날짜 줄과는 다른 표시다.
  실행: MessagePane이 읽음으로 바뀐 가장 오래된 메시지 앞에 이 줄을 둔다.
  활용: 채팅 창이 새로 온 메시지 묶음의 시작을 한 줄로 나눌 때 쓴다.
*/

// ~/instagram-next/components/NewMessagesDivider.jsx
import styles from "./NewMessagesDivider.module.scss";

const NewMessagesDivider = () => (
  <div className={styles.wrap}>
    <span className={styles.line} />
    <span className={styles.label}>New messages</span>
    <span className={styles.line} />
  </div>  
);

export default NewMessagesDivider;