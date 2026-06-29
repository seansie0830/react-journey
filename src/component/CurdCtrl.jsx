import { Input } from "@/component/ui/input";
import { Button } from "@/component/ui/button";

function CurdCtrl({ onChange}) {
  return (
    <>
      <div className="flex gap-2.5 my-12">
        <Input className="w-full " placeholder="Enter text" onChange={onChange}></Input>
        <Button>
            Search
        </Button>
      </div>
    </>
  )
}
export default CurdCtrl;