import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link } from "react-router-dom";

import {
  Card,
  CardHeader,
  CardContent,
  Avatar,
  Typography,
  Chip,
  Stack,
  Box,
  Button,
} from "@mui/material";
import { useSelector } from "react-redux";

function Home() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div>
      <Navbar />
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="78vh"
        bgcolor="#f5f5f5"
      >
        <Card sx={{ maxWidth: 345, m: 2, p: 2 }}>
          <CardHeader
            avatar={
              <Avatar
                src={user?.avatar?.url}
                sx={{ bgcolor: "red", width: 56, height: 56 }}
                aria-label="user-avatar"
              />
            }
            title={user.username}
            subheader={new Date(user.createdAt).toLocaleDateString()}
          />
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              <strong>Email:</strong> {user.email}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Role:</strong> {user.role}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Login Type:</strong> {user.loginType}
            </Typography>
            <Stack direction="row" spacing={1} mt={1}>
              <Chip
                label={
                  user.isEmailVerified ? "Email Verified" : "Email Not Verified"
                }
                color={user.isEmailVerified ? "success" : "error"}
                size="small"
              />
            </Stack>
          </CardContent>
          <Button component={Link} to="/changePassword" variant="outlined">
            ChangePassword
          </Button>
        </Card>
      </Box>
      <Footer />
    </div>
  );
}

export default Home;
