// components/Login.jsx
import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {Formik,Field,Form} from 'formik';
import * as Yup from 'yup';
import {
  Card,
  TextField,
  Button,
  Box,
  Typography,
  CardContent,
  CircularProgress,
} from "@mui/material";
import { loginUser, resatState } from "../Redux/authSlice";

function Login() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

   
 const {loading, message, success } = useSelector(
    (state) => state.auth
  );

    const validationSchema = Yup.object({
      username: Yup.string()
        .required("Username is required")
        .min(3, "Username must be 3 charecter"),
      password: Yup.string()
        .required("Password is required")
        .min(6, "Password must be at least 6 charecter"),
    });
  
  useEffect(() => {
    if (success) {
      navigate("/home");
      dispatch(resatState());
    }
  }, [success,message]);
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Card sx={{ width: 400, boxShadow: 1, padding: 4, borderRadius: 1 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom textAlign="center">
            Login
          </Typography>
          <Formik
            enableReinitialize
            initialValues={{ username: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              dispatch(loginUser(values));
            }}
          >
            {({errors,touched })=>(

            

            <Form>
              <Field
                as={TextField}
                fullWidth
                label="Username"
                name="username"
                margin="normal"
               error={touched.username && Boolean(errors.username)}
               helperText={touched.username && errors.username }
              />
              <Field
                as={TextField}
                fullWidth
                label="Password"
                name="password"
                margin="normal"
                required
                error={touched.password && Boolean(errors.password)}
                helperText={ touched.password && errors.password}
              />
              <Box
                mt={3}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  startIcon={loading && <CircularProgress size={20} />}
                >
                  Login
                </Button>

                <Button component={Link} to="/register" variant="outlined">
                  Don’t have an account?
                </Button>
              </Box>
            
            </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Login;
