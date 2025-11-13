import express from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../utils/upload.js';
import Video from '../models/Video.js';
import User from '../models/User.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// @route   POST /api/videos
// @desc    Upload a new video
// @access  Private
router.post('/', protect, upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'No video file uploaded' 
      });
    }

    const { title, description, privacy, duration } = req.body;

    const video = await Video.create({
      title: title || 'Untitled Video',
      description: description || '',
      url: `/uploads/videos/${req.file.filename}`,
      fileSize: req.file.size,
      duration: duration ? parseInt(duration) : 0,
      owner: req.user.id,
      privacy: privacy || 'private'
    });

    // Update user storage
    const user = await User.findById(req.user.id);
    user.storageUsed += req.file.size;
    await user.save();

    res.status(201).json({
      success: true,
      video
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error uploading video' 
    });
  }
});

// @route   GET /api/videos
// @desc    Get all videos for current user or public videos
// @access  Private/Public
router.get('/', async (req, res) => {
  try {
    let query = {};

    // If user is authenticated, show their videos and public videos
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      try {
        const jwt = await import('jsonwebtoken');
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.default.verify(token, process.env.JWT_SECRET);
        const User = (await import('../models/User.js')).default;
        const user = await User.findById(decoded.id);

        if (user) {
          query = {
            $or: [
              { owner: user._id },
              { privacy: 'public' },
              { privacy: 'unlisted' }
            ]
          };
        } else {
          query = { privacy: 'public' };
        }
      } catch (err) {
        query = { privacy: 'public' };
      }
    } else {
      query = { privacy: 'public' };
    }

    const videos = await Video.find(query)
      .populate('owner', 'name email avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: videos.length,
      videos
    });
  } catch (error) {
    console.error('Get videos error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching videos' 
    });
  }
});

// @route   GET /api/videos/my-videos
// @desc    Get current user's videos
// @access  Private
router.get('/my-videos', protect, async (req, res) => {
  try {
    const videos = await Video.find({ owner: req.user.id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: videos.length,
      videos
    });
  } catch (error) {
    console.error('Get my videos error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching videos' 
    });
  }
});

// @route   GET /api/videos/:id
// @desc    Get single video
// @access  Public/Private
router.get('/:id', async (req, res) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate('owner', 'name email avatar')
      .populate('comments.user', 'name email avatar');

    if (!video) {
      return res.status(404).json({ 
        success: false, 
        message: 'Video not found' 
      });
    }

    // Increment views
    video.views += 1;
    await video.save();

    res.json({
      success: true,
      video
    });
  } catch (error) {
    console.error('Get video error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching video' 
    });
  }
});

// @route   PUT /api/videos/:id
// @desc    Update video
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ 
        success: false, 
        message: 'Video not found' 
      });
    }

    // Check ownership
    if (video.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to update this video' 
      });
    }

    const { title, description, privacy } = req.body;

    if (title) video.title = title;
    if (description !== undefined) video.description = description;
    if (privacy) video.privacy = privacy;
    video.updatedAt = Date.now();

    await video.save();

    res.json({
      success: true,
      video
    });
  } catch (error) {
    console.error('Update video error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating video' 
    });
  }
});

// @route   DELETE /api/videos/:id
// @desc    Delete video
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ 
        success: false, 
        message: 'Video not found' 
      });
    }

    // Check ownership
    if (video.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Not authorized to delete this video' 
      });
    }

    // Delete file
    const filePath = path.join(__dirname, '..', video.url);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Update user storage
    const user = await User.findById(req.user.id);
    user.storageUsed -= video.fileSize;
    await user.save();

    await video.deleteOne();

    res.json({
      success: true,
      message: 'Video deleted successfully'
    });
  } catch (error) {
    console.error('Delete video error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error deleting video' 
    });
  }
});

// @route   POST /api/videos/:id/comments
// @desc    Add comment to video
// @access  Private
router.post('/:id/comments', protect, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ 
        success: false, 
        message: 'Video not found' 
      });
    }

    const { text } = req.body;

    video.comments.push({
      user: req.user.id,
      text
    });

    await video.save();

    const updatedVideo = await Video.findById(req.params.id)
      .populate('comments.user', 'name email avatar');

    res.json({
      success: true,
      video: updatedVideo
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error adding comment' 
    });
  }
});

export default router;
