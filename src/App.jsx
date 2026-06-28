
import { BrowserRouter , Route ,Routes } from "react-router";
import "@/App.css";
import First from "@/views/First";
import Navbar from "@/component/navbar";


function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path ='/first' element= {<First/>}>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
