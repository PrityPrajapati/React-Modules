import React ,{useState} from 'react';

export default function ShowHide() {
    const [isVisible, setIsVisible] = useState(true);

    function show(){
        setIsVisible(true);
    }

    function hide(){
        setIsVisible(false);
    }

 return (
        <>
            <h1>Show Hide Component</h1>

            {isVisible && <h2>Web Application Development</h2>}

            <div>
                <button onClick={show}>Show</button>
                <button onClick={hide}>Hide</button>
            </div>
        </>
    );
}