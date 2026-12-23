/*
  복습: 글 안의 해시태그만 태그 페이지 링크로 바꾸기
  핵심: splitHashtags가 나눈 조각 중 이름이 있는 것만 Link다. 주소의 q는 #과 저장한 소문자 이름이다.
  이유: 화면에 보이는 글자는 쓴 그대로 두고, 서버가 저장한 이름과 링크를 맞춘다.
  실행: #노을 은 /explore/search/keyword?q=%23노을 로 간다. 태그가 아닌 글자는 그대로 둔다.
  활용: 피드 캡션과 게시물 상세의 원글에 쓴다.
*/

// ~/instagram-next/components/HashtagText.tsx
import Link from "next/link";
import { splitHashtags } from "@/utils/hashtags.ts";

// 글이 없으면 null이 온다. 그때는 그리지 않는다.
interface HashtagTextProps {
  text: string | null;
}

// 글은 쓴 그대로 보여 주고, 해시태그 조각만 태그 페이지로 가는 링크로 바꾼다.
// 링크 주소에는 글에 적힌 글자가 아니라 저장한 이름(소문자)을 싣는다.
const HashtagText = ({ text }: HashtagTextProps) => {

  if (text == null) return null;

  return splitHashtags(text).map((part, index) =>
    part.name === undefined ? (
      part.text
    ) : (
      <Link
        key={index}
        href={`/explore/search/keyword?q=${encodeURIComponent(`#${part.name}`)}`}
        className='hashtag-link'>
        {part.text}
      </Link>
    ),
  );
};

export default HashtagText;