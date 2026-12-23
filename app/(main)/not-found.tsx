/*
  복습: 메인 레이아웃 안의 없는 주소는 사이드바를 다시 그리지 않기
  핵심: (main) 없는 주소는 profileMain만 그린다. Sidebar는 레이아웃이 이미 그린다.
  이유: 여기서 Sidebar를 또 그리면 사이드바가 두 번 나온다.
  실행: 문장은 «이런 주소는 없어요.»다.
  활용: 프로필 API가 404인 주소가 이 화면과 같은 문장을 보여줄 때 쓴다.
*/

// ~/instagram-next/app/(main)/not-found.tsx
// 그리는 내용은 그대로다. 파일만 TypeScript로 바꿨다.
import styles from "@/components/StatusMessage.module.scss";
import profile from "@/components/ProfilePage.module.scss";

export default function NotFound() {
  return (
    <main className={profile.profileMain}>
      <p className={styles.emptyHint}>이런 주소는 없어요.</p>
    </main>
  );
}
