import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuestionCircle, faSearch, faBook, faVideo, faEnvelope, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const HelpPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const helpCategories = [
    {
      title: 'Getting Started',
      icon: faVideo,
      articles: [
        'How to record your first video',
        'Setting up your account',
        'Understanding video privacy settings',
        'Sharing your videos'
      ]
    },
    {
      title: 'Recording',
      icon: faVideo,
      articles: [
        'Recording your screen',
        'Recording with camera',
        'Recording audio',
        'Troubleshooting recording issues'
      ]
    },
    {
      title: 'Sharing & Collaboration',
      icon: faBook,
      articles: [
        'Sharing videos via link',
        'Embedding videos',
        'Managing comments',
        'Team collaboration features'
      ]
    },
    {
      title: 'Account & Billing',
      icon: faQuestionCircle,
      articles: [
        'Managing your subscription',
        'Updating payment method',
        'Changing your password',
        'Account settings'
      ]
    }
  ];

  const faqs = [
    {
      question: 'How do I record a video?',
      answer: 'Click the "New Recording" button, choose to record your screen, camera, or both, and click Start. When done, click Stop and save your video.'
    },
    {
      question: 'Can I edit my videos?',
      answer: 'Currently, basic editing features are available. Full editing capabilities are coming soon.'
    },
    {
      question: 'How do I share videos?',
      answer: 'Each video gets a unique shareable link. Simply copy and paste the link to share with anyone.'
    },
    {
      question: 'What video formats are supported?',
      answer: 'We support MP4, WebM, and OGG formats. Videos are automatically converted for optimal playback.'
    },
    {
      question: 'How do I change my subscription?',
      answer: 'Go to Settings > Subscription to upgrade or downgrade your plan at any time.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, all videos are encrypted and stored securely. We take privacy and security seriously.'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                Help Center
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Find answers to common questions and learn how to use Loom Clone
              </p>
            </div>

            {/* Search */}
            <div className="card mb-8">
              <div className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search for help..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field flex-1"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                Browse by Category
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {helpCategories.map((category, index) => (
                  <div key={index} className="card">
                    <div className="flex items-center space-x-3 mb-4">
                      <FontAwesomeIcon icon={category.icon} className="text-2xl text-black dark:text-white" />
                      <h3 className="text-xl font-semibold text-black dark:text-white">
                        {category.title}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {category.articles.map((article, idx) => (
                        <li key={idx}>
                          <a
                            href="#"
                            className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white flex items-center space-x-2"
                          >
                            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
                            <span>{article}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="card">
                    <h3 className="text-lg font-semibold text-black dark:text-white mb-2 flex items-center">
                      <FontAwesomeIcon icon={faQuestionCircle} className="mr-2" />
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Support */}
            <div className="card bg-blue-50 dark:bg-blue-900 border-blue-200 dark:border-blue-800">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                Still Need Help?
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Our support team is here to help. Contact us and we'll get back to you as soon as possible.
              </p>
              <button className="btn-primary flex items-center space-x-2">
                <FontAwesomeIcon icon={faEnvelope} />
                <span>Contact Support</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default HelpPage;
