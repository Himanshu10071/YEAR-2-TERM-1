
import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import "./App.css";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<h1><Login/></h1>} />
          <Route path="/signup" element={<h1><Signup/></h1>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
