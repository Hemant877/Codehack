import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";
import { useDispatch,useSelector } from "react-redux";
import Singup from './pages/Singup'
import Login from './pages/Login'
import Home from './pages/Home'
import Problems from './pages/problem'
import Editorpage from "./pages/Editorpage";
import Profile from "./pages/Profile";
import Roadmap from "./pages/Roadmap";
import { useEffect } from "react";
import { checkAuth } from "./authSlice";

function Routing(){
  const dispatch=useDispatch();
  const { isAuthenticated, loading,user}=useSelector((state)=>state.auth);

  useEffect(()=>{
    dispatch(checkAuth());
  },[dispatch])

 if (loading) {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <span className="loading loading-spinner loading-lg"></span>
    </div>
  );
}

  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/"/>:<Singup/>} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/"/>:<Login/>} />
      <Route path="/problems" element={<Problems></Problems>}/>
      <Route path="/problems/:id" element={<Editorpage></Editorpage>}/>
      <Route path="/profile" element={<Profile></Profile>}/>
      <Route path="/roadmap" element={<Roadmap/>}/>
      <Route path="*" element={<h1>404</h1>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default Routing
