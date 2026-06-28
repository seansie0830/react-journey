import "@/index.css";
import { useEffect } from "react";
import { useState } from "react";
import { Button } from "@/component/ui/button"
import { toast } from "sonner";

function counter({ ifAlert }) { 
  const [cnt, setCnt] = useState(0);
  const addOne = () => { 
    setCnt(x=>x+1)
  }
  useEffect(() => {
    if (cnt > 0 && cnt % 13 == 0 && ifAlert) {
      toast(`Effect triggered when x = ${cnt}`);
    }
  }, [cnt]);
  return (<>
    <h4 className="text-2xl"> Counter = {cnt}</h4>
    <div className="flex justify-center">

      <Button onClick={addOne} > add 1</Button>
    </div>
  </>
  );
}
export default counter;