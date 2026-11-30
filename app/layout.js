/*
  복습: 모든 페이지를 같은 레이아웃으로 감싸고 탭 제목을 정하기
  핵심: QueryProvider가 페이지를 감싼다. 그 옆에 글 작성 창과 GlobalToast를 붙인다. 제목 기본값은 Instagram이다.
  이유: 받아 둔 데이터와 알림을 페이지마다 새로 만들지 않는다. 글 작성 창과 알림을 페이지 안에 두면 이동할 때마다 사라진다.
  실행: metadataBase는 SITE_URL이다. 페이지가 제목을 주면 %s • Instagram이 되고, 없으면 Instagram이다. 알림은 toast 스토어를 GlobalToast가 그린다.
  활용: 앱 전체의 제목, 공유 미리보기, 글 작성 창, 알림을 한곳에서 붙일 때 쓴다.
*/

// ~/instagram-next/app/layout.js
import "@/styles/global.scss";
import QueryProvider from "@/components/QueryProvider.jsx";
import CreateFeedModalRoot from "@/components/CreateFeedModalRoot.jsx";
import GlobalToast from "@/components/GlobalToast.jsx";

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL),
  title: {
    default: "Instagram",
    template: "%s • Instagram",
  },
  description: "친구들이 올린 사진을 보고, 내 사진도 올려보세요.",
  openGraph: {
    siteName: "Instagram",
    images: "/phones.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <QueryProvider>
          {children}
          <CreateFeedModalRoot />
          <GlobalToast />
        </QueryProvider>
      </body>
    </html>
  );
}
