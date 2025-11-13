import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode } from '../store/slices/themeSlice';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faVideo, faMoon, faSun, faArrowLeft } from '@fortawesome/free-solid-svg-icons';

const AboutPage = () => {
  const dispatch = useDispatch();
  const { isDarkMode } = useSelector((state) => state.theme);
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header */}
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

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-8"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back to Home</span>
        </Link>

        <h1 className="text-4xl font-bold text-black dark:text-white mb-6">
          About Loom Clone
        </h1>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Loom Clone is a complete video recording and sharing platform built with modern web technologies. 
            Our mission is to make video communication accessible, easy, and powerful for everyone.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            Our Mission
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            We believe that video is the most effective way to communicate, teach, and collaborate. 
            Our platform empowers individuals and teams to create, share, and collaborate through video, 
            making communication more engaging and efficient.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            Features
          </h2>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-6 space-y-2">
            <li>High-quality screen and camera recording</li>
            <li>Easy video sharing with shareable links</li>
            <li>Team collaboration and comments</li>
            <li>Advanced analytics and insights</li>
            <li>Secure and private video storage</li>
            <li>Integration with popular tools</li>
          </ul>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            Technology
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Loom Clone is built with the MERN stack (MongoDB, Express.js, React, Node.js) and modern 
            web technologies. We use React for the frontend, Node.js and Express for the backend, 
            and MongoDB for data storage. The platform is designed to be scalable, secure, and user-friendly.
          </p>

          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 mt-8">
            Contact Us
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            Have questions or feedback? We'd love to hear from you. Contact us at{' '}
            <a href="mailto:support@loomclone.com" className="text-black dark:text-white underline">
              support@loomclone.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
