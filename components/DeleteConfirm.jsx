/*
  복습: 게시물과 댓글을 지우기 전에 같은 확인창으로 묻기
  핵심: «삭제»는 onConfirm, «취소»는 onCancel이다. 제목과 설명을 넘기지 않으면 게시물 삭제 문구다. 지우는 동안에는 삭제를 누를 수 없다.
  이유: 게시물 확인과 댓글 확인은 마크업이 같고 문장만 다르다.
  실행: title과 message 기본값은 «게시물을 삭제하시겠어요?», «삭제한 게시물은 되돌릴 수 없습니다.»다. isDeleting이면 삭제 버튼이 disabled다.
  활용: … 메뉴의 게시물 삭제와 댓글 삭제가 같은 창을 열 때 쓴다.
*/

// ~instagram-next/components/DeleteConfirm.jsx
import styles from "./CreateFeedModal.module.scss";

// 게시물이나 댓글을 정말 지울지 묻는다. 만들기 모달의 «게시물을 삭제하시겠어요?» 와 같은 마크업이고 글자만 다르다.
// 묻는 글자(title . message)는 부르는 쪽이 정한다. 주지 않으면 게시물을 지울 때의 글자다.
// «삭제» 를 누르면 onConfirm, «취소» 를 누르면 onCancel 을 부른다. 지우는 동안에는 «삭제» 를 누를 수 없다.
const DeleteConfirm = ({
  title = "게시물을 삭제하시겠어요?",
  message = "삭제한 게시물은 되돌릴 수 없습니다.",
  isDeleting,
  onConfirm,
  onCancel,  
}) => (
  <div className={styles.modalContainer}>
    <div className={styles.nestedModal}>
      <div className={styles.nestedModalContent}>
        <div className={styles.nestedModalTitle}>
          <h3>{title}</h3>
          <p>{message}</p>
        </div>
        <div className={styles.nestedModalButtons}>
          <button className={styles.deleteButton} onClick={onConfirm} disabled={isDeleting} type="button">
            삭제
          </button>
          <button className={styles.cancelButton} onClick={onCancel} type="button">
            취소
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default DeleteConfirm;