import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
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
  faBars,
  faFolder,
  faTag,
  faFilter,
  faStar,
  faFolderOpen,
  faUsers
} from '@fortawesome/free-solid-svg-icons';
import { generateDummyVideos } from '../utils/dummyData';

const LibraryPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { myVideos, isLoading } = useSelector((state) => state.videos);
  const { user } = useSelector((state) => state.auth);
  
  const [activeTab, setActiveTab] = useState('videos'); // 'videos', 'folders', 'spaces'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [videos, setVideos] = useState([]);
  const [folders, setFolders] = useState([]);
  const [spaces, setSpaces] = useState([]);
  const [tags, setTags] = useState([]);
  const [watchLater, setWatchLater] = useState([]);
  const [starred, setStarred] = useState([]);

  useEffect(() => {
    const filter = searchParams.get('filter');
    if (filter === 'watch-later') {
      setActiveTab('videos');
      fetchWatchLater();
    } else if (filter === 'trending') {
      setActiveTab('videos');
      fetchTrending();
    } else if (filter === 'shared') {
      setActiveTab('videos');
      fetchShared();
    } else {
      dispatch(fetchMyVideos());
      fetchFolders();
      fetchSpaces();
      fetchTags();
      fetchWatchLater();
      fetchStarred();
    }
  }, [dispatch, searchParams]);

  useEffect(() => {
    if (myVideos && myVideos.length > 0) {
      setVideos(myVideos);
    }
  }, [myVideos]);

  const fetchFolders = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/folders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setFolders(response.data.folders);
      }
    } catch (error) {
      // Use dummy data
      setFolders([
        { _id: 'folder-1', name: 'My Folder 1', videoCount: 5, createdAt: new Date().toISOString() },
        { _id: 'folder-2', name: 'My Folder 2', videoCount: 3, createdAt: new Date().toISOString() }
      ]);
    }
  };

  const fetchSpaces = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/spaces`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setSpaces(response.data.spaces);
      }
    } catch (error) {
      // Use dummy data
      setSpaces([
        { _id: 'space-1', name: 'All-Company Space', memberCount: 50, videoCount: 25, createdAt: new Date().toISOString() },
        { _id: 'space-2', name: 'Design Team', memberCount: 10, videoCount: 12, createdAt: new Date().toISOString() }
      ]);
    }
  };

  const fetchTags = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/tags`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setTags(response.data.tags);
      }
    } catch (error) {
      // Use dummy data
      setTags(['tutorial', 'demo', 'meeting', 'training', 'product']);
    }
  };

  const fetchWatchLater = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/watch-later`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setWatchLater(response.data.videos);
      }
    } catch (error) {
      // Use dummy data
      setWatchLater(generateDummyVideos(3));
    }
  };

  const fetchStarred = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/starred`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setStarred(response.data.videos);
      }
    } catch (error) {
      // Use dummy data
      setStarred(generateDummyVideos(2));
    }
  };

  const fetchTrending = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/trending`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setVideos(response.data.videos);
      }
    } catch (error) {
      setVideos(generateDummyVideos(10));
    }
  };

  const fetchShared = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/videos/shared`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setVideos(response.data.videos);
      }
    } catch (error) {
      setVideos(generateDummyVideos(10));
    }
  };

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

  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (video.description && video.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         (video.transcript && video.transcript.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesTag = !selectedTag || (video.tags && video.tags.includes(selectedTag));
    return matchesSearch && matchesTag;
  });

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
                  Library
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your videos, folders, and spaces
                </p>
              </div>
              
              <Link to="/record" className="btn-primary flex items-center space-x-2">
                <FontAwesomeIcon icon={faPlus} />
                <span>New Recording</span>
              </Link>
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 mb-6 border-b border-gray-200 dark:border-gray-800">
              <button
                onClick={() => setActiveTab('videos')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'videos'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faVideo} className="mr-2" />
                Videos
              </button>
              <button
                onClick={() => setActiveTab('folders')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'folders'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faFolder} className="mr-2" />
                Folders
              </button>
              <button
                onClick={() => setActiveTab('spaces')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'spaces'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faUsers} className="mr-2" />
                Spaces
              </button>
            </div>

            {/* Search and Filters */}
            {activeTab === 'videos' && (
              <div className="mb-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 flex-1 max-w-md">
                    <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search videos by name, tag, or transcript..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="input-field flex-1"
                    />
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <FontAwesomeIcon icon={faFilter} className="text-gray-400" />
                    <select
                      value={selectedTag}
                      onChange={(e) => setSelectedTag(e.target.value)}
                      className="input-field"
                    >
                      <option value="">All Tags</option>
                      {tags.map((tag) => (
                        <option key={tag} value={tag}>{tag}</option>
                      ))}
                    </select>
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

                {/* Quick Filters */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => {
                      setVideos(watchLater);
                      setSearchQuery('');
                      setSelectedTag('');
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                  >
                    <FontAwesomeIcon icon={faClock} />
                    <span>Watch Later</span>
                  </button>
                  <button
                    onClick={() => {
                      setVideos(starred);
                      setSearchQuery('');
                      setSelectedTag('');
                    }}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                  >
                    <FontAwesomeIcon icon={faStar} />
                    <span>Starred</span>
                  </button>
                </div>
              </div>
            )}

            {/* Videos Tab */}
            {activeTab === 'videos' && (
              <>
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
                        
                        {video.tags && video.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-2">
                            {video.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                onClick={() => setSelectedTag(tag)}
                                className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800"
                              >
                                <FontAwesomeIcon icon={faTag} className="mr-1" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        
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
                          {video.tags && video.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-2">
                              {video.tags.map((tag) => (
                                <span
                                  key={tag}
                                  onClick={() => setSelectedTag(tag)}
                                  className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-800"
                                >
                                  <FontAwesomeIcon icon={faTag} className="mr-1" />
                                  {tag}
                                </span>
                              ))}
                            </div>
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
              </>
            )}

            {/* Folders Tab */}
            {activeTab === 'folders' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <Link to="/library?folder=new" className="card hover:shadow-lg transition-shadow group border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center min-h-[200px]">
                  <FontAwesomeIcon icon={faPlus} className="text-4xl text-gray-400 dark:text-gray-600 mb-4" />
                  <span className="text-gray-600 dark:text-gray-400 font-medium">Create Folder</span>
                </Link>
                {folders.map((folder) => (
                  <Link key={folder._id} to={`/library?folder=${folder._id}`} className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center justify-center mb-4">
                      <FontAwesomeIcon icon={faFolderOpen} className="text-6xl text-gray-400 dark:text-gray-600" />
                    </div>
                    <h3 className="font-semibold text-black dark:text-white mb-2">
                      {folder.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {folder.videoCount || 0} videos
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                      Created {new Date(folder.createdAt).toLocaleDateString()}
                    </p>
                  </Link>
                ))}
              </div>
            )}

            {/* Spaces Tab */}
            {activeTab === 'spaces' && (
              <div className="space-y-6">
                {spaces.map((space) => (
                  <Link key={space._id} to={`/spaces/${space._id}`} className="card hover:shadow-lg transition-shadow group">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                          <FontAwesomeIcon icon={faUsers} className="text-xl" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-black dark:text-white mb-1">
                            {space.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {space.memberCount || 0} members • {space.videoCount || 0} videos
                          </p>
                        </div>
                      </div>
                      <FontAwesomeIcon icon={faFolderOpen} className="text-2xl text-gray-400 dark:text-gray-600" />
                    </div>
                  </Link>
                ))}
                <Link to="/spaces/new" className="card hover:shadow-lg transition-shadow group border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center min-h-[150px]">
                  <FontAwesomeIcon icon={faPlus} className="text-4xl text-gray-400 dark:text-gray-600 mb-4" />
                  <span className="text-gray-600 dark:text-gray-400 font-medium">Create New Space</span>
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default LibraryPage;

