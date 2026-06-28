import { useState } from "react";
import reactLogo from "@/assets/react.svg";
import viteLogo from "@/assets/vite.svg";
import heroImg from "@/assets/hero.png";
import Counter from '@/component/Counter.jsx' 
import { BrowserRouter , Route ,Routes } from "react-router";
import "@/App.css";
import First from "@/views/First";


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path ='/first' element= {<First/>}>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
