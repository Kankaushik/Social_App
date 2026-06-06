import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Paper,
  Avatar,
  Divider,
  Typography,
} from "@mui/material";
import ImageIcon from "@mui/icons-material/Image";
import { useAuth } from "../context/AuthContext";
import API from "../api";

export default function CreatePost({ onPostCreated }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null); // base64 string
  const [imageName, setImageName] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Convert file to base64
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageName(file.name);

    // Compress image before converting to base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const img = new Image();
      img.src = reader.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");

        // Resize to max 800px width
        const maxWidth = 800;
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        // Compress to 0.7 quality JPEG
        const compressed = canvas.toDataURL("image/jpeg", 0.7);
        setImage(compressed);
      };
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async () => {
    if (!text && !image) return alert("Add text or image");
    if (loading) return;
    try {
      setLoading(true);
      const { data } = await API.post("/posts", { text, image }); // send as JSON
      setText("");
      setImage(null);
      setImageName("");
      onPostCreated(data);
    } catch (err) {
      alert(err.response?.data?.msg || "Failed to post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        p: 2,
        mb: 2,
        bgcolor: "#fff",
        border: "1px solid #E8E0D0",
      }}
    >
      <Box display="flex" gap={1.5} alignItems="flex-start">
        <Avatar
          sx={{
            bgcolor: "#5C7A5E",
            width: 40,
            height: 40,
            fontSize: 16,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          {user?.username?.[0]?.toUpperCase()}
        </Avatar>
        <TextField
          fullWidth
          multiline
          rows={2}
          size="small"
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              bgcolor: "#F7F1E8",
              "& fieldset": { borderColor: "#E8E0D0" },
            },
          }}
        />
      </Box>

      {/* Image preview */}
      {image && (
        <Box mt={1.5} position="relative">
          <Box
            component="img"
            src={image}
            alt="preview"
            sx={{
              width: "100%",
              maxHeight: 200,
              objectFit: "cover",
              borderRadius: 2,
              border: "1px solid #E8E0D0",
            }}
          />
          <Button
            size="small"
            onClick={() => {
              setImage(null);
              setImageName("");
            }}
            sx={{
              position: "absolute",
              top: 6,
              right: 6,
              minWidth: "auto",
              px: 1,
              py: 0.3,
              bgcolor: "rgba(0,0,0,0.5)",
              color: "#fff",
              borderRadius: 2,
              fontSize: 11,
              "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
            }}
          >
            ✕ Remove
          </Button>
        </Box>
      )}

      <Divider sx={{ my: 1.5, borderColor: "#F0E8DC" }} />

      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Button
          component="label"
          startIcon={<ImageIcon sx={{ color: "#5C7A5E" }} />}
          size="small"
          sx={{
            color: "#5C7A5E",
            fontWeight: 600,
            textTransform: "none",
            fontSize: 13,
          }}
        >
          {imageName ? (
            <Typography
              fontSize={12}
              color="#5C7A5E"
              noWrap
              sx={{ maxWidth: 150 }}
            >
              {imageName}
            </Typography>
          ) : (
            "Photo"
          )}
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImageChange}
          />
        </Button>

        <Button
          variant="contained"
          size="small"
          disabled={loading}
          sx={{
            borderRadius: 3,
            px: 3,
            fontWeight: 700,
            textTransform: "none",
            fontSize: 13,
            bgcolor: "#5C7A5E",
            "&:hover": { bgcolor: "#4A6B4C" },
          }}
          onClick={handleSubmit}
        >
          {loading ? "Posting..." : "Post ➤"}
        </Button>
      </Box>
    </Paper>
  );
}
