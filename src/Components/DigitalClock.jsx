import React from 'react';

export default function DigitalClock(){

    const[hours,setHours]=React.useState(0);
    const[minutes,setMinutes]=React.useState(0);
    const[seconds,setSeconds]=React.useState(0);        

    function changeTime(){
        let time=new Date();
        setHours(time.getHours());
        setMinutes(time.getMinutes());
        setSeconds(time.getSeconds());
    }

    setInterval(changeTime,1000);

 return (
    <>
        <h1>Digital Clock</h1>
        <p>Current Time :- {`${hours} : ${minutes} : ${seconds}`}</p>
    </>
);
}
