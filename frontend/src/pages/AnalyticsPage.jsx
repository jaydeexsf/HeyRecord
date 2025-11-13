import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { generateDummyAnalytics } from '../utils/dummyData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faVideo, faClock, faChartLine, faGlobe, faDesktop, faMobile } from '@fortawesome/free-solid-svg-icons';

const AnalyticsPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/analytics/overview`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setAnalytics(response.data.analytics);
      }
    } catch (error) {
      // Use dummy data on failure
      setAnalytics(generateDummyAnalytics());
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="loader"></div>
      </div>
    );
  }

  if (!analytics) {
    return null;
  }

  // Calculate max views for chart scaling
  const maxViews = Math.max(...analytics.viewsOverTime.map(v => v.views));

  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                Analytics & Insights
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Track your video performance and engagement metrics
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faEye} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Views</h3>
                <p className="text-3xl font-bold text-black dark:text-white">{analytics.totalViews.toLocaleString()}</p>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faVideo} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Videos</h3>
                <p className="text-3xl font-bold text-black dark:text-white">{analytics.totalVideos}</p>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faClock} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Watch Time</h3>
                <p className="text-3xl font-bold text-black dark:text-white">
                  {Math.floor(analytics.averageWatchTime / 60)}m
                </p>
              </div>
              
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <FontAwesomeIcon icon={faChartLine} className="text-3xl text-black dark:text-white" />
                </div>
                <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Engagement Rate</h3>
                <p className="text-3xl font-bold text-black dark:text-white">{analytics.engagementRate}%</p>
              </div>
            </div>

            {/* Views Over Time Chart */}
            <div className="card mb-8">
              <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                Views Over Time
              </h2>
              <div className="h-64 flex items-end justify-between space-x-2">
                {analytics.viewsOverTime.map((data, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center">
                    <div
                      className="w-full bg-black dark:bg-white mb-2 transition-all hover:opacity-80"
                      style={{ height: `${(data.views / maxViews) * 100}%`, minHeight: '10px' }}
                      title={`${data.month}: ${data.views} views`}
                    />
                    <span className="text-xs text-gray-600 dark:text-gray-400">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Devices & Locations */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Devices */}
              <div className="card">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                  Devices
                </h2>
                <div className="space-y-4">
                  {analytics.devices.map((device, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {device.device === 'Desktop' && <FontAwesomeIcon icon={faDesktop} />}
                          {device.device === 'Mobile' && <FontAwesomeIcon icon={faMobile} />}
                          {device.device === 'Tablet' && <FontAwesomeIcon icon={faMobile} />}
                          <span className="text-gray-700 dark:text-gray-300">{device.device}</span>
                        </div>
                        <span className="font-semibold text-black dark:text-white">
                          {device.percentage}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-gray-800">
                        <div
                          className="h-full bg-black dark:bg-white"
                          style={{ width: `${device.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Locations */}
              <div className="card">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                  Top Locations
                </h2>
                <div className="space-y-4">
                  {analytics.locations.map((location, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <FontAwesomeIcon icon={faGlobe} />
                        <span className="text-gray-700 dark:text-gray-300">{location.country}</span>
                      </div>
                      <span className="font-semibold text-black dark:text-white">
                        {location.views.toLocaleString()} views
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Videos */}
            {analytics.topVideos && analytics.topVideos.length > 0 && (
              <div className="card">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                  Top Performing Videos
                </h2>
                <div className="space-y-4">
                  {analytics.topVideos.map((video, index) => (
                    <div key={video._id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-semibold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-medium text-black dark:text-white">{video.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {video.views || 0} views
                          </p>
                        </div>
                      </div>
                      <a
                        href={`/watch/${video._id}`}
                        className="btn-outline text-sm"
                      >
                        View
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AnalyticsPage;
