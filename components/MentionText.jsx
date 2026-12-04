/*
  복습: 댓글 글의 @이름을 프로필 링크로 바꾸기
  핵심: splitMentions가 나눈 조각 중 사용자 이름이 있는 것만 /이름으로 가는 링크가 된다.
  이유: 글 전체는 쓴 그대로 두고, @이름만 그 사람 프로필로 보낸다.
  실행: 링크 클래스는 mention-link이고 글자 색은 #00376b이다.
  활용: 원댓글과 답글 본문이 이 컴포넌트로 글을 그릴 때 쓴다.
*/

// ~/instagram-next/components/MentionText.jsx
import Link from "next/link";
import { splitMentions } from "@/utils/mentions.js";

// 댓글과 답글의 글은 쓴 그대로 보여 주고, «@이름» 조각만 그 사람의 프로필로 가는 링크로 바꾼다.
const MentionText = ({ text }) => {
  return splitMentions(text).map((part, index) => 
    part.username === undefined ? (
     part.text   
   )  : (
      <Link 
        key={index}
        href={`/${part.username}`}
        className="mention-link"
        style={{ cursor: "pointer", color: "#00376b", display: "inline" }}
     >
        {part.text}
      </Link>
    ),
  );
};

export default MentionText;