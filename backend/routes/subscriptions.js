import express from 'express';
import { protect } from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

// Dummy subscription data
const dummySubscriptions = {
  free: {
    name: 'Free',
    price: 0,
    interval: 'month',
    features: ['5 videos/month', '5 minutes per video', 'Basic sharing', 'HD quality'],
    limits: {
      videosPerMonth: 5,
      videoLength: 300, // 5 minutes in seconds
      storage: 1024 * 1024 * 1024 // 1 GB
    }
  },
  pro: {
    name: 'Pro',
    price: 8,
    interval: 'month',
    features: ['Unlimited videos', '45 minutes per video', 'Advanced sharing', 'HD quality', 'Priority support'],
    limits: {
      videosPerMonth: -1, // Unlimited
      videoLength: 2700, // 45 minutes
      storage: 10 * 1024 * 1024 * 1024 // 10 GB
    }
  },
  business: {
    name: 'Business',
    price: 20,
    interval: 'month',
    features: ['Everything in Pro', 'Unlimited length', 'Team collaboration', 'Advanced analytics', 'Custom branding', '24/7 support'],
    limits: {
      videosPerMonth: -1,
      videoLength: -1, // Unlimited
      storage: 100 * 1024 * 1024 * 1024 // 100 GB
    }
  }
};

// @route   GET /api/subscriptions/plans
// @desc    Get all subscription plans
// @access  Public
router.get('/plans', (req, res) => {
  try {
    res.json({
      success: true,
      plans: Object.values(dummySubscriptions)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching plans'
    });
  }
});

// @route   GET /api/subscriptions/current
// @desc    Get current user subscription
// @access  Private
router.get('/current', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    // Dummy subscription data
    const subscription = {
      plan: user.subscriptionPlan || 'free',
      status: user.subscriptionStatus || 'active',
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      cancelAtPeriodEnd: false
    };
    
    res.json({
      success: true,
      subscription: {
        ...subscription,
        ...dummySubscriptions[subscription.plan]
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching subscription'
    });
  }
});

// @route   POST /api/subscriptions/create-checkout
// @desc    Create checkout session (Stripe dummy)
// @access  Private
router.post('/create-checkout', protect, async (req, res) => {
  try {
    const { planId } = req.body;
    
    // Dummy Stripe checkout session
    const session = {
      id: `cs_test_${Date.now()}`,
      url: `${req.protocol}://${req.get('host')}/subscription/success?session_id=cs_test_${Date.now()}`,
      planId
    };
    
    res.json({
      success: true,
      session
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating checkout session'
    });
  }
});

// @route   POST /api/subscriptions/webhook
// @desc    Handle Stripe webhook (dummy)
// @access  Public
router.post('/webhook', (req, res) => {
  try {
    // Dummy webhook handler
    const event = req.body;
    
    // In production, verify Stripe signature here
    
    res.json({
      success: true,
      received: true
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Webhook error'
    });
  }
});

// @route   POST /api/subscriptions/cancel
// @desc    Cancel subscription
// @access  Private
router.post('/cancel', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    // Dummy cancellation
    user.subscriptionStatus = 'canceled';
    user.cancelAtPeriodEnd = true;
    await user.save();
    
    res.json({
      success: true,
      message: 'Subscription will be canceled at the end of the billing period'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error canceling subscription'
    });
  }
});

// @route   GET /api/subscriptions/billing-history
// @desc    Get billing history
// @access  Private
router.get('/billing-history', protect, async (req, res) => {
  try {
    // Dummy billing history
    const history = [
      {
        id: `inv_${Date.now() - 1}`,
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        amount: 8,
        status: 'paid',
        plan: 'Pro',
        invoiceUrl: '#'
      },
      {
        id: `inv_${Date.now() - 2}`,
        date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
        amount: 8,
        status: 'paid',
        plan: 'Pro',
        invoiceUrl: '#'
      }
    ];
    
    res.json({
      success: true,
      history
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching billing history'
    });
  }
});

export default router;
