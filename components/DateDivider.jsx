/*
  복습: 날짜가 바뀌는 메시지 사이에 시각 줄 넣기
  핵심: dateString을 한국 시각 «년 월 일 오전/오후 시:분»으로 바꾼다.
  이유: 말풍선마다 시각을 적으면 같은 날 대화가 반복된다. 그날 첫 메시지에만 둔다.
  실행: 값이 없으면 null이다. formatDateLabel은 Intl.DateTimeFormat ko-KR이다.
  활용: 채팅처럼 시간이 이어지는 목록에서 날이 바뀔 때 쓴다.
*/

// ~/instagram-next/components/DateDivider.jsx
import styles from "./DateDivider.module.scss";

// 「2026년 11월 26일 오후 6:30」같은 글자로 바꾼다.
const formatDateLabel = (date) => {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);  
};

// 날짜가 바뀌는 곳에 넣는 줄 - 그날 첫 메시지의 사각을 보여 준다.
const DateDivider = ({ dateString }) => {
  if (!dateString) return null;
  const data = new Date(dateString);
  return <div className={styles.divider}>{formatDateLabel(data)}</div>;  
};

export default DateDivider;