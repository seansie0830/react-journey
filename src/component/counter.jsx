import "@/index.css";
import { useEffect } from "react";
import { useState } from "react";
import { Button } from "@/component/ui/button"
import { toast } from "sonner";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/component/ui/card"


function counter({ ifAlert }) { 
  const [cnt, setCnt] = useState(0);
  const [inputVal, setInputVal] = useState("");
  const addOne = () => { 
    setCnt(x=>x+1)
  }
  const resetX = () => {
    setCnt(0);
  }
  useEffect(() => {
    if (cnt > 0 && cnt % 13 == 0 && ifAlert) {
      toast(`Effect triggered when x = ${cnt}`);
    }
  }, [cnt]);
  return (<>
    <Card>
      <CardHeader>
        <CardTitle>Counter component</CardTitle>
        <CardDescription>
           <p > the following is the ultility component , add the useEffect if x mod 13 == 0 , an alert occurs.</p>
        </CardDescription>
        <CardAction>
          <Button size='xs' onClick={resetX}> Reset</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="flex justify-center">
          <h4 className="text-xl"> Counter = {cnt}</h4>
        </div>
          <div className="flex justify-end">
            <Button onClick={addOne} > add 1</Button>

          </div>
      </CardContent>
      <CardFooter>
        <div className="flex justify-end">
          <p>Card Footer</p>
        </div>
      </CardFooter>
    </Card>

  </>
  );
}
export default counter;