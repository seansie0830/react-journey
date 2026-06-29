import CurdTable from "@/component/CurdTable";
import CurdCtrl from "@/component/CurdCtrl";
import { PaginationDemo } from "@/component/PaginationDemo";
import { useEffect } from "react";
import { toast } from "sonner";
import  tableFile from '@/service/CurdTableFile.json'
function Curd() {
  const [table, setTable] = useState([])
  useEffect(() => {
    setTable(tableFile)
    // replacable for the dynamic generating.
  }, [])
  const onOperate = (inst) => {
    if (inst.cmd == undefined) {
      toast("Command Error .")
    }
    else if (inst.cmd == 'edit') {
      
    }
    else if (inst.cmd == 'delete') {
      
    }
  }
  return (<>
    <div className="mx-auto max-w-3xl mt-12">
      <CurdCtrl></CurdCtrl>
      <CurdTable onOperate={onOperate}></CurdTable>
      <PaginationDemo> </PaginationDemo>
    </div>
  </>)
}
export default Curd;