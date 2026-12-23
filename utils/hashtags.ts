/*
  복습: 글을 일반 글자와 해시태그 조각으로 나누기
  핵심: # 뒤에 영문, 숫자, 한글, 밑줄이 이어지면 태그다. 이름은 #을 떼고 소문자다.
  이유: 화면의 글자와 서버가 저장한 태그 이름을 같은 규칙으로 맞춰야 링크가 그 태그를 찾는다.
  실행: splitHashtags는 홀수 번째 조각에 name을 붙인다. 짝수 번째는 글자만 담는다.
  활용: HashtagText가 태그 링크를 고를 때 쓴다.
*/

// ~/instagram-next/utils/hashtags.ts

// 서버의 utils/hashtage.js 와 같은 규칙이다 - # 바로 뒤에 영문, 숫자, 한글, 밑줄(_)이 이어지는 곳이 해시태그다.
// 규칙을 바꾼 때는 두 파일을 함께 고친다. 괄호로 감싸면 split 이 나눈 자리의 글자도 결과에 넣어 준다.
const HASHTAG = /(#[0-9A-Za-z가-힣_]+)/;

// 글을 «그냥 글자» 와 «해시태그» 조각으로 나눈다. split 결과는 글자 . 태그 . 글자 . 태그 ... 차례라 홀수 번째가 태그자.
// 태그 조각에는 링크에 쓸 이름도 함께 담는다 - 서버가 저장한 이름처럼 # 을 떼고 소문자로.
// 나눌 글은 문자열이다.
export function splitHashtags(content: string) {
  return content.split(HASHTAG).map((text, index) =>
    index % 2 === 1 ? { text, name: text.slice(1).toLowerCase() } : { text },
 );
}