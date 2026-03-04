import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import LoginFrom from "./Pages/LoginFrom";
import Home from "./Pages/Home";
import RegisterFrom from "./Pages/RegisterFrom";
import ProtectedRoute from "./utils/ProtectedRoute";
import PublicRoute from './utils/PublicRoute'
import { ToastContainer } from 'react-toastify';
import  ChangePassword  from'./Pages/ChangePassword'
import { useDispatch, useSelector } from "react-redux";
import {jwtDecode} from "jwt-decode";
import axios from 'axios'
import {setAccessToken} from './Redux/authSlice'

function App() {
const [loading,setLoading]=useState(false)
  const dispatch = useDispatch()

  const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const { exp } = jwtDecode(token);
    return Date.now() >= exp * 1000;
  } catch (err) {
    return true; // agar decode fail hua toh expired treat karo
  }
};

const {accessToken, refreshToken}= useSelector((state)=>state.auth)

  console.log('first', !accessToken || isTokenExpired(accessToken))
 useEffect(() => {
  const checkRefreshToken = async () => {
    try {
      if (true) {
        setLoading(true)
        const res =await axios.post('https://api.freeapi.app/api/v1/users/refresh-token',
         accessToken
        )
        console.log('res', res)
         dispatch(setAccessToken(res.data.accessToken))
         setLoading(false)
      } else {}
    } catch (error) {
    //  dispatch(logoutUser()) 
     setLoading(false)
    }
  }
 checkRefreshToken(accessToken)
 }, [accessToken, refreshToken, dispatch])

//  if(loading){
//   return(
//     <div>
//       Loading...
//     </div>
//   )
//  }
 
  return (
   <>
   <ToastContainer
   position="top-right"
   autoClose={1000}
   />
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <LoginFrom />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterFrom />
            </PublicRoute>
            
          }
        />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
       
         <Route
          path="/changePassword"
          element={
          <ProtectedRoute>
              <ChangePassword/>
             </ProtectedRoute>
          }
        />

        
      </Routes>
    </Router>
   </>
  );
}

export default App;