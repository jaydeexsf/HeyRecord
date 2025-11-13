import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode } from '../store/slices/themeSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVideo, 
  faMoon, 
  faSun, 
  faCheck, 
  faArrowRight,
  faTimes,
  faQuestionCircle
} from '@fortawesome/free-solid-svg-icons';

const PricingPage = () => {
  const dispatch = useDispatch();
  const { isDarkMode } = useSelector((state) => state.theme);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const plans = [
    {
      name: 'Starter',
      price: 0,
      priceText: 'Free',
      interval: 'month',
      description: 'Perfect for getting started',
      features: [
        '25 videos/month',
        '5 minutes per video',
        'HD quality',
        'Basic sharing',
        'Basic comments'
      ],
      cta: 'Try free',
      ctaLink: '/signup',
      popular: false
    },
    {
      name: 'Business',
      price: 8,
      priceText: '$8',
      interval: 'month',
      description: 'For teams and professionals',
      features: [
        'Unlimited videos',
        '45 minutes per video',
        'HD quality',
        'Advanced sharing',
        'Advanced comments',
        'Team collaboration',
        'Advanced analytics',
        'Priority support'
      ],
      cta: 'Try free',
      ctaLink: '/signup',
      popular: true
    },
    {
      name: 'Business + AI',
      price: 12,
      priceText: '$12',
      interval: 'month',
      description: 'Everything in Business plus AI features',
      features: [
        'Unlimited videos',
        'Unlimited recording time',
        'HD quality',
        'Advanced sharing',
        'Advanced comments',
        'AI features (auto titles, summaries, chapters)',
        'Filler word & silence removal',
        'Team collaboration',
        'Advanced analytics',
        'Priority support'
      ],
      cta: 'Try free',
      ctaLink: '/signup',
      popular: false
    },
    {
      name: 'Enterprise',
      price: null,
      priceText: 'Custom',
      interval: '',
      description: 'For large organizations',
      features: [
        'Unlimited videos',
        'Unlimited recording time',
        'HD quality',
        'Advanced sharing',
        'Advanced comments',
        'All AI features',
        'Advanced collaboration',
        'Advanced analytics',
        'Custom branding',
        '24/7 support',
        'SSO & SCIM',
        'Advanced security',
        'Audit logs',
        'Data retention'
      ],
      cta: 'Contact sales',
      ctaLink: '/enterprise',
      popular: false
    }
  ];

  const featureComparison = [
    { name: 'Number of videos', starter: '25/month', business: 'Unlimited', businessAI: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'Recording time limit', starter: '5 minutes', business: '45 minutes', businessAI: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'Video quality', starter: 'HD', business: 'HD', businessAI: 'HD', enterprise: 'HD' },
    { name: 'Basic sharing', starter: '✓', business: '✓', businessAI: '✓', enterprise: '✓' },
    { name: 'Comments', starter: 'Basic', business: 'Advanced', businessAI: 'Advanced', enterprise: 'Advanced' },
    { name: 'AI features', starter: '✗', business: '✗', businessAI: '✓', enterprise: '✓' },
    { name: 'Team collaboration', starter: '✗', business: '✓', businessAI: '✓', enterprise: '✓' },
    { name: 'Advanced analytics', starter: '✗', business: '✓', businessAI: '✓', enterprise: '✓' },
    { name: 'Custom branding', starter: '✗', business: '✗', businessAI: '✗', enterprise: '✓' },
    { name: 'Priority support', starter: '✗', business: '✓', businessAI: '✓', enterprise: '24/7' },
    { name: 'SSO & SCIM', starter: '✗', business: '✗', businessAI: '✗', enterprise: '✓' },
    { name: 'Advanced security', starter: '✗', business: '✗', businessAI: '✗', enterprise: '✓' }
  ];

  const faqs = [
    {
      question: 'What is included in the free plan?',
      answer: 'The free plan includes 25 videos per month with 5-minute recording limits, HD quality, basic sharing, and basic comments.'
    },
    {
      question: 'Can I upgrade or downgrade my plan?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately for upgrades and at the end of your billing period for downgrades.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, and PayPal. Enterprise customers can pay via invoice.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes, all paid plans come with a free trial. You can try any plan free for 14 days with no credit card required.'
    },
    {
      question: 'What AI features are included?',
      answer: 'AI features include auto titles, summaries, chapters, filler word removal, silence removal, and multi-language support. Available on Business + AI and Enterprise plans.'
    },
    {
      question: 'Can I cancel my subscription?',
      answer: 'Yes, you can cancel your subscription at any time. You will continue to have access until the end of your billing period.'
    },
    {
      question: 'What are the billing details?',
      answer: 'All plans are billed monthly. You can upgrade or downgrade at any time. Enterprise plans have custom pricing and billing terms.'
    },
    {
      question: 'What happens to my videos if I cancel?',
      answer: 'Your videos remain accessible until the end of your billing period. You can download your videos before canceling if needed.'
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
            <Link to="/pricing" className="text-black dark:text-white font-medium">Pricing</Link>
            <Link to="/ai" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">AI Features</Link>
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
                Try Loom for free
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white mb-4">
            Choose the plan that fits your needs
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Record videos, share with your team, and collaborate better. All plans include core features.
          </p>
        </div>

        {/* Plan Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`card relative ${plan.popular ? 'border-2 border-black dark:border-white' : ''}`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-black dark:bg-white text-white dark:text-black px-3 py-1 text-sm font-medium">
                  Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                {plan.description}
              </p>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-black dark:text-white">
                  {plan.priceText}
                </span>
                {plan.price !== null && plan.price !== 0 && (
                  <span className="text-gray-600 dark:text-gray-400">/{plan.interval}</span>
                )}
              </div>
              
              <Link
                to={plan.ctaLink}
                className={`btn-primary w-full text-center block mb-6 ${
                  plan.name === 'Enterprise' ? 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700' : ''
                }`}
              >
                {plan.cta}
              </Link>
              
              <ul className="space-y-3">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300 text-sm">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="card mb-16">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-8">
            Feature Breakdown
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <th className="text-left py-4 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Feature</th>
                  <th className="text-center py-4 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Starter</th>
                  <th className="text-center py-4 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Business</th>
                  <th className="text-center py-4 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Business + AI</th>
                  <th className="text-center py-4 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((feature, idx) => (
                  <tr key={idx} className="border-b border-gray-200 dark:border-gray-800">
                    <td className="py-4 px-4 text-gray-700 dark:text-gray-300 font-medium">
                      {feature.name}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-700 dark:text-gray-300">
                      {feature.starter === '✓' ? (
                        <FontAwesomeIcon icon={faCheck} className="text-green-500 mx-auto" />
                      ) : feature.starter === '✗' ? (
                        <FontAwesomeIcon icon={faTimes} className="text-gray-400 mx-auto" />
                      ) : (
                        feature.starter
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-700 dark:text-gray-300">
                      {feature.business === '✓' ? (
                        <FontAwesomeIcon icon={faCheck} className="text-green-500 mx-auto" />
                      ) : feature.business === '✗' ? (
                        <FontAwesomeIcon icon={faTimes} className="text-gray-400 mx-auto" />
                      ) : (
                        feature.business
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-700 dark:text-gray-300">
                      {feature.businessAI === '✓' ? (
                        <FontAwesomeIcon icon={faCheck} className="text-green-500 mx-auto" />
                      ) : feature.businessAI === '✗' ? (
                        <FontAwesomeIcon icon={faTimes} className="text-gray-400 mx-auto" />
                      ) : (
                        feature.businessAI
                      )}
                    </td>
                    <td className="py-4 px-4 text-center text-gray-700 dark:text-gray-300">
                      {feature.enterprise === '✓' ? (
                        <FontAwesomeIcon icon={faCheck} className="text-green-500 mx-auto" />
                      ) : feature.enterprise === '✗' ? (
                        <FontAwesomeIcon icon={faTimes} className="text-gray-400 mx-auto" />
                      ) : (
                        feature.enterprise
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-center">
            <Link to="/pricing" className="text-black dark:text-white font-medium hover:underline inline-flex items-center space-x-2">
              <span>See all features</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-black dark:text-white mb-12">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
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

        {/* CTA Section */}
        <div className="text-center card bg-gray-50 dark:bg-gray-900">
          <h2 className="text-3xl font-bold text-black dark:text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start free, upgrade as you grow. No credit card required.
          </p>
          <div className="flex justify-center space-x-4">
            {!isAuthenticated && (
              <>
                <Link to="/signup" className="btn-primary text-lg px-8 py-4">
                  Try Loom for free
                </Link>
                <Link to="/enterprise" className="btn-secondary text-lg px-8 py-4">
                  Contact Sales
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-12 bg-gray-50 dark:bg-gray-900 mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2024 Loom Clone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;