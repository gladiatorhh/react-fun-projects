import { useCallback, useRef, useState } from "react";

import QUESTIONS from "../questions.js";

import quizCompleteImg from "../assets/quiz-complete.png";
import Question from "./Question.jsx";
import Summary from "./Summary.jsx";

export default function Quizzes() {
    const [userAnswers, setUserAnswers] = useState([]);

    const activeQuestionIndex = userAnswers.length;
    const quizFinished = QUESTIONS.length === userAnswers.length;

    const handelSelectedAnswer = useCallback(function handelSelectedAnswer(selectedAnswer) {
        setUserAnswers(prevAnswers => {
            return [...prevAnswers, selectedAnswer];
        });
    }, []);

    const onTimerEnded = useCallback(() => handelSelectedAnswer(null), []);

    if (quizFinished) {
        return (
            <Summary answers={userAnswers} />
        );
    }


    return (
        <div id="quiz">
            <Question key={activeQuestionIndex} index={activeQuestionIndex} onSelectAnswer={handelSelectedAnswer} onSkipAnswer={onTimerEnded} />
        </div>
    );
}