import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="mx-auto max-w-xl">
        <h2 className="text-2xl text-center">
          this is the second header
        </h2>
        <p>
          and this is sandwitched between mx-auto , and appropriately centered in the location of main page

        </p>
      </div>
    </>
  );
}

export default App;
