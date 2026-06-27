import "@/index.css";
import { useEffect } from "react";
import { useState } from "react";
function counter({ ifAlert }) { 
  const [cnt, setCnt] = useState(0);
  const addOne = () => { 
    setCnt(x=>x+1)
  }
  useEffect(() => {
    if (cnt > 0 && cnt % 13 == 0 && ifAlert) {
      alert("Effect triggered");
    }
  }, [cnt]);
  return (<>
    <h4 className="text-2xl"> Counter = {cnt}</h4>
    <div className="flex justify-center">

      <button onClick={addOne} > add 1</button>
    </div>
  </>
  );
}
export default counter;