import { useState } from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import API from "../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const { data } = await API.post("/auth/signup", form);
      login(data.token, data.username);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F5F0E8",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Typography variant="h4" fontWeight={800} color="#5C7A5E" mb={0.5}>
        SocialApp
      </Typography>
      <Typography color="#9A8C78" fontSize={13} mb={3} letterSpacing={1}>
        Connect · Share · Explore
      </Typography>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          p: 4,
          width: "100%",
          maxWidth: 400,
          bgcolor: "#FFFFFF",
          border: "1px solid #E8E0D0",
        }}
      >
        <Typography
          variant="h6"
          fontWeight={700}
          textAlign="center"
          mb={3}
          color="#2D2D2D"
        >
          Create account
        </Typography>
        <TextField
          fullWidth
          label="Username"
          margin="normal"
          size="small"
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <TextField
          fullWidth
          label="Email"
          margin="normal"
          size="small"
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          size="small"
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{
            mt: 2,
            borderRadius: 2,
            fontWeight: 700,
            py: 1.3,
            bgcolor: "#5C7A5E",
            "&:hover": { bgcolor: "#4A6B4C" },
            textTransform: "none",
            fontSize: 15,
          }}
          onClick={handleSubmit}
        >
          Sign Up
        </Button>
        <Typography textAlign="center" mt={2} fontSize={13} color="#888">
          Already have an account?{" "}
          <Link
            to="/login"
            style={{
              color: "#5C7A5E",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Login
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
