import Timer from "./Timer";
import Stopwatch from "./Stopwatch";
import { useState } from "react";

export default function Clone() {
    const [mode, setMode] = useState("timer");
    return (
        <div style={{textAlign:"center"}}> 
            <h1>Google Timer Clone </h1>
            <div>
                <button onClick={() => setMode("timer")} disabled={mode === "timer"}>Timer</button>
                <button onClick={() => setMode("stopwatch")} disabled={mode === "stopwatch"}>Stopwatch</button>

                {mode === "timer" ? <Timer /> : <Stopwatch />}

            </div>
        </div>
    )
}