const mongoose = require("mongoose");
const PostSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    username: String,
    text: String,
    image: String, // URL or base64
    likes: [{ userId: String, username: String }],
    comments: [
      {
        userId: String,
        username: String,
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);
module.exports = mongoose.model("Post", PostSchema);
