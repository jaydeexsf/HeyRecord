import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { fetchMyVideos } from '../store/slices/videoSlice';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faVideo, 
  faPlus, 
  faUpload, 
  faFolder,
  faFire,
  faClock,
  faEye,
  faUsers,
  faTrendingUp,
  faStar
} from '@fortawesome/free-solid-svg-icons';
import { generateDummyVideos } from '../utils/dummyData';

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { myVideos, isLoading } = useSelector((state) => state.videos);
  
  const [recommendedVideos, setRecommendedVideos] = useState([]);
  const [trendingVideos, setTrendingVideos] = useState([]);
  const [watchLater, setWatchLater] = useState([]);
  const [recentVideos, setRecentVideos] = useState([]);
  const [sharedWithMe, setSharedWithMe] = useState([]);

  useEffect(() => {
    dispatch(fetchMyVideos());
    fetchHomeData();
  }, [dispatch]);

  const fetchHomeData = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      
      // Fetch recommended videos
      const recommendedResponse = await axios.get(`${API_URL}/videos/recommended`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (recommendedResponse.data.success) {
        setRecommendedVideos(recommendedResponse.data.videos);
      }
      
      // Fetch trending videos
      const trendingResponse = await axios.get(`${API_URL}/videos/trending`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (trendingResponse.data.success) {
        setTrendingVideos(trendingResponse.data.videos);
      }
      
      // Fetch watch later
      const watchLaterResponse = await axios.get(`${API_URL}/videos/watch-later`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (watchLaterResponse.data.success) {
        setWatchLater(watchLaterResponse.data.videos);
      }
      
      // Fetch shared with me
      const sharedResponse = await axios.get(`${API_URL}/videos/shared`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (sharedResponse.data.success) {
        setSharedWithMe(sharedResponse.data.videos);
      }
    } catch (error) {
      // Use dummy data on failure
      const dummyVideos = generateDummyVideos(5);
      setRecommendedVideos(dummyVideos);
      setTrendingVideos(dummyVideos);
      setWatchLater(dummyVideos.slice(0, 3));
      setSharedWithMe(dummyVideos.slice(0, 3));
    }
  };

  useEffect(() => {
    if (myVideos && myVideos.length > 0) {
      setRecentVideos(myVideos.slice(0, 5));
    }
  }, [myVideos]);

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const VideoCard = ({ video }) => (
    <Link to={`/watch/${video._id}`} className="card group hover:shadow-lg transition-shadow">
      <div className="relative aspect-video bg-gray-200 dark:bg-gray-800 mb-4 overflow-hidden">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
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
      <h3 className="font-semibold text-black dark:text-white mb-2 line-clamp-2">
        {video.title}
      </h3>
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center space-x-1">
          <FontAwesomeIcon icon={faEye} />
          <span>{video.views || 0} views</span>
        </div>
        <span>{new Date(video.createdAt).toLocaleDateString()}</span>
      </div>
    </Link>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="container mx-auto">
            {/* Header Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                Welcome back, {user?.name || 'User'}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Here's what's happening in your workspace
              </p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Link to="/record" className="card hover:shadow-lg transition-shadow group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={faPlus} className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black dark:text-white">Record New Video</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Start recording now</p>
                  </div>
                </div>
              </Link>
              
              <Link to="/library" className="card hover:shadow-lg transition-shadow group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={faUpload} className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black dark:text-white">Upload Video</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Upload existing video</p>
                  </div>
                </div>
              </Link>
              
              <Link to="/spaces" className="card hover:shadow-lg transition-shadow group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                    <FontAwesomeIcon icon={faFolder} className="text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-black dark:text-white">Create Space</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Organize your videos</p>
                  </div>
                </div>
              </Link>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Videos</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{myVideos?.length || 0}</p>
                  </div>
                  <FontAwesomeIcon icon={faVideo} className="text-2xl text-gray-400 dark:text-gray-600" />
                </div>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Views</p>
                    <p className="text-2xl font-bold text-black dark:text-white">
                      {myVideos?.reduce((sum, v) => sum + (v.views || 0), 0) || 0}
                    </p>
                  </div>
                  <FontAwesomeIcon icon={faEye} className="text-2xl text-gray-400 dark:text-gray-600" />
                </div>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Team Members</p>
                    <p className="text-2xl font-bold text-black dark:text-white">-</p>
                  </div>
                  <FontAwesomeIcon icon={faUsers} className="text-2xl text-gray-400 dark:text-gray-600" />
                </div>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Trending</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{trendingVideos.length}</p>
                  </div>
                  <FontAwesomeIcon icon={faTrendingUp} className="text-2xl text-gray-400 dark:text-gray-600" />
                </div>
              </div>
            </div>

            {/* Watch Later */}
            {watchLater.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-black dark:text-white flex items-center space-x-2">
                    <FontAwesomeIcon icon={faClock} />
                    <span>Watch Later</span>
                  </h2>
                  <Link to="/library?filter=watch-later" className="text-sm text-black dark:text-white hover:underline">
                    View all
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {watchLater.map((video) => (
                    <VideoCard key={video._id} video={video} />
                  ))}
                </div>
              </div>
            )}

            {/* Trending Videos */}
            {trendingVideos.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-black dark:text-white flex items-center space-x-2">
                    <FontAwesomeIcon icon={faFire} />
                    <span>Trending in Your Workspace</span>
                  </h2>
                  <Link to="/library?filter=trending" className="text-sm text-black dark:text-white hover:underline">
                    View all
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {trendingVideos.slice(0, 5).map((video) => (
                    <VideoCard key={video._id} video={video} />
                  ))}
                </div>
              </div>
            )}

            {/* Recommended Videos */}
            {recommendedVideos.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-black dark:text-white flex items-center space-x-2">
                    <FontAwesomeIcon icon={faStar} />
                    <span>Recommended for You</span>
                  </h2>
                  <Link to="/library?filter=recommended" className="text-sm text-black dark:text-white hover:underline">
                    View all
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {recommendedVideos.slice(0, 5).map((video) => (
                    <VideoCard key={video._id} video={video} />
                  ))}
                </div>
              </div>
            )}

            {/* Recent Videos */}
            {recentVideos.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-black dark:text-white">
                    Your Recent Videos
                  </h2>
                  <Link to="/library" className="text-sm text-black dark:text-white hover:underline">
                    View all
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {recentVideos.map((video) => (
                    <VideoCard key={video._id} video={video} />
                  ))}
                </div>
              </div>
            )}

            {/* Shared With Me */}
            {sharedWithMe.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-black dark:text-white">
                    Shared With Me
                  </h2>
                  <Link to="/library?filter=shared" className="text-sm text-black dark:text-white hover:underline">
                    View all
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  {sharedWithMe.map((video) => (
                    <VideoCard key={video._id} video={video} />
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && myVideos.length === 0 && recentVideos.length === 0 && (
              <div className="text-center py-12">
                <FontAwesomeIcon 
                  icon={faVideo} 
                  className="text-6xl text-gray-400 dark:text-gray-600 mb-4" 
                />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  Welcome to Loom!
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Start by recording your first video or uploading an existing one
                </p>
                <div className="flex justify-center space-x-4">
                  <Link to="/record" className="btn-primary">
                    <FontAwesomeIcon icon={faPlus} className="mr-2" />
                    Record Video
                  </Link>
                  <Link to="/library" className="btn-secondary">
                    <FontAwesomeIcon icon={faUpload} className="mr-2" />
                    Upload Video
                  </Link>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default HomePage;

