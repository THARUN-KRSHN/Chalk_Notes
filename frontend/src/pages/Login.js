import { useState } from "react";
import { TextField, Button, Container, Typography, Box, Alert } from "@mui/material";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      const res = await api.post("/users/login/", { email, password });
      
      // Store tokens and user info
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      
      // Navigate to dashboard
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Notes App
        </Typography>
        <Typography variant="subtitle1" align="center" gutterBottom>
          Enter your email and password to access your notes
        </Typography>
        <Typography variant="body2" align="center" color="textSecondary" sx={{ mb: 3 }}>
          Each email + password combination creates a unique notes collection
        </Typography>
        
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        <form onSubmit={handleSubmit}>
          <TextField 
            fullWidth 
            label="Email" 
            type="email"
            margin="normal" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required
          />
          <TextField 
            fullWidth 
            type="password" 
            label="Password" 
            margin="normal" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
          />
          <Button 
            type="submit" 
            variant="contained" 
            color="primary" 
            fullWidth 
            sx={{ mt: 2 }}
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : "Access Notes"}
          </Button>
        </form>
      </Box>
    </Container>
  );
}

export default Login;
