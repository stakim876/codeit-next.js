/*
  복습: 만들기 창 헤더에서 뒤로와 공유하기를 보여 주기
  핵심: 단계 2이고 올리는 중이 아닐 때만 뒤로가 보인다. 공유하기는 단계 2에만 있고, 올리는 중에는 누를 수 없다.
  이유: 사진이 없는 단계 1에는 공유할 것이 없다. 올리는 중에 뒤로 가면 요청과 화면 단계가 어긋난다.
  실행: step이 1이면 제목만 있다. step이 2면 뒤로와 공유하기가 있다. isSharing이면 뒤로를 감추고 공유하기를 disabled로 둔 뒤 스피너를 보여 준다.
  활용: 두 단계 창의 헤더만 따로 둘 때 쓴다.
*/

// ~/instagram-next/components/CreateFeedHeader.jsx
import { FaArrowLeft, FaSpinner } from "react-icons/fa6";
import styles from "./CreateFeedModal.module.scss";

// 만들기 모달의 헤더 — 사진을 고른 뒤(단계 2)에만 뒤로 버튼과 «공유하기» 버튼이 보인다.
// 올리는 동안에는 뒤로 버튼을 감추고, «공유하기» 를 누를 수 없게 한 뒤 그 대신 기다리는 표시를 보여 준다.
const CreateFeedHeader = ({ step, isSharing, onBack, onShare }) => {
  return (
    <div className={styles.modalHeader}>
      <button
        className={styles.backButton}
        onClick={onBack}
        style={{ visibility: step > 1 && !isSharing ? "visible" : "hidden" }}
        type="button"
      >
        <FaArrowLeft />
      </button>

      <h2 className={styles.modalTitle}>새 게시물 만들기</h2>

      {step > 1 && (
        <button
          className={`${styles.nextButton} ${isSharing ? styles.loading : ""}`}
          onClick={onShare}
          disabled={isSharing}
          type="button"
        >
          공유하기
        </button>
      )}

      {isSharing && (
        <div className={styles.loadingSpinner}>
          <FaSpinner />
        </div>
      )}
    </div>
  );
};

export default CreateFeedHeader;
