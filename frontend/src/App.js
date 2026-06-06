import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Box } from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Feed from "./pages/Feed";
import Navbar from "./components/Navbar";

const theme = createTheme({
  palette: {
    primary: { main: "#5C7A5E" },
    background: { default: "#F5F0E8" },
  },
});

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider theme={theme}>
        <Box sx={{ bgcolor: "#F5F0E8", minHeight: "100vh" }}>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route
                path="/"
                element={
                  <PrivateRoute>
                    <Feed />
                  </PrivateRoute>
                }
              />
            </Routes>
          </BrowserRouter>
        </Box>
      </ThemeProvider>
    </AuthProvider>
  );
}
