import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode } from '../store/slices/themeSlice';
import AnimatedBackground from '../components/AnimatedBackground';
import { 
  generateDummyTestimonials, 
  generateDummyCaseStudies,
  generateDummyCompanyLogos,
  generateDummyUseCases,
  generateDummyAIFeatures
} from '../utils/dummyData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVideo, 
  faShare, 
  faUsers, 
  faChartLine, 
  faPlug,
  faCheck,
  faQuestionCircle,
  faMoon,
  faSun,
  faStar,
  faArrowRight,
  faRocket,
  faClock,
  faShieldAlt,
  faMagic,
  faLanguage,
  faEdit
} from '@fortawesome/free-solid-svg-icons';

const LandingPage = () => {
  const dispatch = useDispatch();
  const { isDarkMode } = useSelector((state) => state.theme);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const testimonials = generateDummyTestimonials();
  const caseStudies = generateDummyCaseStudies();
  const companyLogos = generateDummyCompanyLogos();
  const useCases = generateDummyUseCases();
  const aiFeatures = generateDummyAIFeatures();

  const features = [
    {
      icon: faVideo,
      title: 'Record in a Few Clicks',
      description: 'Record your screen, camera, or both simultaneously with high-quality video capture. No installation required.'
    },
    {
      icon: faShare,
      title: 'Share Anywhere',
      description: 'Instantly share your videos with shareable links. Embed in emails, docs, or share directly with your team.'
    },
    {
      icon: faUsers,
      title: 'Collaborate Better',
      description: 'Work together with your team through comments and video collaboration. Replace meetings with async video.'
    },
    {
      icon: faChartLine,
      title: 'Track Engagement',
      description: 'Track views, engagement, and performance metrics for your videos. Know who watched and when.'
    },
    {
      icon: faPlug,
      title: 'Integrate Everywhere',
      description: 'Connect with your favorite tools like Slack, Gmail, Notion, and more. Work seamlessly across platforms.'
    },
    {
      icon: faMagic,
      title: 'AI-Powered',
      description: 'AI automatically generates titles, summaries, chapters, and removes filler words. Record once, edit effortlessly.'
    }
  ];

  const differentiators = [
    {
      icon: faRocket,
      title: '60% Faster',
      description: 'Record and share your videos 60% faster with AI-powered features. No editing required.'
    },
    {
      icon: faClock,
      title: 'Save Meeting Time',
      description: 'Replace unnecessary meetings with async video messages. Save hours every week.'
    },
    {
      icon: faShieldAlt,
      title: 'Enterprise-Grade Security',
      description: 'SSO, SCIM, audit logs, and data retention policies. Built for large organizations.'
    },
    {
      icon: faMagic,
      title: 'AI-Powered Enhancements',
      description: 'Auto titles, summaries, chapters, filler word removal, and multi-language support.'
    }
  ];

  const faqs = [
    {
      question: 'How do I record a video?',
      answer: 'Click the "New Recording" button, choose to record your screen, camera, or both, and click Start. When done, click Stop and save your video.'
    },
    {
      question: 'Can I edit my videos?',
      answer: 'Yes! With AI-powered features, you can automatically generate titles, summaries, chapters, and remove filler words. Record once, edit effortlessly.'
    },
    {
      question: 'How do I share videos?',
      answer: 'Each video gets a unique shareable link. Simply copy and paste the link to share with anyone. You can also embed videos in emails, docs, and more.'
    },
    {
      question: 'What video formats are supported?',
      answer: 'We support MP4, WebM, and OGG formats. Videos are automatically converted for optimal playback on any device.'
    },
    {
      question: 'Is there a free plan?',
      answer: 'Yes! Our free plan includes 5 videos per month with 5-minute recording limits. Perfect for getting started.'
    },
    {
      question: 'What AI features are available?',
      answer: 'AI features include auto titles, summaries, chapters, filler word removal, silence removal, and multi-language support. Available on Business + AI and Enterprise plans.'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0e27] relative">
      {/* Animated Background Effects */}
      <AnimatedBackground />
      
      {/* Header - Replit Style */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#1a1a1a] border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-7 h-7 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded flex items-center justify-center">
              <FontAwesomeIcon icon={faVideo} className="text-white text-xs" />
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">HeyRecord</span>
          </Link>
          
          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link 
              to="#features" 
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              Features
            </Link>
            <Link 
              to="/pricing" 
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              Pricing
            </Link>
            <Link 
              to="/ai" 
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              AI Features
            </Link>
            <Link 
              to="/enterprise" 
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              Enterprise
            </Link>
          </nav>

          {/* Right Side - Auth & Theme */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => dispatch(toggleDarkMode())}
              className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <FontAwesomeIcon 
                icon={isDarkMode ? faSun : faMoon} 
                className="text-sm text-gray-600 dark:text-gray-400" 
              />
            </button>
            {isAuthenticated ? (
              <Link 
                to="/dashboard" 
                className="text-sm px-4 py-2 bg-[#667eea] hover:bg-[#5568d3] text-white rounded-md transition-colors font-medium"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors px-3 py-2"
                >
                  Log In
                </Link>
                <Link 
                  to="/signup" 
                  className="text-sm px-4 py-2 bg-[#667eea] hover:bg-[#5568d3] text-white rounded-md transition-colors font-medium"
                >
                  Get started for free
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      
      {/* Spacer for fixed header */}
      <div className="h-16"></div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-black dark:text-white mb-6">
          One video is worth a thousand words
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
          Easily record and share AI-powered video messages with your teammates and customers to supercharge productivity.
        </p>
        <div className="flex justify-center space-x-4 mb-12">
          {!isAuthenticated && (
            <>
              <Link to="/signup" className="btn-primary text-lg px-8 py-4">
                Try Loom for free
              </Link>
              <Link to="/pricing" className="btn-secondary text-lg px-8 py-4">
                See Pricing
              </Link>
            </>
          )}
        </div>
        
        {/* Hero Video/Demo Placeholder */}
        <div className="max-w-5xl mx-auto mt-12">
          <div className="aspect-video bg-gray-200 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 flex items-center justify-center">
            <div className="text-center">
              <FontAwesomeIcon icon={faVideo} className="text-6xl text-gray-400 dark:text-gray-600 mb-4" />
              <p className="text-gray-600 dark:text-gray-400">Video Demo of Loom Clone in Action</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-12 bg-gray-50 dark:bg-[#111827] border-y border-gray-200 dark:border-gray-800 relative z-10">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Millions of people across 400,000+ companies choose Loom Clone
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {companyLogos.map((company, index) => (
              <div key={index} className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
                <span className="text-2xl">{company.logo}</span>
                <span className="font-medium">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white dark:bg-[#0a0e27] relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3b82f6] dark:text-[#60a5fa] mb-4">
              Record once, edit effortlessly
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our innovative platform offers a robust solution to help you stay organized, focused, and on track to achieve your strategic objectives.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="card hover:shadow-lg transition-shadow">
                <FontAwesomeIcon 
                  icon={feature.icon} 
                  className="text-4xl text-[#3b82f6] dark:text-[#60a5fa] mb-4" 
                />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gray-50 dark:bg-[#111827] relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3b82f6] dark:text-[#60a5fa] mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#3b82f6] dark:bg-[#60a5fa] text-white flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-semibold text-black dark:text-white mb-3">
                Record
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Start recording your screen, camera, or both with one click. No installation required.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#3b82f6] dark:bg-[#60a5fa] text-white flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-semibold text-black dark:text-white mb-3">
                Share
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Get an instant shareable link to send to anyone, anywhere. Embed in emails, docs, or share directly.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#3b82f6] dark:bg-[#60a5fa] text-white flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-semibold text-black dark:text-white mb-3">
                Collaborate
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Engage with comments and track engagement with analytics. Replace meetings with async video.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-white dark:bg-[#0a0e27] relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3b82f6] dark:text-[#60a5fa] mb-4">
            Built for Hybrid Workplaces
          </h2>
          <p className="text-center text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            See how teams use Loom Clone to communicate, collaborate, and get work done.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {useCases.map((useCase) => (
              <div key={useCase.id} className="card">
                <div className="text-4xl mb-4">{useCase.icon}</div>
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {useCase.description}
                </p>
                <ul className="space-y-2">
                  {useCase.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="py-20 bg-gray-50 dark:bg-[#111827] relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3b82f6] dark:text-[#60a5fa] mb-12">
            Why Choose Loom Clone?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {differentiators.map((item, index) => (
              <div key={index} className="card text-center">
                <FontAwesomeIcon 
                  icon={item.icon} 
                  className="text-5xl text-[#3b82f6] dark:text-[#60a5fa] mb-4" 
                />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Preview */}
      <section className="py-20 bg-white dark:bg-[#0a0e27] relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3b82f6] dark:text-[#60a5fa] mb-4">
              Hit record and Loom AI will do the rest
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Record and share your videos 60% faster with AI-powered features
            </p>
            <Link to="/ai" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
              <span>Try Loom AI for free</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {aiFeatures.slice(0, 3).map((feature) => (
              <div key={feature.id} className="card">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50 dark:bg-[#111827] relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3b82f6] dark:text-[#60a5fa] mb-12">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="card">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-[#3b82f6] dark:bg-[#60a5fa] text-white rounded-full flex items-center justify-center font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-black dark:text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-20 bg-white dark:bg-[#0a0e27] relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3b82f6] dark:text-[#60a5fa] mb-4">
            See how teams use Loom Clone
          </h2>
          <p className="text-center text-xl text-gray-600 dark:text-gray-400 mb-12">
            Customer stories and success stories
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {caseStudies.map((study) => (
              <div key={study.id} className="card">
                <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
                  {study.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {study.company} • {study.industry}
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  {study.description}
                </p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-black dark:text-white">Results:</h4>
                  <ul className="space-y-2">
                    {study.results.map((result, idx) => (
                      <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                        <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview Section */}
      <section id="pricing" className="py-20 bg-gray-50 dark:bg-[#111827] relative z-10">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3b82f6] dark:text-[#60a5fa] mb-4">
            Choose the plan that fits your needs
          </h2>
          <p className="text-center text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Start free, upgrade as you grow. All plans include core features.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-8">
            <div className="card">
              <h3 className="text-2xl font-bold text-black dark:text-white mb-2">Free</h3>
              <div className="text-4xl font-bold text-black dark:text-white mb-6">$0</div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  25 videos/month
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  5 minutes per video
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Basic sharing
                </li>
              </ul>
              <Link to="/signup" className="btn-primary w-full text-center block">
                Try free
              </Link>
            </div>
            <div className="card border-2 border-[#3b82f6] dark:border-[#60a5fa] relative">
              <div className="absolute top-0 right-0 bg-[#3b82f6] dark:bg-[#60a5fa] text-white px-3 py-1 text-sm font-medium">
                Popular
              </div>
              <h3 className="text-2xl font-bold text-black dark:text-white mb-2">Business</h3>
              <div className="text-4xl font-bold text-black dark:text-white mb-6">$8<span className="text-lg">/month</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Unlimited videos
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Unlimited recording time
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Advanced sharing
                </li>
              </ul>
              <Link to="/signup" className="btn-primary w-full text-center block">
                Try free
              </Link>
            </div>
            <div className="card">
              <h3 className="text-2xl font-bold text-black dark:text-white mb-2">Enterprise</h3>
              <div className="text-4xl font-bold text-black dark:text-white mb-6">Custom</div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Everything in Business
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  SSO & SCIM
                </li>
                <li className="flex items-center text-gray-700 dark:text-gray-300">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                  Advanced security
                </li>
              </ul>
              <Link to="/enterprise" className="btn-secondary w-full text-center block">
                Contact sales
              </Link>
            </div>
          </div>
          <div className="text-center">
            <Link to="/pricing" className="text-black dark:text-white font-medium hover:underline inline-flex items-center space-x-2">
              <span>See all features and pricing</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white dark:bg-[#0a0e27] relative z-10">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#3b82f6] dark:text-[#60a5fa] mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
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
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-[#3b82f6] dark:bg-[#60a5fa] text-white relative z-10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to get started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join millions of people using Loom Clone to communicate better.
          </p>
          <div className="flex justify-center space-x-4">
            {!isAuthenticated && (
              <>
                <Link to="/signup" className="bg-white text-[#3b82f6] dark:text-[#0a0e27] hover:opacity-90 text-lg px-8 py-4 font-medium transition-all duration-200">
                  Try Loom for free
                </Link>
                <Link to="/pricing" className="border-2 border-white text-white hover:bg-white hover:bg-opacity-10 text-lg px-8 py-4 font-medium transition-all duration-200">
                  See Pricing
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-12 bg-gray-50 dark:bg-[#111827] relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <FontAwesomeIcon icon={faVideo} className="text-xl text-[#3b82f6] dark:text-[#60a5fa]" />
                <span className="text-xl font-bold text-[#3b82f6] dark:text-[#60a5fa]">Loom Clone</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Video recording and sharing platform for teams and creators.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-black dark:text-white mb-4">Product</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link to="#features" className="hover:text-black dark:hover:text-white">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-black dark:hover:text-white">Pricing</Link></li>
                <li><Link to="/ai" className="hover:text-black dark:hover:text-white">AI Features</Link></li>
                <li><Link to="/enterprise" className="hover:text-black dark:hover:text-white">Enterprise</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-black dark:text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link to="/about" className="hover:text-black dark:hover:text-white">About</Link></li>
                <li><a href="#" className="hover:text-black dark:hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-black dark:hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-black dark:text-white mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link to="#faq" className="hover:text-black dark:hover:text-white">FAQ</Link></li>
                <li><a href="#" className="hover:text-black dark:hover:text-white">Contact</a></li>
                <li><Link to="/help" className="hover:text-black dark:hover:text-white">Help Center</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-black dark:text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><Link to="/terms" className="hover:text-black dark:hover:text-white">Terms of Service</Link></li>
                <li><Link to="/privacy" className="hover:text-black dark:hover:text-white">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2024 Loom Clone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;