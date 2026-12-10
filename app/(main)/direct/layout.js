/*
  복습: 메시지 화면을 왼쪽 목록과 오른쪽 페이지로 나누기
  핵심: 목록은 이 레이아웃이 고정하고, 빈 수신함이나 고른 방은 children이다.
  이유: 방을 바꿔도 목록을 다시 그리지 않는다. 대화방 폴더 안에 두면 수신함에는 목록이 안 붙는다.
  실행: /direct/inbox와 /direct/t/번호가 이 틀을 같이 쓴다. 왼쪽은 ConversationList다.
  활용: 주소만 바뀌고 옆 목록은 유지되는 화면을 나눌 때 쓴다.
*/

// ~/instagram-next/app/(main)/direct/layout.js
import styles from "@/components/DirectPage.module.scss";
import DirectContainer from "@/components/DirectContainer.jsx";
import ConversationList from "@/components/ConversationList.jsx";

// DM 화면 틀 - 왼쪽으로 대화방 목록, 오른쪽은 주소에 따라 바뀌는 페이지다.
// 방을 바꿔도 이 레이아웃은 그대로라 목록을 다시 그리지 않는다.
export default function DirectLayout({ children }) {
  return (
    <DirectContainer>
      <div className={styles.list}>
        <ConversationList />    
    </div>  
     {children}
    </DirectContainer>
  );  
}