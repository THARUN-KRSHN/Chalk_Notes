import { Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    navigate("/");
  };

  const isLoggedIn = localStorage.getItem("access");
  const userInfo = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;

  return (
    <AppBar position="static" style={{ background: "#2c2c2c" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, color: "white" }}>
          Notes App
        </Typography>
        <Button color="inherit" component={Link} to="/">Home</Button>
        {!isLoggedIn ? (
          <Button color="inherit" component={Link} to="/login">Login</Button>
        ) : (
          <>
            {userInfo && (
              <Typography variant="body2" sx={{ mr: 2, color: "lightgrey" }}>
                {userInfo.email}
              </Typography>
            )}
            <Button color="inherit" onClick={handleLogout}>Logout</Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
