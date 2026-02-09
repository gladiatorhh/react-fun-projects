import { useEffect, useState } from "react";


export default function QuestionTimer({ time, onTimeEnded, mode }) {
    console.log(mode)
    const [remainingTime, setRemainingTime] = useState(time);
    useEffect(() => {
        const timer = setTimeout(onTimeEnded, time);

        return () => {
            clearTimeout(timer);
        }
    }, [time, onTimeEnded]);

    useEffect(() => {
        const interval = setInterval(() => {
            setRemainingTime(previousTime => previousTime - 100);
        }, 100);

        return () => {
            clearInterval(interval)
        }
    }, []);

    return (<progress id="question-time" max={time} value={remainingTime} className={mode} />);
}