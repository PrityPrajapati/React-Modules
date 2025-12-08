import React, { useRef } from 'react';

export default function Counter(props) {

    const [count, setCount] =React.useState(0);

    function increment(){
        setCount(count + 1);
    }

    function decrement(){
        setCount(count - 1);
    }

    function reset(){
        setCount(0);
    }

    return (
        <div>
            <h2>Counter Component</h2>
            <h3>Counter :- 0</h3>

        <div>
            <button onClick={()=>{increment()}}>Increment</button>
            <button onClick={()=>{decrement()}}>Decrement</button>
            <button onClick={()=>{reset()}}>Reset</button>
        </div>
        </div>
    )
}