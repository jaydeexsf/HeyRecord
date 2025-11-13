import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { fetchMyVideos, deleteVideo } from '../store/slices/videoSlice';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVideo, 
  faPlus, 
  faTrash, 
  faShare, 
  faClock, 
  faEye,
  faCopy,
  faSearch,
  faTh,
  faBars
} from '@fortawesome/free-solid-svg-icons';

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { myVideos, isLoading } = useSelector((state) => state.videos);
  const { user } = useSelector((state) => state.auth);
  
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    dispatch(fetchMyVideos());
  }, [dispatch]);

  const handleDelete = async (videoId) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      try {
        await dispatch(deleteVideo(videoId)).unwrap();
        toast.success('Video deleted successfully');
      } catch (error) {
        toast.error(error || 'Failed to delete video');
      }
    }
  };

  const handleCopyLink = (videoId) => {
    const link = `${window.location.origin}/watch/${videoId}`;
    navigator.clipboard.writeText(link);
    toast.success('Link copied to clipboard');
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredVideos = myVideos.filter((video) =>
    video.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="container mx-auto">
            {/* Header Section */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                  Hey, {user?.name || 'User'}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {new Date().toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              
              <Link to="/record" className="btn-primary flex items-center space-x-2">
                <FontAwesomeIcon icon={faPlus} />
                <span>New Recording</span>
              </Link>
            </div>

            {/* Search and View Toggle */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2 flex-1 max-w-md">
                <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Search videos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-field flex-1"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${
                    viewMode === 'grid'
                      ? 'bg-black dark:bg-white text-white dark:text-black'
                      : 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <FontAwesomeIcon icon={faTh} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${
                    viewMode === 'list'
                      ? 'bg-black dark:bg-white text-white dark:text-black'
                      : 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  <FontAwesomeIcon icon={faBars} />
                </button>
              </div>
            </div>

            {/* Videos Section */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="loader"></div>
              </div>
            ) : filteredVideos.length === 0 ? (
              <div className="text-center py-12">
                <FontAwesomeIcon 
                  icon={faVideo} 
                  className="text-6xl text-gray-400 dark:text-gray-600 mb-4" 
                />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  {searchQuery ? 'No videos found' : 'No videos yet'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchQuery
                    ? 'Try adjusting your search query'
                    : 'Start recording your first video to get started'}
                </p>
                {!searchQuery && (
                  <Link to="/record" className="btn-primary inline-flex items-center space-x-2">
                    <FontAwesomeIcon icon={faPlus} />
                    <span>Create Your First Video</span>
                  </Link>
                )}
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredVideos.map((video) => (
                  <div key={video._id} className="card group">
                    <Link to={`/watch/${video._id}`}>
                      <div className="relative aspect-video bg-gray-200 dark:bg-gray-800 mb-4 overflow-hidden">
                        {video.thumbnail ? (
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <FontAwesomeIcon 
                              icon={faVideo} 
                              className="text-4xl text-gray-400 dark:text-gray-600" 
                            />
                          </div>
                        )}
                        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1">
                          {formatDuration(video.duration)}
                        </div>
                      </div>
                    </Link>
                    
                    <h3 className="font-semibold text-black dark:text-white mb-2 line-clamp-2">
                      {video.title}
                    </h3>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-1">
                        <FontAwesomeIcon icon={faEye} />
                        <span>{video.views || 0} views</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FontAwesomeIcon icon={faClock} />
                        <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleCopyLink(video._id)}
                        className="flex-1 btn-outline text-sm py-2 flex items-center justify-center space-x-1"
                      >
                        <FontAwesomeIcon icon={faCopy} />
                        <span>Copy Link</span>
                      </button>
                      <button
                        onClick={() => handleDelete(video._id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredVideos.map((video) => (
                  <div key={video._id} className="card flex items-center space-x-4 group">
                    <Link to={`/watch/${video._id}`} className="flex-shrink-0">
                      <div className="relative w-32 aspect-video bg-gray-200 dark:bg-gray-800 overflow-hidden">
                        {video.thumbnail ? (
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <FontAwesomeIcon 
                              icon={faVideo} 
                              className="text-2xl text-gray-400 dark:text-gray-600" 
                            />
                          </div>
                        )}
                        <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1 py-0.5">
                          {formatDuration(video.duration)}
                        </div>
                      </div>
                    </Link>
                    
                    <div className="flex-1 min-w-0">
                      <Link to={`/watch/${video._id}`}>
                        <h3 className="font-semibold text-black dark:text-white mb-1 truncate">
                          {video.title}
                        </h3>
                      </Link>
                      {video.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                          {video.description}
                        </p>
                      )}
                      <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon icon={faEye} />
                          <span>{video.views || 0} views</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon icon={faClock} />
                          <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleCopyLink(video._id)}
                        className="btn-outline text-sm py-2 px-4 flex items-center space-x-1"
                      >
                        <FontAwesomeIcon icon={faCopy} />
                        <span>Copy Link</span>
                      </button>
                      <button
                        onClick={() => handleDelete(video._id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
