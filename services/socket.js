/*
  복습: 메시지 실시간 연결을 화면 전체가 하나 쓰기
  핵심: getSocket은 처음 부를 때만 io를 만든다. 주소를 안 주면 이 화면과 같은 주소로 연다.
  이유: 모듈을 읽는 즉시 연결하면 서버에서 화면을 그릴 때도 소켓이 열린다. 브라우저에서 부를 때만 만든다.
  실행: addTrailingSlash는 false다. next.config.mjs의 /socket.io rewrite가 백엔드로 넘긴다.
  활용: 메시지 보내기처럼 여러 화면이 같은 실시간 연결을 나눌 때 쓴다.
*/

// ~/instagram-next/services/socket.js
import { io } from "socket.io-client";

// 화면 전체가 연결 하나를 같이 쓴다 - 처음 부를 때 만든다.
// 모듈 맨 위에서 바로 만들면 서버에서 화면을 그릴 때도 연결을 열리고 한다. 브라우저에서 부를 때만 만든다.
let socket = null;

export function getSocket() {
  if (socket === null) {
    // 주소를 안 주면 이 화면과 같은 주소로 연다 - next.confing.mjs 의 rewrites 가 백엔드로 넘긴다.
    // Next.js 는 끝에 / 가 붙은 주소를 / 를 뗀 주소로 보내 버려서(3008), 처음부터 / 없이 부른다.
    socket = io({ addTrailingSlash: false });
  }  

  return socket;
}