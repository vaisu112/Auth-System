// components/AddStudent.jsx
import React, {useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Box,
  Typography,
  CardContent,
  Card,
  CircularProgress,
  TextField
} from "@mui/material";
import { Link } from "react-router-dom";
import { registerUser, resatState } from "../Redux/authSlice";
import {Formik,Form,Field} from"formik"
import *as Yup from 'yup'

const Register = () => {
 

  const {success,loading } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

 
  
  const validationSchema =Yup.object({
    email:Yup.string()
    .required( "Email is required"),
    
    username:Yup.string()
    .required("Username is required")
    .min(3,"Username must be at least 3 characters"),
    
      password:Yup.string()
       .required("Password is required")
      .min(6,"Password must be at least 6 characters")
    
  });

  useEffect(() => {
    if (success) {
      navigate("/");
      dispatch(resatState());
    }
  }, [success]);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f5f5f5"
    >
      <Card sx={{ width: 400, boxShadow: 3, padding: 4, borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom textAlign="center">
            Register
          </Typography>
          <Formik
            enableReinitialize
            initialValues={{
              email: "",
              username: "",
              password: "",
            }}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              dispatch(registerUser(values));
            }}
          >
            {({errors, touched })=>(
            <Form>
              <Field
                as={TextField}
                label="Email"
                name="email"
                fullWidth
                sx={{ mb: 2 }}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />
              <Field
                as={TextField}
                label="Username"
                name="username"
                fullWidth
                sx={{ mb: 2 }}
                error={touched.username && Boolean(errors.username)}
                helperText={touched.username && errors.username}
              />
              <Field
                as={TextField}
                label="Password"
                name="password"
                fullWidth
                sx={{ mb: 2 }}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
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
                  Register
                </Button>

                <Button component={Link} to="/" variant="outlined">
                  Already have an account?
                </Button>
              </Box>
            </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Register;
