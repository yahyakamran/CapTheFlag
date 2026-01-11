import Tape from "./components/Tape.jsx";
import "./App.css";
import { useState } from "react";
import Controlles from "./components/Controlles.jsx";


function App() {
    const arr = [69, 67, 34, 35];
    const [head, setHead] = useState(1);
    return(
        <>
            <Controlles setHead={setHead} head={head} arr={arr}/>
            <Tape arr={arr} head={head}/>
        </>
    )
}

export default App
