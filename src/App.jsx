import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import Counter from '@/component/Counter.jsx' 
import "./App.css";


function App() {
  const [isAlert, setIsAlert] = useState(true);
  
  const flipState =() => { 
    setIsAlert(x => !x)
  }
  return (
    <>
      <div className="mx-auto max-w-xl">
        <h2 className="text-2xl text-center">
          this is the second header
        </h2>
        <p>
          and this is sandwitched between mx-auto , and appropriately centered in the location of main page

        </p>
        <p className="mb-5"> the following is the ultility component , add the useEffect if x mod 13 == 0 , an alert occurs.</p>
        <Counter ifAlert= "{isAlert}"></Counter>
        <p className="my-8 text-3xl"> control area , current state { (isAlert? "Enable" : "Disable")}</p>
        <button onClick={flipState}>flip </button>
        
      </div>
    </>
  );
}

export default App;
