import "@/index.css";
import { useState } from "react";
function counter() { 
  const [cnt, setCnt] = useState(0);
  const addOne = () => { 
    setCnt(x=>x+1)
  }
  return (<>
    <h4 className="text-2xl"> Counter = {cnt}</h4>
    <div className="flex justify-center">

       <button onClick={addOne} > add 1</button> 
    </div>
  </>
  )
}
export default counter;