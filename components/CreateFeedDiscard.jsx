/*
  복습: 글 쓰는 단계에서 창을 닫기 전에 버릴지 묻기
  핵심: «삭제»는 onConfirm, «취소»는 onCancel이다. 이 컴포넌트는 묻기만 하고, 창을 닫는 일은 부모가 한다.
  이유: 고른 사진과 쓴 글은 아직 서버에 없다. 바로 닫으면 그 내용이 저장 없이 사라진다.
  실행: 제목은 «게시물을 삭제하시겠어요?»다. 삭제를 누르면 onConfirm, 취소를 누르면 onCancel이 호출된다.
  활용: 만들기 2단계에서 ✕나 바깥을 눌렀을 때 확인만 따로 그릴 때 쓴다.
*/

// ~/instagram-next/components/CreateFeedDiscard.jsx
import styles from "./CreateFeedModal.module.scss";

// 글쓰기 단계에서 만들기 모달을 닫으려 하면 모달 위에 띄워 정말 버릴지 묻는다.
// «삭제» 를 누르면 onConfirm, «취소» 를 누르면 onCancel 을 부른다.
const CreateFeedDiscard = ({ onConfirm, onCancel }) => (
  <div className={styles.nestedModal}>
    <div className={styles.nestedModalContent}>
      <div className={styles.nestedModalTitle}>
        <h3>게시물을 삭제하시겠어요?</h3>
        <p>지금 나가면 수정 내용이 저장되지 않습니다.</p>
      </div>
      <div className={styles.nestedModalButtons}>
        <button className={styles.deleteButton} onClick={onConfirm} type="button">
          삭제
        </button>
        <button className={styles.cancelButton} onClick={onCancel} type="button">
          취소
        </button>
      </div>
    </div>
  </div>
);

export default CreateFeedDiscard;
