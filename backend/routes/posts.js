const router = require("express").Router();
const Post = require("../models/Post");
const auth = require("../middleware/auth");

// Get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Create post
router.post("/", auth, async (req, res) => {
  try {
    const { text, image } = req.body; // image is base64 string
    if (!text && !image)
      return res.status(400).json({ msg: "Post needs text or image" });
    const post = await Post.create({
      author: req.user.id,
      username: req.user.username,
      text,
      image, // base64 string saved directly
    });
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Like / Unlike
router.put("/:id/like", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const alreadyLiked = post.likes.find((l) => l.userId === req.user.id);
    if (alreadyLiked) {
      post.likes = post.likes.filter((l) => l.userId !== req.user.id);
    } else {
      post.likes.push({ userId: req.user.id, username: req.user.username });
    }
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Comment
router.post("/:id/comment", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    post.comments.push({
      userId: req.user.id,
      username: req.user.username,
      text: req.body.text,
    });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Delete post
router.delete("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });
    if (post.author.toString() !== req.user.id)
      return res.status(401).json({ msg: "Not authorized" });
    await Post.findByIdAndDelete(req.params.id);
    res.json({ msg: "Post deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
