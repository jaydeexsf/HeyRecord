import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode } from '../store/slices/themeSlice';
import { generateDummyAIFeatures } from '../utils/dummyData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVideo, 
  faMoon, 
  faSun, 
  faCheck, 
  faArrowRight,
  faMagic,
  faRocket,
  faFileAlt,
  faComments,
  faTasks,
  faLanguage,
  faVolumeMute,
  faEdit
} from '@fortawesome/free-solid-svg-icons';

const AIFeaturesPage = () => {
  const dispatch = useDispatch();
  const { isDarkMode } = useSelector((state) => state.theme);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const aiFeatures = generateDummyAIFeatures();

  const workflows = [
    {
      title: 'Write a document',
      description: 'Turn your video into a well-structured document automatically.',
      icon: faFileAlt,
      steps: ['Record your video', 'AI analyzes content', 'Document is generated', 'Share with your team']
    },
    {
      title: 'Create an issue',
      description: 'Automatically create tickets and issues from your video content.',
      icon: faTasks,
      steps: ['Record your video', 'AI extracts key points', 'Issue is created', 'Assign to team']
    },
    {
      title: 'Write a message',
      description: 'Generate messages and summaries from your video automatically.',
      icon: faComments,
      steps: ['Record your video', 'AI processes content', 'Message is generated', 'Send to recipients']
    }
  ];

  const benefits = [
    {
      icon: faRocket,
      title: '60% Faster',
      description: 'Record and share your videos 60% faster with AI-powered features.'
    },
    {
      icon: faMagic,
      title: 'Auto-Enhancement',
      description: 'AI automatically generates titles, summaries, and chapters for your videos.'
    },
    {
      icon: faEdit,
      title: 'Edit Effortlessly',
      description: 'Remove filler words and silence automatically. No manual editing required.'
    },
    {
      icon: faLanguage,
      title: '50+ Languages',
      description: 'Support for 50+ languages with automatic transcription and translation.'
    }
  ];

  const faqs = [
    {
      question: 'What AI features are included?',
      answer: 'AI features include auto titles, summaries, chapters, filler word removal, silence removal, auto-create documents/issues/messages, and multi-language support.'
    },
    {
      question: 'Which plans include AI features?',
      answer: 'AI features are available on Business + AI and Enterprise plans. Starter and Business plans do not include AI features.'
    },
    {
      question: 'How does AI title generation work?',
      answer: 'AI analyzes your video content and automatically generates relevant titles based on the topics discussed and key points covered.'
    },
    {
      question: 'Can I edit AI-generated content?',
      answer: 'Yes, all AI-generated content (titles, summaries, chapters) can be edited manually to match your preferences.'
    },
    {
      question: 'What languages are supported?',
      answer: 'We support 50+ languages including English, Spanish, French, German, Japanese, Chinese, and more. New languages are added regularly.'
    },
    {
      question: 'Is my video data secure with AI?',
      answer: 'Yes, all video data is encrypted and stored securely. AI processing is done on secure servers with strict privacy controls.'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 sticky top-0 bg-white dark:bg-black z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <FontAwesomeIcon icon={faVideo} className="text-2xl text-black dark:text-white" />
            <span className="text-2xl font-bold text-black dark:text-white">Loom Clone</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Home</Link>
            <Link to="/pricing" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Pricing</Link>
            <Link to="/ai" className="text-black dark:text-white font-medium">AI Features</Link>
            <Link to="/enterprise" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">Enterprise</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
            >
              <FontAwesomeIcon 
                icon={isDarkMode ? faSun : faMoon} 
                className="text-lg text-black dark:text-white" 
              />
            </button>
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary">
                Dashboard
              </Link>
            ) : (
              <Link to="/signup" className="btn-primary">
                Try Loom AI for free
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-black dark:text-white mb-6">
          Hit record and Loom AI will do the rest
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
          Record and share your videos 60% faster with AI-powered features. No editing required.
        </p>
        <div className="flex justify-center space-x-4 mb-12">
          {!isAuthenticated && (
            <Link to="/signup" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
              <span>Try Loom AI for free</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          )}
        </div>
        
        {/* Hero Visual */}
        <div className="max-w-5xl mx-auto mt-12">
          <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 flex items-center justify-center">
            <div className="text-center">
              <FontAwesomeIcon icon={faMagic} className="text-6xl text-black dark:text-white mb-4" />
              <p className="text-gray-600 dark:text-gray-400">AI Features in Action</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            AI-Powered Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {aiFeatures.map((feature) => (
              <div key={feature.id} className="card">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {feature.description}
                </p>
                <div className="flex items-center space-x-2 text-sm text-green-500 font-medium">
                  <FontAwesomeIcon icon={faCheck} />
                  <span>{feature.benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            How Each Feature Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="card">
              <FontAwesomeIcon icon={faEdit} className="text-4xl text-black dark:text-white mb-4" />
              <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
                Auto Titles, Summaries, Chapters
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                AI analyzes your video content and automatically generates relevant titles, comprehensive summaries, and organized chapters for easy navigation.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Analyzes video content
                </li>
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Generates titles and summaries
                </li>
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Creates chapters automatically
                </li>
              </ul>
            </div>
            
            <div className="card">
              <FontAwesomeIcon icon={faVolumeMute} className="text-4xl text-black dark:text-white mb-4" />
              <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
                Filler Word & Silence Removal
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                AI automatically removes "um", "uh", and other filler words, as well as awkward pauses and silence, making your videos more professional.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Detects filler words
                </li>
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Removes silence automatically
                </li>
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Improves video quality
                </li>
              </ul>
            </div>
            
            <div className="card">
              <FontAwesomeIcon icon={faFileAlt} className="text-4xl text-black dark:text-white mb-4" />
              <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
                Auto-Create Documents, Issues, Messages
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Turn your videos into documents, tickets, and messages automatically. AI extracts key points and creates structured content.
              </p>
              <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Extracts key information
                </li>
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Creates structured content
                </li>
                <li className="flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Saves time and effort
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Workflows Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            AI Workflows
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {workflows.map((workflow, index) => (
              <div key={index} className="card">
                <FontAwesomeIcon icon={workflow.icon} className="text-4xl text-black dark:text-white mb-4" />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-3">
                  {workflow.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {workflow.description}
                </p>
                <div className="space-y-3">
                  {workflow.steps.map((step, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Language Support */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FontAwesomeIcon icon={faLanguage} className="text-5xl text-black dark:text-white mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4">
              50+ Languages Supported
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Automatic transcription and translation in 50+ languages. Reach a global audience with ease.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-gray-700 dark:text-gray-300">
              {['English', 'Spanish', 'French', 'German', 'Japanese', 'Chinese', 'Portuguese', 'Italian', 'Russian', 'Korean', 'Arabic', 'Hindi'].map((lang) => (
                <span key={lang} className="px-4 py-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  {lang}
                </span>
              ))}
              <span className="px-4 py-2 bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                +38 more
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            Benefits of AI Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="card text-center">
                <FontAwesomeIcon icon={benefit.icon} className="text-4xl text-black dark:text-white mb-4" />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plan Comparison */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto card">
            <h2 className="text-3xl font-bold text-black dark:text-white mb-6 text-center">
              Which Plans Include AI Features?
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <span className="font-medium text-black dark:text-white">Starter (Free)</span>
                <span className="text-red-500">Not included</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <span className="font-medium text-black dark:text-white">Business</span>
                <span className="text-red-500">Not included</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-800">
                <span className="font-medium text-black dark:text-white">Business + AI</span>
                <span className="text-green-500 font-medium">All AI features included</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-800">
                <span className="font-medium text-black dark:text-white">Enterprise</span>
                <span className="text-green-500 font-medium">All AI features included</span>
              </div>
            </div>
            <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-800">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Note:</strong> AI features are available for videos recorded after purchase. Existing videos can be upgraded to include AI features.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-4xl font-bold text-center text-black dark:text-white mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2 flex items-center">
                  <FontAwesomeIcon icon={faCheck} className="mr-2" />
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black dark:bg-white text-white dark:text-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to try Loom AI?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Record and share your videos 60% faster with AI-powered features.
          </p>
          {!isAuthenticated && (
            <Link to="/signup" className="btn-primary bg-white dark:bg-black text-black dark:text-white hover:opacity-90 text-lg px-8 py-4 inline-flex items-center space-x-2">
              <span>Try Loom AI for free</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-12 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2024 Loom Clone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AIFeaturesPage;
