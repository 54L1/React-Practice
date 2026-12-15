
import { useState } from 'react';


function Timer() {
    const [timer, setTimer] = useState(0);
    const [run, setRun] = useState(null);

    function start() {
        if (run === null) {
            const st = setInterval(() => {
                return setTimer(prev => prev + 1);
            }, 1000);
            setRun(st);
        }
    }
    if(timer === 11){
        setTimer(-11);
    }

    function stop() {
        if (run !== null) {
            clearInterval(run);
            setRun(null);
        }
    }

    function reset() {
        stop();
        setTimer(0);
    }

    return (
        <div>
            <h1>Timer : {timer}</h1>
            <button onClick={start}> START</button>
            <button onClick={stop}>STOP</button>
            <button onClick={reset}> RESET</button>
        </div>
    );
}
export default Timer;