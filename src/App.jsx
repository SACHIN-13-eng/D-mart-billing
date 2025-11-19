import Home from "./pages/Home";
import Bill from "./component/Biil";

import { Route, Routes} from "react-router-dom";

  


import Login from "./pages/Login";
function App() {
  

  return (
    <>
    <div  className="text-center max-w-screen bg-gray-200 p-10  min-h-screen" >
         
        
        <Routes>
      
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/Bill" element={<Bill/>} />
      </Routes>
      
      
    </div>
    </>
  );
} 

export default App;
