import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./Pages/Landing";
import SignUp from "./Pages/SignUp";
import SignIn from "./Pages/SignIn";
import Home from "./Pages/Home";
import ForgotPassword from "./Pages/ForgotPassword";
import useCurrentUser from "./hooks/useCurrentUser";
import { useSelector } from "react-redux";
import Profile from "./Pages/Profile";
import EditProfile from "./Pages/EditProfile";
import './index.css';
function App() {
  useCurrentUser(); 
  const {userData} = useSelector((state) => state.user);

  return (
    <>
      <Routes>
        <Route path="/" element={userData ? <Home/> : <Landing/>} />
        <Route path="/signup" element={userData ? <Home/> : <SignUp/>} />
        <Route path="/signin" element={userData ? <Home/> : <SignIn/>} />
        <Route path="/home" element={<><Home/></>} />
        <Route path="/forgot-password" element={<><ForgotPassword/></>} />
        <Route path="/profile/:userName" element={<Profile/>} />
        <Route path="/editProfile" element={<EditProfile/>} />
      </Routes>
    </>
  );
}

export default App;
