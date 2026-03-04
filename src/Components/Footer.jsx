import { Box, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        px: 2,
        textAlign: "center",
        bgcolor: "primary.main",
        color: "white",
        position: "relative",
        bottom: 0,
        width: "95%",
      }}
    >   
     <Typography variant="body2">
        © {new Date().getFullYear()} Authentication System | All Rights Reserved
      </Typography>
    </Box>
  );
}

export default Footer;
