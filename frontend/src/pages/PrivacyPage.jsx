import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode } from '../store/slices/themeSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVideo, faMoon, faSun, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

const PrivacyPage = () => {
  const dispatch = useDispatch();
  const { isDarkMode } = useSelector((state) => state.theme);
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <header className="border-b border-gray-200 dark:border-gray-800 px-4 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <FontAwesomeIcon icon={faVideo} className="text-2xl text-black dark:text-white" />
            <span className="text-2xl font-bold text-black dark:text-white">Loom Clone</span>
          </Link>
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
              <Link to="/login" className="btn-primary">
                Get Started
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-8"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back to Home</span>
        </Link>

        <h1 className="text-4xl font-bold text-black dark:text-white mb-6">
          Privacy Policy
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            1. Information We Collect
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            We collect information you provide directly to us, such as when you create an account, 
            upload videos, or contact us for support. This includes your name, email address, and 
            any content you upload.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            2. How We Use Your Information
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            We use the information we collect to provide, maintain, and improve our services, 
            process transactions, send you technical notices and support messages, and respond 
            to your comments and questions.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            3. Information Sharing
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            We do not sell, trade, or rent your personal information to third parties. We may share 
            your information only in the circumstances described in this policy, such as with your 
            consent or to comply with legal obligations.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            4. Data Security
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            We take reasonable measures to help protect your personal information from loss, theft, 
            misuse, and unauthorized access, disclosure, alteration, and destruction.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            5. Your Rights
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            You have the right to access, update, or delete your personal information at any time. 
            You can do this through your account settings or by contacting us.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            6. Contact Us
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            If you have any questions about this Privacy Policy, please contact us at{' '}
            <a href="mailto:privacy@loomclone.com" className="text-black dark:text-white underline">
              privacy@loomclone.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
