
import { BrowserRouter , Route ,Routes } from "react-router";
import "@/App.css";
import First from "@/views/First";
import Navbar from "@/component/navbar";
import Curd from "@/views/Curd";
import { Toaster } from "./component/ui/sonner";

function App() {

  return (
    <>
      <Toaster/>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path='/first' element={<First />}></Route>
          <Route path='/curd' element = {<Curd />} ></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
