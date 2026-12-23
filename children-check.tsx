// ~/instagram-next/children-check.tsx
// CommentArea는 children으로 글자 하나, 또는 여러 요소를 받는다. children이 없으면 타입이 막는다.
import CommentArea from '@/components/CommentArea.tsx';

export const checks = (
  <>
   <CommentArea>댓글 12개 모두 보기</CommentArea>

   <CommentArea>
     <p>minji 노을 예쁘다</p>
     <p>jaehoon 여기 어디예요?</p>
   </CommentArea>

   {/* <CommentArea /> */}
  </>  
);