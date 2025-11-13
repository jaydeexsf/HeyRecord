import express from 'express';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/workspaces
// @desc    Get user workspaces
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // Dummy workspace data
    const workspaces = [
      {
        _id: 'workspace-1',
        name: 'My Workspace',
        members: [
          {
            _id: req.user.id,
            name: req.user.name,
            email: req.user.email,
            role: 'owner'
          },
          {
            _id: 'user-2',
            name: 'Jane Smith',
            email: 'jane@example.com',
            role: 'admin'
          },
          {
            _id: 'user-3',
            name: 'Bob Johnson',
            email: 'bob@example.com',
            role: 'member'
          }
        ],
        createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000)
      }
    ];
    
    res.json({
      success: true,
      workspaces
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching workspaces'
    });
  }
});

// @route   POST /api/workspaces
// @desc    Create workspace
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { name } = req.body;
    
    // Dummy workspace creation
    const workspace = {
      _id: `workspace-${Date.now()}`,
      name: name || 'New Workspace',
      members: [
        {
          _id: req.user.id,
          name: req.user.name,
          email: req.user.email,
          role: 'owner'
        }
      ],
      createdAt: new Date()
    };
    
    res.status(201).json({
      success: true,
      workspace
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating workspace'
    });
  }
});

// @route   POST /api/workspaces/:id/members
// @desc    Add member to workspace
// @access  Private
router.post('/:id/members', protect, async (req, res) => {
  try {
    const { email, role } = req.body;
    
    // Dummy member addition
    const member = {
      _id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: role || 'member'
    };
    
    res.json({
      success: true,
      member
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding member'
    });
  }
});

export default router;
