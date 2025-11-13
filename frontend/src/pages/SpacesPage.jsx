import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faPlus, 
  faTrash, 
  faEnvelope, 
  faUser,
  faVideo,
  faFolder,
  faSettings,
  faSearch,
  faTag,
  faEye,
  faClock
} from '@fortawesome/free-solid-svg-icons';
import { generateDummyVideos, generateDummyWorkspaces } from '../utils/dummyData';

const SpacesPage = () => {
  const { user } = useSelector((state) => state.auth);
  const { spaceId } = useParams();
  const navigate = useNavigate();
  
  const [spaces, setSpaces] = useState([]);
  const [currentSpace, setCurrentSpace] = useState(null);
  const [spaceVideos, setSpaceVideos] = useState([]);
  const [spaceFolders, setSpaceFolders] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('member');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  useEffect(() => {
    if (spaceId) {
      fetchSpaceDetails(spaceId);
    } else {
      fetchSpaces();
    }
  }, [spaceId]);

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
      setSpaces(generateDummyWorkspaces());
    } finally {
      setLoading(false);
    }
  };

  const fetchSpaceDetails = async (id) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/spaces/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setCurrentSpace(response.data.space);
        setSpaceVideos(response.data.space.videos || []);
        setSpaceFolders(response.data.space.folders || []);
        setMembers(response.data.space.members || []);
      }
    } catch (error) {
      // Use dummy data
      const dummySpaces = generateDummyWorkspaces();
      const space = dummySpaces.find(s => s._id === id) || dummySpaces[0];
      setCurrentSpace(space);
      setSpaceVideos(generateDummyVideos(10));
      setSpaceFolders([
        { _id: 'folder-1', name: 'Folder 1', videoCount: 5 },
        { _id: 'folder-2', name: 'Folder 2', videoCount: 3 }
      ]);
      setMembers(space.members || []);
    } finally {
      setLoading(false);
    }
  };

  const handleInviteMember = async () => {
    if (!newMemberEmail.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_URL}/spaces/${spaceId}/members`,
        { email: newMemberEmail, role: newMemberRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        toast.success('Member invited successfully');
        setNewMemberEmail('');
        setNewMemberRole('member');
        setShowInviteModal(false);
        fetchSpaceDetails(spaceId);
      }
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Member invited successfully (Demo mode)');
      setMembers([...members, {
        _id: `user-${Date.now()}`,
        name: newMemberEmail.split('@')[0],
        email: newMemberEmail,
        role: newMemberRole
      }]);
      setNewMemberEmail('');
      setNewMemberRole('member');
      setShowInviteModal(false);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Are you sure you want to remove this member?')) {
      return;
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/spaces/${spaceId}/members/${memberId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Member removed successfully');
      fetchSpaceDetails(spaceId);
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Member removed successfully (Demo mode)');
      setMembers(members.filter(m => m._id !== memberId));
    }
  };

  const handleShareVideo = async (videoId) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.post(
        `${API_URL}/spaces/${spaceId}/videos`,
        { videoId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Video shared to space successfully');
      fetchSpaceDetails(spaceId);
    } catch (error) {
      toast.error('Failed to share video');
    }
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredVideos = spaceVideos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (video.description && video.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesTag = !selectedTag || (video.tags && video.tags.includes(selectedTag));
    return matchesSearch && matchesTag;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="loader"></div>
      </div>
    );
  }

  // If viewing a specific space
  if (spaceId && currentSpace) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex flex-col">
        <Header />
        
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          
          <main className="flex-1 overflow-y-auto p-6">
            <div className="container mx-auto max-w-6xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <button
                    onClick={() => navigate('/spaces')}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-2"
                  >
                    ← Back to Spaces
                  </button>
                  <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                    {currentSpace.name}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">
                    {members.length} members • {spaceVideos.length} videos
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setShowInviteModal(true)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faPlus} />
                    <span>Invite Member</span>
                  </button>
                  <Link
                    to={`/workspace/settings?space=${spaceId}`}
                    className="btn-outline flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faSettings} />
                    <span>Settings</span>
                  </Link>
                </div>
              </div>

              {/* Search and Filters */}
              <div className="mb-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 flex-1 max-w-md">
                    <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search videos in this space..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="input-field flex-1"
                    />
                  </div>
                  <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="input-field"
                  >
                    <option value="">All Tags</option>
                    <option value="tutorial">Tutorial</option>
                    <option value="demo">Demo</option>
                    <option value="meeting">Meeting</option>
                  </select>
                </div>
              </div>

              {/* Members Section */}
              <div className="card mb-6">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                  Members ({members.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {members.map((member) => (
                    <div
                      key={member._id}
                      className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-semibold">
                          {member.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div>
                          <p className="font-medium text-black dark:text-white">
                            {member.name}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {member.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="px-3 py-1 text-sm font-medium bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 capitalize">
                          {member.role}
                        </span>
                        {member.role !== 'owner' && (
                          <button
                            onClick={() => handleRemoveMember(member._id)}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Videos Section */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                  Videos ({filteredVideos.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredVideos.map((video) => (
                    <Link key={video._id} to={`/watch/${video._id}`} className="card group">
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
                      <h3 className="font-semibold text-black dark:text-white mb-2 line-clamp-2">
                        {video.title}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon icon={faEye} />
                          <span>{video.views || 0} views</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <FontAwesomeIcon icon={faClock} />
                          <span>{new Date(video.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Folders Section */}
              {spaceFolders.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                    Folders ({spaceFolders.length})
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {spaceFolders.map((folder) => (
                      <Link key={folder._id} to={`/library?folder=${folder._id}`} className="card hover:shadow-lg transition-shadow group">
                        <div className="flex items-center justify-center mb-4">
                          <FontAwesomeIcon icon={faFolder} className="text-6xl text-gray-400 dark:text-gray-600" />
                        </div>
                        <h3 className="font-semibold text-black dark:text-white mb-2">
                          {folder.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {folder.videoCount || 0} videos
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Invite Modal */}
              {showInviteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-white dark:bg-black p-6 rounded-lg max-w-md w-full mx-4">
                    <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                      Invite Member
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          value={newMemberEmail}
                          onChange={(e) => setNewMemberEmail(e.target.value)}
                          placeholder="member@example.com"
                          className="input-field w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Role
                        </label>
                        <select
                          value={newMemberRole}
                          onChange={(e) => setNewMemberRole(e.target.value)}
                          className="input-field w-full"
                        >
                          <option value="member">Member</option>
                          <option value="admin">Admin</option>
                          <option value="creator">Creator</option>
                          <option value="viewer">Viewer</option>
                        </select>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={handleInviteMember}
                          className="btn-primary flex-1"
                        >
                          Invite
                        </button>
                        <button
                          onClick={() => setShowInviteModal(false)}
                          className="btn-outline flex-1"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Spaces list view
  return (
    <div className="min-h-screen bg-white dark:bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                  Spaces
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Team spaces and shared folders
                </p>
              </div>
              <Link to="/spaces/new" className="btn-primary flex items-center space-x-2">
                <FontAwesomeIcon icon={faPlus} />
                <span>Create Space</span>
              </Link>
            </div>

            {spaces.length === 0 ? (
              <div className="card text-center py-12">
                <FontAwesomeIcon icon={faUsers} className="text-6xl text-gray-400 dark:text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  No spaces yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Create a space to start collaborating with your team
                </p>
                <Link to="/spaces/new" className="btn-primary">
                  Create Space
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {spaces.map((space) => (
                  <Link
                    key={space._id}
                    to={`/spaces/${space._id}`}
                    className="card hover:shadow-lg transition-shadow group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center">
                          <FontAwesomeIcon icon={faUsers} className="text-xl" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-semibold text-black dark:text-white mb-2">
                            {space.name}
                          </h2>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {space.members?.length || 0} members • Created {new Date(space.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <FontAwesomeIcon icon={faFolder} className="text-2xl text-gray-400 dark:text-gray-600" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default SpacesPage;

