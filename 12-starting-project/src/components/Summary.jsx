import QUESTIONS from "../questions.js";

export default function Summary({ answers }) {
    const skippedAnswers = answers.filter(a => a === null);
    const correctAnswers = answers.filter((answer, index) => answer === QUESTIONS[index].answers[0]);

    const skippedAnswersShare = Math.round((skippedAnswers.length / answer.length) * 100);
    const correctAnswersShare = Math.round((correctAnswers.length / answer.length) * 100);
    const wrongAnswersShare = 100 - skippedAnswers - correctAnswers;
    
    return (
        <div id="summary">
            <img src={quizCompleteImg} alt="Trophy icon" />
            <h2>Quiz Completed</h2>
            <div id="summary-stats">
                <span className="number">{skippedAnswersShare}%</span>
                <span className="text">Skipped</span>

                <span className="number">{correctAnswersShare}%</span>
                <span className="text">Correctly Answered</span>

                <span className="number">{wrongAnswersShare}%</span>
                <span className="text">Incorrectly Answered</span>
            </div>

            <ol>

                {answers.map((answer, index) => {
                    let cssClasses = "user-answer";
                    if (answer === null) {
                        cssClasses += ' skipped';
                    }
                    else if (answer === QUESTIONS[index].answers[0]) {
                        cssClasses += " correct";
                    }
                    else {
                        cssClasses += " wrong";
                    }
                    return (
                        <li>
                            <h3>{index + 1}</h3>
                            <p className="question">{QUESTIONS[index].text}</p>
                            <p className="">{answer ?? "skipped"}</p>
                        </li>);
                })}


            </ol>
        </div>
    );
}