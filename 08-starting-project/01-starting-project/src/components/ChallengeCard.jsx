import { useRef, useState } from "react"
import Modal from "./Modal";

export default function ChallengeCard({ title, targetTime }) {
    const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
    const timer = useRef();
    const modalRef = useRef();
    const isTimerActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

    if (timeRemaining <= 0) {
        clearInterval(timer.current);
        modalRef.current.show();
    }

    function startButtonHandler() {
        timer.current = setInterval(() => {
            setTimeRemaining(prevTime => prevTime - 10);
        }, 10);
    }

    function stopButtonHandler() {
        clearInterval(timer.current);
        modalRef.current.show();
    }

    function cardRestHandler() {
        setTimeRemaining(targetTime * 1000);
    }

    return (
        <>
            <Modal ref={modalRef} targetTime={targetTime} onReset={cardRestHandler} timeRemaining={timeRemaining} />
            <section className="challenge">
                <h2>{title}</h2>
                <p className="challenge-time">
                    {targetTime} second{targetTime > 1 ? "s" : undefined}
                </p>
                <p>
                    <button onClick={isTimerActive ? stopButtonHandler : startButtonHandler}>{isTimerActive ? "Stop timer" : "Start Challenge"}</button>
                </p>
                <p className={isTimerActive ? "active" : undefined}>
                    {isTimerActive ? "Time is running ...." : "Timer inactive"}
                </p>
            </section>
        </>
    )
}