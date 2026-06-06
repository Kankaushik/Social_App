import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: "#5C7A5E", borderBottom: "1px solid #4A6B4C" }}
    >
      <Toolbar
        disableGutters
        sx={{
          px: 2,
          minHeight: "56px !important",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "nowrap",
        }}
      >
        {/* Logo */}
        <Typography
          fontWeight={800}
          fontSize={18}
          color="#fff"
          sx={{ cursor: "pointer", letterSpacing: 0.5, flexShrink: 0 }}
          onClick={() => navigate("/")}
        >
          Social
        </Typography>

        {/* Right side */}
        {user ? (
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "8px",
              flexShrink: 0,
            }}
          >
            <Avatar
              sx={{
                width: 30,
                height: 30,
                fontSize: 13,
                fontWeight: 700,
                bgcolor: "#C4A882",
                color: "#5C3D11",
              }}
            >
              {user.username?.[0]?.toUpperCase()}
            </Avatar>
            <span
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: 13,
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}
            >
              @{user.username}
            </span>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "1px solid rgba(255,255,255,0.4)",
                borderRadius: "8px",
                color: "#fff",
                fontSize: 12,
                fontWeight: 600,
                padding: "4px 12px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Login
          </button>
        )}
      </Toolbar>
    </AppBar>
  );
}
