import CurdTable from "@/component/CurdTable";
import CurdCtrl from "@/component/CurdCtrl";
import { PaginationDemo } from "@/component/PaginationDemo";
function Curd() {
  return (<>
    <div className="mx-auto max-w-3xl mt-12">
      <CurdCtrl></CurdCtrl>
      <CurdTable></CurdTable>
      <PaginationDemo> </PaginationDemo>
    </div>
  </>)
}
export default Curd;