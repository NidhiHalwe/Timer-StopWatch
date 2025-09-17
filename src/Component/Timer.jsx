import { useEffect, useState } from "react"

export default function Timer(){
    const [second,setSecond]=useState(10);
    const [input,setInput]= useState();
    const [isRunning,setIsRunning]=useState(false);

    useEffect(()=>{
        let Interval=null;
        if(isRunning && second>0){
             Interval=setInterval(()=>{
            setSecond((prev)=> prev-1);
            },1000)
          
        }else if (second===0){
            setIsRunning(false);
            clearInterval(Interval);
        }

        return()=> clearInterval(Interval);
    },[second,isRunning]);

    const startTimer=()=>{
        setIsRunning(true);
    }
    const stopTimer=()=>{
        setIsRunning(false);
    }
    const resetTimer=()=>{
        setIsRunning(false);
        setSecond(0);
    }
    const handleInput=(e)=>{
        setInput(Number(e.target.value));
    }

    const setTimer =()=>{
        setSecond(input);
    }

    return(
        <div style={{textAlign:"center",marginTop:"100px"}}>
        <h1>Its A Timer Bro!!</h1>
         
         <input type="number" value={input} onChange={handleInput} />
         <button onClick={setTimer}>Set Timer</button>
        <h2>{second}</h2>
        <br />
        <div>
        <button onClick={startTimer} disabled={isRunning || second===0}>Start</button>
        <button onClick={stopTimer} disabled={!isRunning}>Stop</button>
        <button onClick={resetTimer}>Reset</button>
        </div>
        </div>
    )
    


}
