import React from "react";

export default function StopWatch() {
    const [hours, setHours] = React.useState(0);
    const [minutes, setMinutes] = React.useState(0);
    const [seconds, setSeconds] = React.useState(0);

    const intervalRef = React.useRef(null);

    function start() {
        if (intervalRef.current) return; // prevent multiple intervals

        intervalRef.current = setInterval(() => {
            setSeconds((prev) =>{
                if (prev === 59) {
                    setMinutes((m) => {
                        if (m === 59) {
                            setHours((h) => h + 1);
                            return 0;
                        }
                        return m + 1;
                    });
                    return 0;
                }
                return prev + 1;
            });
        }, 1000);
    }

    function stop() {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
    }

    function reset() {
        stop();
        setHours(0);
        setMinutes(0);
        setSeconds(0);
    }

    return (
        <>
            <h1>StopWatch</h1>

            <h2>
                {String(hours).padStart(2, "0")} :
                {String(minutes).padStart(2, "0")} :
                {String(seconds).padStart(2, "0")}
            </h2>

            <div>
                <button onClick={start}>Start</button>
                <button onClick={stop}>Stop</button>
                <button onClick={reset}>Reset</button>
            </div>
        </>
    );
}