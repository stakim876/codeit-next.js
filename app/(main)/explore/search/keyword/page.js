/*
  복습: 주소의 태그 이름으로 그 태그가 달린 게시물 그리드를 보여 주기
  핵심: ?q= 에서 #을 뗀 이름이 태그다. 이름이 없거나 두 번 오면 안내 문장만 그린다.
  이유: 태그 페이지는 어느 태그인지가 경로가 아니라 검색어에 있다. 쿼리는 요청이 와야 읽을 수 있다.
  실행: /explore/search/keyword?q=#노을 이면 HashtagPosts에 «노을»을 넘긴다. 읽기는 Suspense 안에 둔다.
  활용: 글 안의 해시태그를 눌러 그 태그 게시물만 볼 때 쓴다.
*/

// ~/instagram-next/app/(main)/explore/search/keyword/page.js
import { Suspense } from "react";
import styles from "@/components/StatusMessage.module.scss";
import profile from "@/components/ProfilePage.module.scss";
import HashtagPosts from "@/components/HashtagPosts.jsx";

// 주소의 ?q=%23노을 에서 해시태그 이름을 꺼낸다 - 앞의 # 을 뗀다.
// q 가 없거나(주소를 직접 친 경우) 같은 이름이 두 번 와서 배열이면 이름이 없는 것으로 본다.
async function HashtagContent({ searchParams }) {
  const { q } = await searchParams;
  const name = typeof q === "string" ? q.replace(/^#/, "") : "";
  
   if (name === "") {
    return (
      <main className={profile.profileMain}>
        <p className={styles.emptyHint}>검색할 해시태그가 없습니다. URL에 ?q=#태그명 형식으로 접근해 주세요.</p>
      </main>
    );
  }

  return <HashtagPosts name={name} />;
}

// 주소에 쿼리를 읽는 부분은 Suspense 안에 둔다 - 상세 페이지가 주소의 번호를 읽을 때와 같다.
export default function HashtagPage({ searchParams }) {
  return (
    <Suspense fallback={null}>
       <HashtagContent searchParams={searchParams} /> 
    </Suspense>
  );  
}