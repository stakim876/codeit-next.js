/*
  복습: 대화방을 고르기 전 오른쪽 빈 화면 두기
  핵심: 고른 방이 없으면 종이비행기와 «내 메시지»만 보여 준다.
  이유: 목록은 레이아웃이 그린다. 이 페이지는 오른쪽 칸만 맡는다.
  실행: /direct/inbox는 main과 pane으로 빈 상태를 가운데에 둔다.
  활용: 목록에서 방을 누르기 전 안내가 필요할 때 쓴다.
*/

// ~/instagram-next/app/(main)/direct/inbox/page.js
import { FaRegPaperPlane } from "react-icons/fa6";
import styles from "@/components/DirectPage.module.scss";

// 아직 대화방을 고르지 않았을 때 오른쪽에 보이는 화면
export default function InboxPage() {
  return (
    <main className={`${styles.main} ${styles.pane}`}>
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <FaRegPaperPlane size={48} />  
        </div>
        <h2 className={styles.emptyTitle}>내 메시지</h2>
        <p className={styles.emptyHint}>친구에게 메시지를 보내보세요.</p>
        </div>  
    </main>
  );   
}