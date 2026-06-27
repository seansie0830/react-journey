import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import Counter from '@/component/Counter.jsx' 
import "./App.css";


function App() {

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
        <Counter></Counter>
      </div>
    </>
  );
}

export default App;
