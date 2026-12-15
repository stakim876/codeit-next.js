/*
  복습: 게시물, 인증, 프로필, 사람 찾기 주소를 바깥 서버로 넘기기
  핵심: /api/v2/posts, /api/v2/auth, /api/v2/uploads, /api/v2/hashtags, /api/v2/profiles, /api/v2/members, /api/v2/conversations, /socket.io, /uploads는 이 앱 파일이 없을 때 API_URL의 같은 경로로 다시 보낸다.
  이유: 화면 서버와 게시물 서버의 포트가 다르다. 브라우저는 화면과 같은 주소로만 요청한다. 올린 사진 주소도 그 서버에 있다.
  실행: API_URL이 http://localhost:3000이면 /api/v2/profiles, /api/v2/members, /api/v2/conversations, /socket.io, /uploads/파일도 그 서버의 같은 경로로 간다. /direct는 /direct/inbox로 보낸다. 이 앱에 route.js가 있으면 그 파일이 먼저 받는다.
  활용: 프론트와 API를 다른 포트로 띄우고, 사진 파일까지 화면 주소로 받게 할 때 쓴다.
*/

// ~/instagram-next/next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // /direct 로 오면 대화방 목록 화면 주소로 보낸다 - 주소창의 주소가 바뀐다.
  async redirects() {
    return [{ source: "/direct", destination: "/direct/inbox", permanent: false }];
  },
  async rewrites() {
    return [
      {
        source: "/api/v2/posts/:path*",
        destination: `${process.env.API_URL}/api/v2/posts/:path*`,
      },
      {
        source: "/api/v2/auth/:path*",
        destination: `${process.env.API_URL}/api/v2/auth/:path*`,
      },
      {
        source: "/api/v2/uploads/:path*",
        destination: `${process.env.API_URL}/api/v2/uploads/:path*`,
      },
      {
        source: "/api/v2/hashtags/:path*",
        destination: `${process.env.API_URL}/api/v2/hashtags/:path*`,
      },
      {
        source: "/api/v2/profiles/:path*",
        destination: `${process.env.API_URL}/api/v2/profiles/:path*`,
      },
      {
        source: "/api/v2/members/:path*",
        destination: `${process.env.API_URL}/api/v2/members/:path*`,
      },
      {
        source: "/api/v2/conversations/:path*",
        destination: `${process.env.API_URL}/api/v2/conversations/:path*`,
      },
      {
        source: "/api/v2/notifications/:path*",
        destination: `${process.env.API_URL}/api/v2/notifications/:path*`,
      },
      {
        // 실시간 연결 - 끝에 / 가 없는 주소로 받아 백엔드에는 / 를 붙여 넘긴다.
        source: "/socket.io",
        destination: `${process.env.API_URL}/socket.io/`,
      },
      {
        source: "/uploads/:path*",
        destination: `${process.env.API_URL}/uploads/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [new URL("https://picsum.photos/seed/**")],
  },
};

export default nextConfig;

