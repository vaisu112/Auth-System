import React, {useEffect} from "react";

import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {  logoutUser, resatState } from "../Redux/authSlice";

function Navbar() {
const { loading, error, message, success } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const logoutHandler = () => {
      dispatch(logoutUser());
  };
  
    useEffect(() => {
      if (success) {
        dispatch(resatState())
        navigate('/')
      }
      
    }, [success, message,error])
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {" "}
          Authentication System
        </Typography>
          <Button loading={loading} onClick={logoutHandler} color="white" variant="outlined">
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
