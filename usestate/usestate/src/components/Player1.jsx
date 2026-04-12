import { useState } from "react";

const Player1 = () => {
    const [score, setScore] = useState(0);

    const increment = () => {
        setScore(prev => prev + 1);
    };

    const decrement = () => {
        setScore(prev => prev - 1);
    };

    const update = () => {
        setScore(prev => prev +1);
        setScore(prev => prev +1);
        setScore(prev => prev +1);
    };

    const reset = () => {
        setScore(0);
    };

    return (
        <div>
            <h2>Score: {score}</h2>

            <button onClick={increment}>+1</button>
            <button onClick={decrement}>-1</button>
            <button onClick={update}>+3(update)</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
};

export default Player1;