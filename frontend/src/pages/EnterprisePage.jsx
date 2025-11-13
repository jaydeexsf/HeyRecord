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
  faShieldAlt,
  faUsers,
  faChartLine,
  faCog,
  faHeadset,
  faLock,
  faDatabase,
  faEye,
  faPlug,
  faRocket,
  faBuilding
} from '@fortawesome/free-solid-svg-icons';

const EnterprisePage = () => {
  const dispatch = useDispatch();
  const { isDarkMode } = useSelector((state) => state.theme);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const securityFeatures = [
    {
      icon: faShieldAlt,
      title: 'SSO & SCIM',
      description: 'Single Sign-On (SSO) and SCIM provisioning for seamless user management and authentication.'
    },
    {
      icon: faLock,
      title: 'Advanced Security',
      description: 'Enterprise-grade security with encryption, audit logs, and data retention policies.'
    },
    {
      icon: faDatabase,
      title: 'Data Governance',
      description: 'Complete control over your data with custom retention policies and compliance features.'
    },
    {
      icon: faEye,
      title: 'Audit Logs',
      description: 'Comprehensive audit logs for all user actions, video access, and administrative changes.'
    }
  ];

  const adminFeatures = [
    {
      icon: faUsers,
      title: 'Unlimited Members',
      description: 'Add unlimited team members to your workspace with role-based access control.'
    },
    {
      icon: faChartLine,
      title: 'Advanced Visibility',
      description: 'Track video usage, engagement metrics, and team performance with detailed analytics.'
    },
    {
      icon: faCog,
      title: 'Admin Controls',
      description: 'Manage users, permissions, and workspace settings from a centralized admin panel.'
    },
    {
      icon: faPlug,
      title: 'Enterprise Integrations',
      description: 'Integrate with Salesforce, Slack, Microsoft Teams, and other enterprise tools.'
    }
  ];

  const enterpriseFeatures = [
    {
      icon: faRocket,
      title: 'Unlimited Recording',
      description: 'Record unlimited videos with unlimited length. No restrictions or limits.'
    },
    {
      icon: faHeadset,
      title: 'Dedicated Support',
      description: '24/7 priority support with dedicated account manager and custom onboarding.'
    },
    {
      icon: faBuilding,
      title: 'Custom Branding',
      description: 'White-label solution with custom branding, domains, and company-specific features.'
    },
    {
      icon: faUsers,
      title: 'Team Collaboration',
      description: 'Advanced collaboration features with workspaces, folders, and team management.'
    }
  ];

  const useCases = [
    {
      title: 'Replace Meetings with Async Video',
      description: 'Reduce meeting time by 40% by replacing unnecessary meetings with async video messages.',
      benefit: 'Save time and improve productivity'
    },
    {
      title: 'Scale Video Communication',
      description: 'Scale video communication across your entire organization with enterprise-grade infrastructure.',
      benefit: 'Reach more people, faster'
    },
    {
      title: 'Knowledge Management',
      description: 'Create a home for your company\'s videos. Build a knowledge base of training materials and documentation.',
      benefit: 'Centralized knowledge hub'
    }
  ];

  const integrations = [
    { name: 'Salesforce', icon: '💼' },
    { name: 'Slack', icon: '💬' },
    { name: 'Microsoft Teams', icon: '👥' },
    { name: 'Google Workspace', icon: '📧' },
    { name: 'Okta', icon: '🔐' },
    { name: 'Azure AD', icon: '☁️' }
  ];

  const faqs = [
    {
      question: 'What is included in the Enterprise plan?',
      answer: 'Enterprise plan includes unlimited recording, unlimited members, SSO & SCIM, advanced security, audit logs, custom branding, dedicated support, and enterprise integrations.'
    },
    {
      question: 'How much does Enterprise plan cost?',
      answer: 'Enterprise plan has custom pricing based on your organization\'s needs. Contact our sales team for a personalized quote.'
    },
    {
      question: 'What security features are included?',
      answer: 'Enterprise plan includes SSO & SCIM, advanced encryption, audit logs, data retention policies, and compliance features (SOC 2, GDPR, HIPAA).'
    },
    {
      question: 'Do you offer custom onboarding?',
      answer: 'Yes, Enterprise customers receive custom onboarding, dedicated account manager, and priority support to ensure successful implementation.'
    },
    {
      question: 'What integrations are available?',
      answer: 'Enterprise plan includes integrations with Salesforce, Slack, Microsoft Teams, Google Workspace, Okta, Azure AD, and many more enterprise tools.'
    },
    {
      question: 'Can I get a demo?',
      answer: 'Yes, contact our sales team to schedule a personalized demo of Enterprise features and see how Loom Clone can help your organization.'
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
            <Link to="/ai" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">AI Features</Link>
            <Link to="/enterprise" className="text-black dark:text-white font-medium">Enterprise</Link>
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

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-black dark:text-white mb-6">
          Companies work smarter with Loom Clone
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto">
          Loom Clone's enterprise-grade platform lets organizations securely communicate using async video.
        </p>
        <div className="flex justify-center space-x-4 mb-12">
          <Link to="#contact" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
            <span>Contact Sales</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
          <Link to="/pricing" className="btn-secondary text-lg px-8 py-4">
            See Pricing
          </Link>
        </div>
      </section>

      {/* Security & Admin Features */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            Advanced Security & Admin Capabilities
          </h2>
          
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-black dark:text-white mb-8 text-center">
              Security Features
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {securityFeatures.map((feature, index) => (
                <div key={index} className="card">
                  <FontAwesomeIcon icon={feature.icon} className="text-4xl text-black dark:text-white mb-4" />
                  <h4 className="text-xl font-semibold text-black dark:text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-black dark:text-white mb-8 text-center">
              Admin Features
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {adminFeatures.map((feature, index) => (
                <div key={index} className="card">
                  <FontAwesomeIcon icon={feature.icon} className="text-4xl text-black dark:text-white mb-4" />
                  <h4 className="text-xl font-semibold text-black dark:text-white mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            Enterprise Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {enterpriseFeatures.map((feature, index) => (
              <div key={index} className="card">
                <FontAwesomeIcon icon={feature.icon} className="text-4xl text-black dark:text-white mb-4" />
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

      {/* Use Cases */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            Enterprise Value Proposition
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {useCases.map((useCase, index) => (
              <div key={index} className="card">
                <h3 className="text-2xl font-semibold text-black dark:text-white mb-3">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {useCase.description}
                </p>
                <div className="flex items-center space-x-2 text-green-500 font-medium">
                  <FontAwesomeIcon icon={faCheck} />
                  <span>{useCase.benefit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-black dark:text-white mb-12">
            Enterprise Integrations
          </h2>
          <p className="text-center text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Connect with your existing enterprise tools and workflows
          </p>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
            {integrations.map((integration, index) => (
              <div key={index} className="card text-center">
                <div className="text-4xl mb-3">{integration.icon}</div>
                <p className="font-medium text-black dark:text-white">
                  {integration.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance & Security */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto card">
            <h2 className="text-3xl font-bold text-black dark:text-white mb-8 text-center">
              Compliance & Security
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <FontAwesomeIcon icon={faShieldAlt} className="text-3xl text-black dark:text-white mb-3" />
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                  SOC 2 Compliant
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  We maintain SOC 2 Type II certification for security and compliance.
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <FontAwesomeIcon icon={faLock} className="text-3xl text-black dark:text-white mb-3" />
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                  GDPR Compliant
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Full GDPR compliance with data protection and privacy controls.
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <FontAwesomeIcon icon={faDatabase} className="text-3xl text-black dark:text-white mb-3" />
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                  HIPAA Ready
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  HIPAA-ready infrastructure for healthcare organizations.
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <FontAwesomeIcon icon={faEye} className="text-3xl text-black dark:text-white mb-3" />
                <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                  Data Retention
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Custom data retention policies and automated data management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Contact */}
      <section id="contact" className="py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center card">
            <h2 className="text-3xl font-bold text-black dark:text-white mb-4">
              Enterprise Pricing
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Custom pricing based on your organization's needs. Contact our sales team for a personalized quote.
            </p>
            <div className="space-y-6 mb-8">
              <div className="p-6 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                  What's Included
                </h3>
                <ul className="space-y-2 text-left max-w-md mx-auto">
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                    Unlimited recording and members
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                    SSO & SCIM
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                    Advanced security and compliance
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                    Custom onboarding
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                    Dedicated account manager
                  </li>
                  <li className="flex items-center text-gray-700 dark:text-gray-300">
                    <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                    24/7 priority support
                  </li>
                </ul>
              </div>
            </div>
            <Link to="/signup" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
              <span>Contact Sales</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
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
            Ready to get started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Contact our sales team to learn how Loom Clone Enterprise can help your organization.
          </p>
          <Link to="/signup" className="btn-primary bg-white dark:bg-black text-black dark:text-white hover:opacity-90 text-lg px-8 py-4 inline-flex items-center space-x-2">
            <span>Contact Sales</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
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

export default EnterprisePage;
