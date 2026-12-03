const express = require("express");
const Post = require("../models/Post");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get all posts - Public
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch posts."
    });
  }
});

// Create post - Login required
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required."
      });
    }

    const newPost = new Post({
      title,
      content,
      author: req.user.username,
      userId: req.user.id
    });

    await newPost.save();

    res.status(201).json(newPost);

  } catch (error) {
    res.status(500).json({
      message: "Failed to create post."
    });
  }
});

// Update post - Owner only
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required."
      });
    }

    const updated = await Post.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      {
        title,
        content
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Post not found or you are not authorized to edit it."
      });
    }

    res.json(updated);

  } catch (error) {
    res.status(500).json({
      message: "Failed to update post."
    });
  }
});

// Delete post - Owner only
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deleted = await Post.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Post not found or you are not authorized to delete it."
      });
    }

    res.json({
      message: "Post deleted successfully."
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete post."
    });
  }
});

module.exports = router;