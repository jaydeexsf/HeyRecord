import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faVideo, 
  faEye, 
  faChartLine,
  faTrash
} from '@fortawesome/free-solid-svg-icons';

const AdminPage = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVideos: 0,
    totalViews: 0,
    activeUsers: 0
  });
  const [recentVideos, setRecentVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchAdminData();
    }
  }, [user]);

  const fetchAdminData = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      
      // Fetch all videos for stats
      const videosResponse = await axios.get(`${API_URL}/videos`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (videosResponse.data.success) {
        const videos = videosResponse.data.videos || [];
        const totalViews = videos.reduce((sum, video) => sum + (video.views || 0), 0);
        
        setStats({
          totalUsers: 0, // Would need a users endpoint
          totalVideos: videos.length,
          totalViews,
          activeUsers: 0 // Would need analytics
        });
        
        setRecentVideos(videos.slice(0, 10));
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!window.confirm('Are you sure you want to delete this video?')) {
      return;
    }
    
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      
      await axios.delete(`${API_URL}/videos/${videoId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Video deleted successfully');
      fetchAdminData();
    } catch (error) {
      toast.error('Failed to delete video');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="container mx-auto">
            <h1 className="text-3xl font-bold text-black dark:text-white mb-6">
              Admin Dashboard
            </h1>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faUsers} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Users</h3>
                <p className="text-3xl font-bold text-black dark:text-white">{stats.totalUsers}</p>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faVideo} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Videos</h3>
                <p className="text-3xl font-bold text-black dark:text-white">{stats.totalVideos}</p>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faEye} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Views</h3>
                <p className="text-3xl font-bold text-black dark:text-white">{stats.totalViews}</p>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faChartLine} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Users</h3>
                <p className="text-3xl font-bold text-black dark:text-white">{stats.activeUsers}</p>
              </div>
            </div>
            
            {/* Recent Videos */}
            <div className="card">
              <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                Recent Videos
              </h2>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-800">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Title</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Owner</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Views</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Created</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentVideos.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-8 text-gray-600 dark:text-gray-400">
                          No videos found
                        </td>
                      </tr>
                    ) : (
                      recentVideos.map((video) => (
                        <tr key={video._id} className="border-b border-gray-200 dark:border-gray-800">
                          <td className="py-3 px-4">
                            <a
                              href={`/watch/${video._id}`}
                              className="text-black dark:text-white hover:underline"
                            >
                              {video.title}
                            </a>
                          </td>
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                            {video.owner?.name || 'Unknown'}
                          </td>
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                            {video.views || 0}
                          </td>
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                            {new Date(video.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleDeleteVideo(video._id)}
                              className="text-red-500 hover:text-red-700 dark:hover:text-red-400"
                            >
                              <FontAwesomeIcon icon={faTrash} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminPage;
