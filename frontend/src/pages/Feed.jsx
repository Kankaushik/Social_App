import { useEffect, useState } from "react";
import { Container, Typography, Chip, Stack, Box } from "@mui/material";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import API from "../api";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("All Posts");

  useEffect(() => {
    API.get("/posts").then(({ data }) => setPosts(data));
  }, []); // ← empty array, runs ONCE only

  const handleNewPost = (post) => {
    setPosts((prev) => [post, ...prev]);
  };

  const handleUpdate = (updated) => {
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
  };

  const handleDelete = (deletedId) => {
    setPosts((prev) => prev.filter((p) => p._id !== deletedId));
  };

  const filteredPosts = [...posts].sort((a, b) => {
    if (filter === "Most Liked") return b.likes.length - a.likes.length;
    if (filter === "Most Commented")
      return b.comments.length - a.comments.length;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <Box sx={{ bgcolor: "#F5F0E8", minHeight: "100vh", pt: 3, pb: 6 }}>
      <Container maxWidth="sm">
        <Stack
          direction="row"
          spacing={1}
          sx={{
            mb: 2,
            overflowX: "auto",
            pb: 0.5,
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {["All Posts", "Most Liked", "Most Commented"].map((f) => (
            <Chip
              key={f}
              label={f}
              onClick={() => setFilter(f)}
              sx={{
                borderRadius: "20px",
                fontWeight: 600,
                fontSize: 13,
                border: "1.5px solid #5C7A5E",
                color: filter === f ? "#fff" : "#5C7A5E",
                bgcolor: filter === f ? "#5C7A5E" : "#fff",
                "&:hover": { bgcolor: filter === f ? "#4A6B4C" : "#EEF3EE" },
              }}
            />
          ))}
        </Stack>

        <CreatePost onPostCreated={handleNewPost} />

        {filteredPosts.length === 0 && (
          <Typography textAlign="center" color="#9A8C78" mt={6} fontSize={15}>
            No posts yet — be the first to share something!
          </Typography>
        )}

        {filteredPosts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        ))}
      </Container>
    </Box>
  );
}
