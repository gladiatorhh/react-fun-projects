import { useState } from "react";

import QuestionTimer from "./QuestionTimer.jsx";
import Answers from "./Answers.jsx";

import QUESTIONS from "../questions.js";

export default function Question({ index, onSelectAnswer, onSkipAnswer }) {
    const [answer, setAnswer] = useState({
        selectedAnswer: '',
        isCorrect: null
    });

    let waitingTime = 10000;

    if (answer.selectedAnswer) {
        waitingTime = 1000;
    }

    if (answer.selectedAnswer && answer.isCorrect !== null) {
        waitingTime = 2000;
    }

    function handleSelectAnswer(answer) {
        setAnswer({
            selectedAnswer: answer,
            isCorrect: null
        });

        setTimeout(() => {
            setAnswer(prevState => ({
                ...prevState,
                isCorrect: QUESTIONS[index].answers[0] === answer,
            }));

            setTimeout(() => {
                onSelectAnswer(answer)
            }, 2000);
        }, 1000);
    }

    let answerState = '';
    console.log(answer.isCorrect)
    if (answer.selectedAnswer && answer.isCorrect !== null) {
        answerState = answer.isCorrect ? "correct" : "wrong";
    }
    else if (answer.selectedAnswer && (answer.isCorrect === null)) {
        answerState = "answered";
    }

    return (
        <div id="question">
            <QuestionTimer key={waitingTime} time={waitingTime} onTimeEnded={answer.selectedAnswer === "" ? onSkipAnswer : null} mode={answerState} />
            <h2>{QUESTIONS[index].text}</h2>
            <Answers answers={QUESTIONS[index].answers} answerState={answerState}
                selectedAnswer={answer.selectedAnswer} onSelect={handleSelectAnswer} />
        </div>
    );
}