import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode } from '../store/slices/themeSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVideo, faMoon, faSun, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

const TermsPage = () => {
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
          Terms of Service
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            1. Acceptance of Terms
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            By accessing and using Loom Clone, you accept and agree to be bound by the terms and 
            provision of this agreement.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            2. Use License
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Permission is granted to temporarily use Loom Clone for personal, non-commercial 
            transitory viewing only. This is the grant of a license, not a transfer of title, and 
            under this license you may not modify or copy the materials.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            3. User Accounts
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            You are responsible for maintaining the confidentiality of your account and password. 
            You agree to accept responsibility for all activities that occur under your account.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            4. Content
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            You retain ownership of all content you upload to Loom Clone. By uploading content, 
            you grant us a license to store, display, and distribute your content through our platform.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            5. Privacy
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Your privacy is important to us. Please review our Privacy Policy to understand how we 
            collect, use, and protect your information.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            6. Limitation of Liability
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            In no event shall Loom Clone or its suppliers be liable for any damages arising out of 
            the use or inability to use the materials on Loom Clone's website.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
