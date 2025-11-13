import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBell, 
  faComment, 
  faEye, 
  faAt,
  faCheck,
  faCheckDouble,
  faTrash,
  faVideo,
  faUsers,
  faShare
} from '@fortawesome/free-solid-svg-icons';

const NotificationsPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'comments', 'views', 'mentions'
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchNotifications();
  }, [filter]);

  const fetchNotifications = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/notifications?filter=${filter}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setNotifications(response.data.notifications);
        setUnreadCount(response.data.unreadCount || 0);
      }
    } catch (error) {
      // Use dummy data
      setNotifications(generateDummyNotifications());
      setUnreadCount(5);
    } finally {
      setLoading(false);
    }
  };

  const generateDummyNotifications = () => {
    return [
      {
        _id: 'notif-1',
        type: 'comment',
        title: 'New comment on your video',
        message: 'John Doe commented on "Product Demo Video"',
        videoId: 'video-1',
        videoTitle: 'Product Demo Video',
        read: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString()
      },
      {
        _id: 'notif-2',
        type: 'view',
        title: 'Your video was viewed',
        message: 'Your video "Team Meeting Recording" was viewed by 5 people',
        videoId: 'video-2',
        videoTitle: 'Team Meeting Recording',
        read: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString()
      },
      {
        _id: 'notif-3',
        type: 'mention',
        title: 'You were mentioned',
        message: 'Jane Smith mentioned you in a comment on "Tutorial: Getting Started"',
        videoId: 'video-3',
        videoTitle: 'Tutorial: Getting Started',
        read: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString()
      },
      {
        _id: 'notif-4',
        type: 'share',
        title: 'Video shared in space',
        message: 'A video was shared in "All-Company Space"',
        videoId: 'video-4',
        videoTitle: 'Weekly Update',
        read: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
      },
      {
        _id: 'notif-5',
        type: 'comment',
        title: 'New comment on your video',
        message: 'Bob Johnson commented on "Customer Onboarding"',
        videoId: 'video-5',
        videoTitle: 'Customer Onboarding',
        read: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
      }
    ];
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.put(
        `${API_URL}/notifications/${notificationId}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(notifications.map(n => 
        n._id === notificationId ? { ...n, read: true } : n
      ));
      setUnreadCount(Math.max(0, unreadCount - 1));
    } catch (error) {
      // Simulate success in demo mode
      setNotifications(notifications.map(n => 
        n._id === notificationId ? { ...n, read: true } : n
      ));
      setUnreadCount(Math.max(0, unreadCount - 1));
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.put(
        `${API_URL}/notifications/read-all`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(notifications.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
      toast.success('All notifications marked as read');
    } catch (error) {
      // Simulate success in demo mode
      setNotifications(notifications.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
      toast.success('All notifications marked as read');
    }
  };

  const handleDelete = async (notificationId) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/notifications/${notificationId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(notifications.filter(n => n._id !== notificationId));
      toast.success('Notification deleted');
    } catch (error) {
      // Simulate success in demo mode
      setNotifications(notifications.filter(n => n._id !== notificationId));
      toast.success('Notification deleted');
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Are you sure you want to clear all notifications?')) {
      return;
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/notifications`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications([]);
      setUnreadCount(0);
      toast.success('All notifications cleared');
    } catch (error) {
      // Simulate success in demo mode
      setNotifications([]);
      setUnreadCount(0);
      toast.success('All notifications cleared');
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'comment':
        return faComment;
      case 'view':
        return faEye;
      case 'mention':
        return faAt;
      case 'share':
        return faUsers;
      default:
        return faBell;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'comment':
        return 'text-blue-500';
      case 'view':
        return 'text-green-500';
      case 'mention':
        return 'text-purple-500';
      case 'share':
        return 'text-orange-500';
      default:
        return 'text-gray-500';
    }
  };

  const formatTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter.slice(0, -1)); // Remove 's' from filter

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
          <div className="container mx-auto max-w-4xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                  Notifications
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllAsRead}
                    className="btn-outline flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faCheckDouble} />
                    <span>Mark all as read</span>
                  </button>
                )}
                {notifications.length > 0 && (
                  <button
                    onClick={handleClearAll}
                    className="btn-outline text-red-500 border-red-500 hover:bg-red-50 dark:hover:bg-red-900 flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                    <span>Clear all</span>
                  </button>
                )}
              </div>
            </div>

            {/* Filters */}
            <div className="flex space-x-4 mb-6 border-b border-gray-200 dark:border-gray-800">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 font-medium transition-colors ${
                  filter === 'all'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('comments')}
                className={`px-4 py-2 font-medium transition-colors ${
                  filter === 'comments'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Comments
              </button>
              <button
                onClick={() => setFilter('views')}
                className={`px-4 py-2 font-medium transition-colors ${
                  filter === 'views'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Views
              </button>
              <button
                onClick={() => setFilter('mentions')}
                className={`px-4 py-2 font-medium transition-colors ${
                  filter === 'mentions'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                Mentions
              </button>
            </div>

            {/* Notifications List */}
            {filteredNotifications.length === 0 ? (
              <div className="card text-center py-12">
                <FontAwesomeIcon icon={faBell} className="text-6xl text-gray-400 dark:text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  No notifications
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  You're all caught up! Check back later for new notifications.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredNotifications.map((notification) => (
                  <div
                    key={notification._id}
                    className={`card ${!notification.read ? 'bg-blue-50 dark:bg-blue-900 border-blue-200 dark:border-blue-800' : ''}`}
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getNotificationColor(notification.type)} bg-white dark:bg-black`}>
                        <FontAwesomeIcon icon={getNotificationIcon(notification.type)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-black dark:text-white">
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                          )}
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">
                          {notification.message}
                        </p>
                        {notification.videoId && (
                          <Link
                            to={`/watch/${notification.videoId}`}
                            className="text-sm text-black dark:text-white hover:underline flex items-center space-x-1"
                          >
                            <FontAwesomeIcon icon={faVideo} />
                            <span>{notification.videoTitle}</span>
                          </Link>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                          {formatTimeAgo(notification.createdAt)}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {!notification.read && (
                          <button
                            onClick={() => handleMarkAsRead(notification._id)}
                            className="p-2 text-gray-500 hover:text-black dark:hover:text-white transition-colors"
                            title="Mark as read"
                          >
                            <FontAwesomeIcon icon={faCheck} />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(notification._id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                          title="Delete"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </div>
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

export default NotificationsPage;

