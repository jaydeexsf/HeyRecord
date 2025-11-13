// Dummy data generators for when APIs fail

export const generateDummyVideos = (count = 10) => {
  const titles = [
    'Product Demo Video',
    'Team Meeting Recording',
    'Tutorial: Getting Started',
    'Customer Onboarding',
    'Weekly Update',
    'Feature Walkthrough',
    'Bug Fix Explanation',
    'Client Presentation',
    'Training Session',
    'Product Launch'
  ];
  
  return Array.from({ length: count }, (_, i) => ({
    _id: `dummy-video-${i + 1}`,
    title: titles[i % titles.length] + ` ${Math.floor(i / titles.length) + 1}`,
    description: 'This is a dummy video description for testing purposes.',
    url: '/dummy-video.mp4',
    thumbnail: '',
    duration: Math.floor(Math.random() * 300) + 60, // 1-6 minutes
    fileSize: Math.floor(Math.random() * 100000000) + 10000000, // 10-110 MB
    owner: {
      _id: 'dummy-user-1',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: ''
    },
    privacy: ['public', 'private', 'unlisted'][Math.floor(Math.random() * 3)],
    views: Math.floor(Math.random() * 1000),
    comments: [],
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  }));
};

export const generateDummyAnalytics = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return {
    totalViews: Math.floor(Math.random() * 10000) + 1000,
    totalVideos: Math.floor(Math.random() * 100) + 10,
    averageWatchTime: Math.floor(Math.random() * 300) + 120,
    engagementRate: (Math.random() * 50 + 30).toFixed(2),
    topVideos: generateDummyVideos(5),
    viewsOverTime: months.map(month => ({
      month,
      views: Math.floor(Math.random() * 500) + 100
    })),
    devices: [
      { device: 'Desktop', percentage: 45 },
      { device: 'Mobile', percentage: 35 },
      { device: 'Tablet', percentage: 20 }
    ],
    locations: [
      { country: 'United States', views: 1200 },
      { country: 'United Kingdom', views: 800 },
      { country: 'Canada', views: 600 },
      { country: 'Australia', views: 400 },
      { country: 'Germany', views: 300 }
    ]
  };
};

export const generateDummySubscriptions = () => {
  return {
    currentPlan: {
      name: 'Pro',
      price: 8,
      interval: 'month',
      features: [
        'Unlimited videos',
        '45 minutes per video',
        'Advanced sharing',
        'HD quality',
        'Priority support'
      ],
      status: 'active',
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    },
    billingHistory: [
      {
        id: 'invoice-1',
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        amount: 8,
        status: 'paid',
        plan: 'Pro'
      },
      {
        id: 'invoice-2',
        date: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
        amount: 8,
        status: 'paid',
        plan: 'Pro'
      }
    ],
    paymentMethod: {
      type: 'card',
      last4: '4242',
      brand: 'visa',
      expiryMonth: 12,
      expiryYear: 2025
    }
  };
};

export const generateDummyWorkspaces = () => {
  return [
    {
      _id: 'workspace-1',
      name: 'My Workspace',
      members: [
        { _id: 'user-1', name: 'John Doe', email: 'john@example.com', role: 'owner' },
        { _id: 'user-2', name: 'Jane Smith', email: 'jane@example.com', role: 'admin' },
        { _id: 'user-3', name: 'Bob Johnson', email: 'bob@example.com', role: 'member' }
      ],
      createdAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
    }
  ];
};

export const generateDummyIntegrations = () => {
  return [
    {
      id: 'slack',
      name: 'Slack',
      description: 'Share videos directly in Slack channels',
      icon: '💬',
      connected: true,
      connectedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'gmail',
      name: 'Gmail',
      description: 'Embed videos in your emails',
      icon: '📧',
      connected: false
    },
    {
      id: 'notion',
      name: 'Notion',
      description: 'Add videos to your Notion pages',
      icon: '📝',
      connected: false
    },
    {
      id: 'github',
      name: 'GitHub',
      description: 'Share code review videos',
      icon: '💻',
      connected: false
    },
    {
      id: 'teams',
      name: 'Microsoft Teams',
      description: 'Share videos in Teams',
      icon: '👥',
      connected: false
    },
    {
      id: 'zoom',
      name: 'Zoom',
      description: 'Record and share Zoom meetings',
      icon: '🎥',
      connected: false
    }
  ];
};

export const generateDummyTestimonials = () => {
  return [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'Tech Corp',
      image: '',
      quote: 'Loom Clone has transformed how our team communicates. The video recording feature is seamless and the sharing options are perfect for our workflow.',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Engineering Lead',
      company: 'StartupXYZ',
      image: '',
      quote: 'As an engineering lead, I use Loom Clone daily for code reviews and team updates. It saves hours of back-and-forth communication.',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Customer Success',
      company: 'SaaS Co',
      image: '',
      quote: 'Our customer onboarding process is so much smoother with video explanations. Clients love the personalized touch.',
      rating: 5
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Design Director',
      company: 'Creative Agency',
      image: '',
      quote: 'The screen recording quality is excellent. Perfect for design reviews and client presentations.',
      rating: 5
    }
  ];
};

export const generateDummyCaseStudies = () => {
  return [
    {
      id: 1,
      title: 'How Tech Corp Reduced Meeting Time by 40%',
      company: 'Tech Corp',
      industry: 'Technology',
      results: [
        '40% reduction in meeting time',
        '60% faster onboarding',
        '85% team adoption rate'
      ],
      image: '',
      description: 'Tech Corp implemented Loom Clone for async communication, reducing unnecessary meetings and improving team productivity.'
    },
    {
      id: 2,
      title: 'StartupXYZ Accelerates Customer Onboarding',
      company: 'StartupXYZ',
      industry: 'SaaS',
      results: [
        '50% faster onboarding',
        '30% increase in customer satisfaction',
        '25% reduction in support tickets'
      ],
      image: '',
      description: 'StartupXYZ uses video walkthroughs to onboard new customers, resulting in faster time-to-value and higher satisfaction.'
    }
  ];
};

export const generateDummyCompanyLogos = () => {
  return [
    { name: 'Tech Corp', logo: '🏢' },
    { name: 'StartupXYZ', logo: '🚀' },
    { name: 'SaaS Co', logo: '☁️' },
    { name: 'Creative Agency', logo: '🎨' },
    { name: 'Global Inc', logo: '🌍' },
    { name: 'Innovation Labs', logo: '💡' }
  ];
};

export const generateDummyUseCases = () => {
  return [
    {
      id: 1,
      title: 'Team Communication',
      description: 'Replace meetings with async video messages. Share updates, feedback, and ideas without scheduling conflicts.',
      icon: '👥',
      benefits: ['Save time', 'Reduce meetings', 'Better collaboration']
    },
    {
      id: 2,
      title: 'Remote Work',
      description: 'Perfect for distributed teams. Record explanations, walkthroughs, and updates that team members can watch on their own time.',
      icon: '🌍',
      benefits: ['Async communication', 'Time zone friendly', 'Better documentation']
    },
    {
      id: 3,
      title: 'Customer Support',
      description: 'Create video tutorials and explanations for customers. Reduce support tickets and improve customer satisfaction.',
      icon: '🎯',
      benefits: ['Faster resolution', 'Better explanations', 'Reduced tickets']
    },
    {
      id: 4,
      title: 'Training & Onboarding',
      description: 'Record training videos and onboarding materials. New team members can learn at their own pace.',
      icon: '📚',
      benefits: ['Scalable training', 'Consistent messaging', 'Self-paced learning']
    }
  ];
};

export const generateDummyAIFeatures = () => {
  return [
    {
      id: 1,
      title: 'Auto Titles & Summaries',
      description: 'AI automatically generates titles and summaries for your videos, saving you time and effort.',
      icon: '✨',
      benefit: 'Save 60% of your time'
    },
    {
      id: 2,
      title: 'Auto Chapters',
      description: 'Automatically creates chapters in your videos for easy navigation and better viewer experience.',
      icon: '📑',
      benefit: 'Better organization'
    },
    {
      id: 3,
      title: 'Filler Word Removal',
      description: 'AI removes "um", "uh", and other filler words to make your videos more professional and concise.',
      icon: '🗑️',
      benefit: 'Professional quality'
    },
    {
      id: 4,
      title: 'Silence Removal',
      description: 'Automatically removes awkward pauses and silence from your videos.',
      icon: '🔇',
      benefit: 'Smoother playback'
    },
    {
      id: 5,
      title: 'Auto-Create Documents',
      description: 'Turn your videos into documents, tickets, and messages automatically.',
      icon: '📄',
      benefit: 'Instant documentation'
    },
    {
      id: 6,
      title: 'Multi-Language Support',
      description: 'Support for 50+ languages with automatic transcription and translation.',
      icon: '🌐',
      benefit: 'Global reach'
    }
  ];
};

export const generateDummyVideoAI = (videoId) => {
  return {
    videoId: videoId,
    title: 'AI-Generated Title: Product Demo Video',
    summary: 'This video demonstrates the key features of our product, including user authentication, video recording, and collaboration tools. The presenter walks through the main interface and explains how to get started.',
    chapters: [
      { title: 'Introduction', startTime: 0, duration: 30 },
      { title: 'User Authentication', startTime: 30, duration: 60 },
      { title: 'Video Recording', startTime: 90, duration: 120 },
      { title: 'Collaboration Tools', startTime: 210, duration: 90 },
      { title: 'Conclusion', startTime: 300, duration: 30 }
    ],
    transcript: [
      { text: 'Hello everyone, welcome to this product demo.', startTime: 0, speaker: 'Speaker 1' },
      { text: 'Today we\'ll be exploring the key features of our platform.', startTime: 5, speaker: 'Speaker 1' },
      { text: 'Let\'s start with user authentication.', startTime: 30, speaker: 'Speaker 1' },
      { text: 'You can sign in using your email or social accounts.', startTime: 35, speaker: 'Speaker 1' },
      { text: 'Next, let\'s look at video recording capabilities.', startTime: 90, speaker: 'Speaker 1' },
      { text: 'You can record your screen, camera, or both.', startTime: 95, speaker: 'Speaker 1' },
      { text: 'The recording quality is excellent and supports HD.', startTime: 100, speaker: 'Speaker 1' },
      { text: 'Now let\'s explore collaboration tools.', startTime: 210, speaker: 'Speaker 1' },
      { text: 'You can share videos with your team and add comments.', startTime: 215, speaker: 'Speaker 1' },
      { text: 'Thanks for watching!', startTime: 300, speaker: 'Speaker 1' }
    ],
    keyMoments: [
      { title: 'Product Overview', timestamp: 0, description: 'Introduction to the product' },
      { title: 'Key Feature Highlight', timestamp: 90, description: 'Video recording demonstration' },
      { title: 'Collaboration Demo', timestamp: 210, description: 'Team collaboration features' }
    ],
    language: 'en',
    languages: ['en', 'es', 'fr', 'de', 'ja']
  };
};

export const generateDummyReactions = (videoId) => {
  return [
    { type: 'like', count: 45, userReacted: false },
    { type: 'love', count: 23, userReacted: false },
    { type: 'fire', count: 12, userReacted: true },
    { type: 'clap', count: 8, userReacted: false }
  ];
};

export const generateDummyBlogPosts = () => {
  return [
    {
      id: 1,
      title: 'How Async Video is Transforming Remote Work',
      author: 'Sarah Johnson',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Remote Work',
      excerpt: 'Discover how async video communication is revolutionizing the way remote teams collaborate and communicate.',
      image: '',
      featured: true
    },
    {
      id: 2,
      title: '10 Tips for Creating Engaging Video Messages',
      author: 'Michael Chen',
      date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Tips',
      excerpt: 'Learn how to create video messages that capture attention and drive engagement.',
      image: '',
      featured: false
    },
    {
      id: 3,
      title: 'AI-Powered Video Features: What\'s New',
      author: 'Emily Rodriguez',
      date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Product Updates',
      excerpt: 'Explore the latest AI features that make video creation and editing easier than ever.',
      image: '',
      featured: false
    }
  ];
};

export const generateDummyCommunityPosts = () => {
  return [
    {
      id: 1,
      title: 'Best practices for async video communication?',
      author: 'John Doe',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Product Tips',
      replies: 12,
      views: 234,
      upvotes: 45
    },
    {
      id: 2,
      title: 'Feature Request: Video editing tools',
      author: 'Jane Smith',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Feature Requests',
      replies: 8,
      views: 189,
      upvotes: 32
    },
    {
      id: 3,
      title: 'How to use Loom for customer onboarding',
      author: 'Bob Johnson',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      category: 'Tutorials',
      replies: 15,
      views: 456,
      upvotes: 67
    }
  ];
};

export const generateDummyStatus = () => {
  return {
    status: 'operational',
    components: [
      { name: 'Website', status: 'operational', uptime: 99.9 },
      { name: 'API', status: 'operational', uptime: 99.8 },
      { name: 'Recorder', status: 'operational', uptime: 99.7 },
      { name: 'Transcoding', status: 'degraded', uptime: 98.5 },
      { name: 'Notifications', status: 'operational', uptime: 99.9 }
    ],
    incidents: [
      {
        id: 1,
        title: 'Transcoding Service Degradation',
        status: 'resolved',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        description: 'We experienced a temporary degradation in video transcoding services.',
        updates: [
          { time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), message: 'Issue identified and being investigated.' },
          { time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 3600000).toISOString(), message: 'Fix deployed. Service restored.' }
        ]
      }
    ]
  };
};

// API wrapper with dummy data fallback
export const apiWithFallback = async (apiCall, dummyDataGenerator) => {
  try {
    const response = await apiCall();
    return response;
  } catch (error) {
    console.warn('API call failed, using dummy data:', error);
    return dummyDataGenerator();
  }
};