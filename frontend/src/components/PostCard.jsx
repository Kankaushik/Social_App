import { useState } from "react";
import {
  Card,
  CardContent,
  Box,
  Avatar,
  Typography,
  IconButton,
  TextField,
  Button,
  Divider,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ModeCommentOutlinedIcon from "@mui/icons-material/ModeCommentOutlined";
import ShareIcon from "@mui/icons-material/Share";
import DeleteIcon from "@mui/icons-material/Delete";
import API from "../api";
import { useAuth } from "../context/AuthContext";

export default function PostCard({ post, onUpdate, onDelete }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const isLiked = post.likes.some((l) => l.username === user?.username);
  const isOwner = post.username === user?.username;

  const handleLike = async () => {
    const { data } = await API.put(`/posts/${post._id}/like`);
    onUpdate(data);
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    const { data } = await API.post(`/posts/${post._id}/comment`, {
      text: commentText,
    });
    setCommentText("");
    onUpdate(data);
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;
    await API.delete(`/posts/${post._id}`);
    onDelete(post._id);
  };

  const avatarColors = ["#5C7A5E", "#C4A882", "#8FAF91", "#9A8C78", "#7A9C7E"];
  const colorIndex = post.username?.charCodeAt(0) % avatarColors.length;

  return (
    <Card
      elevation={0}
      sx={{
        mb: 2,
        borderRadius: 3,
        bgcolor: "#fff",
        border: "1px solid #E8E0D0",
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        {/* Post header */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Avatar
              sx={{
                width: 42,
                height: 42,
                fontSize: 16,
                fontWeight: 700,
                bgcolor: avatarColors[colorIndex],
                color: "#fff",
                flexShrink: 0,
              }}
            >
              {post.username?.[0]?.toUpperCase()}
            </Avatar>
            <div>
              <Typography fontWeight={700} fontSize={14} color="#2D2D2D">
                {post.username}
              </Typography>
              <Typography variant="caption" color="#9A8C78">
                {new Date(post.createdAt).toLocaleString()}
              </Typography>
            </div>
          </div>

          {/* Delete — only visible to post owner */}
          {isOwner && (
            <IconButton
              size="small"
              onClick={handleDelete}
              sx={{
                color: "#C0614A",
                bgcolor: "#FFF0ED",
                border: "1px solid #F5C4B3",
                borderRadius: 2,
                p: 0.7,
                "&:hover": { bgcolor: "#FFE0D9" },
              }}
            >
              <DeleteIcon sx={{ fontSize: 18 }} />
            </IconButton>
          )}
        </div>

        {/* Post text */}
        {post.text && (
          <Typography fontSize={14} color="#3D3D3D" mb={1.5} lineHeight={1.6}>
            {post.text}
          </Typography>
        )}

        {/* Post image */}
        {post.image && (
          <Box
            component="img"
            src={post.image}
            alt="post"
            sx={{
              width: "100%",
              borderRadius: 2,
              maxHeight: 420,
              objectFit: "cover",
              border: "1px solid #E8E0D0",
              display: "block",
            }}
          />
        )}
      </CardContent>

      <Divider sx={{ borderColor: "#F0E8DC" }} />

      {/* Action row */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          padding: "6px 12px",
          gap: "4px",
        }}
      >
        {/* Like */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: "2px",
          }}
        >
          <IconButton
            onClick={handleLike}
            size="small"
            style={{ color: isLiked ? "#C0614A" : "#9A8C78", padding: "4px" }}
          >
            {isLiked ? (
              <FavoriteIcon style={{ fontSize: 20 }} />
            ) : (
              <FavoriteBorderIcon style={{ fontSize: 20 }} />
            )}
          </IconButton>
          <span style={{ fontSize: 13, color: "#666" }}>
            {post.likes.length}
          </span>
        </div>

        {/* Comment */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: "2px",
            marginLeft: "8px",
          }}
        >
          <IconButton
            size="small"
            style={{ color: "#9A8C78", padding: "4px" }}
            onClick={() => setShowComments(!showComments)}
          >
            <ModeCommentOutlinedIcon style={{ fontSize: 20 }} />
          </IconButton>
          <span style={{ fontSize: 13, color: "#666" }}>
            {post.comments.length}
          </span>
        </div>

        {/* Share */}
        <div style={{ marginLeft: "auto" }}>
          <IconButton size="small" style={{ color: "#9A8C78", padding: "4px" }}>
            <ShareIcon style={{ fontSize: 20 }} />
          </IconButton>
        </div>
      </div>

      {/* Comments section */}
      {showComments && (
        <Box px={2} pb={2}>
          <Divider sx={{ mb: 1.5, borderColor: "#F0E8DC" }} />
          {post.comments.length === 0 && (
            <Typography fontSize={12} color="#9A8C78" mb={1}>
              No comments yet. Be the first!
            </Typography>
          )}
          {post.comments.map((c, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "8px",
                alignItems: "flex-start",
                marginBottom: "8px",
              }}
            >
              <Avatar
                sx={{
                  width: 28,
                  height: 28,
                  fontSize: 11,
                  bgcolor: "#8FAF91",
                  color: "#fff",
                  flexShrink: 0,
                }}
              >
                {c.username?.[0]?.toUpperCase()}
              </Avatar>
              <Box
                sx={{
                  bgcolor: "#F7F1E8",
                  borderRadius: 2,
                  px: 1.5,
                  py: 0.75,
                  flex: 1,
                }}
              >
                <Typography fontSize={12} fontWeight={700} color="#5C7A5E">
                  {c.username}
                </Typography>
                <Typography fontSize={13} color="#3D3D3D">
                  {c.text}
                </Typography>
              </Box>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "8px",
              marginTop: "12px",
            }}
          >
            <TextField
              size="small"
              fullWidth
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleComment()}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  bgcolor: "#F7F1E8",
                  "& fieldset": { borderColor: "#E8E0D0" },
                },
              }}
            />
            <Button
              variant="contained"
              size="small"
              sx={{
                borderRadius: 3,
                px: 2,
                fontWeight: 700,
                textTransform: "none",
                whiteSpace: "nowrap",
                bgcolor: "#5C7A5E",
                "&:hover": { bgcolor: "#4A6B4C" },
              }}
              onClick={handleComment}
            >
              Send
            </Button>
          </div>
        </Box>
      )}
    </Card>
  );
}
