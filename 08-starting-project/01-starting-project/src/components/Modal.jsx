import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ ref, targetTime, timeRemaining, onReset }) {
    const modalRef = useRef();
    const userLost = timeRemaining <= 0;
    const formattedRemainingTime = (timeRemaining / 1000).toFixed(2);
    const userScore = Math.round((1 - timeRemaining / (targetTime * 1000)) * 100);
    useImperativeHandle(ref, () => {
        return {
            show() {
                modalRef.current.showModal();
            }
        }
    });

    return createPortal(<dialog ref={modalRef} className="result-modal">
        {userLost && <h2>You Lost</h2>}
        {!userLost && <h2>Your score is {userScore}</h2>}
        <p>The target time was <strong>{targetTime} seconds.</strong></p>
        <p>You stopped the timer with <strong>{formattedRemainingTime} left.</strong></p>
        <form method="dialog" onSubmit={onReset}>
            <button>Close</button>
        </form>
    </dialog>, document.getElementById("modal"));
}