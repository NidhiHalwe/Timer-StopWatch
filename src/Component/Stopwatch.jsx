import { useEffect, useState } from "react";

export default function Stopwatch(){
    const[isRunning,setIsRunning]=useState(false);
    const[time,setTime]=useState(0);

    useEffect(()=>{
        let interval =0;
        if(isRunning){
         interval=setInterval(() => {
            setTime((prev)=>prev+10);
         }, 10);
        }
        return ()=> clearInterval(interval);
    },[time,isRunning]);



    const start=()=>{
       setIsRunning(true);
    }
    const stop=()=>{
        setIsRunning(false);
    }

    const reset=()=>{
        setIsRunning(false);
        setTime(0);
    }
  const second = Math.floor(time/1000);
  const millisecond = Math.floor(time%1000)/10;


    return(
        <div style={{textAlign:"center",margin:"100px"}}>
            <h1>StopWatch!!!</h1>
            <h2>{second}:{millisecond}</h2>
            <div>
            <button onClick={start} disabled={isRunning}>Start</button>
            <button onClick={stop} disabled={!isRunning}>Stop</button>
            <button onClick={reset}>Reset</button>
            </div>
        </div>
    )
}