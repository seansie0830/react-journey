import { useState } from "react";
import { Button } from "@/component/ui/button";
import Counter from '@/component/Counter.jsx' 
import "@/App.css";

function First() {
  const [isAlert, setIsAlert] = useState(true);
  
  const flipState =() => { 
    setIsAlert(x => !x)
  }
  return (
    <>
      <div className="mx-auto max-w-xl">
        <h2 className="text-2xl text-center my-4">
          this is the second header
        </h2>
        <p className="mb-6">
          and this is sandwitched between mx-auto , and appropriately centered in the location of main page

        </p>
       
        <Counter ifAlert= {isAlert}></Counter>
        <p className="my-8 text-3xl"> control area , current state {(isAlert ? "Enable" : "Disable")}</p>
        <div className="flex justify-center">
          <Button onClick={flipState} size="lg" variant="ghost">flip the State </Button>
          
        </div>
        
      </div>
    </>
  )
}
export default First