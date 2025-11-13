import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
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
  faSearch,
  faCrown,
  faUserShield,
  faUserCircle,
  faCheckCircle,
  faClock,
  faEye
} from '@fortawesome/free-solid-svg-icons';

const MembersPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('member');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all'); // 'all', 'admin', 'creator', 'viewer', 'member'
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'active', 'invited'
  const [seatUsage, setSeatUsage] = useState({ used: 0, total: 0 });

  useEffect(() => {
    fetchMembers();
    fetchSeatUsage();
  }, []);

  const fetchMembers = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/workspaces/members`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setMembers(response.data.members);
      }
    } catch (error) {
      // Use dummy data
      setMembers(generateDummyMembers());
    } finally {
      setLoading(false);
    }
  };

  const fetchSeatUsage = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/workspaces/seat-usage`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setSeatUsage(response.data.usage);
      }
    } catch (error) {
      // Use dummy data
      setSeatUsage({ used: 15, total: 20 });
    }
  };

  const generateDummyMembers = () => {
    return [
      {
        _id: 'user-1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'admin',
        status: 'active',
        lastActive: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        invitedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        _id: 'user-2',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'creator',
        status: 'active',
        lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        invitedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        _id: 'user-3',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        role: 'viewer',
        status: 'active',
        lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        invitedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        _id: 'user-4',
        name: 'Alice Williams',
        email: 'alice@example.com',
        role: 'member',
        status: 'invited',
        lastActive: null,
        invitedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        _id: 'user-5',
        name: 'Charlie Brown',
        email: 'charlie@example.com',
        role: 'creator',
        status: 'active',
        lastActive: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        invitedAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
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
        `${API_URL}/workspaces/members`,
        { email: newMemberEmail, role: newMemberRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        toast.success('Member invited successfully');
        setNewMemberEmail('');
        setNewMemberRole('member');
        setShowInviteModal(false);
        fetchMembers();
        fetchSeatUsage();
      }
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Member invited successfully (Demo mode)');
      setMembers([...members, {
        _id: `user-${Date.now()}`,
        name: newMemberEmail.split('@')[0],
        email: newMemberEmail,
        role: newMemberRole,
        status: 'invited',
        lastActive: null,
        invitedAt: new Date().toISOString()
      }]);
      setSeatUsage({ ...seatUsage, used: seatUsage.used + 1 });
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
      await axios.delete(`${API_URL}/workspaces/members/${memberId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Member removed successfully');
      fetchMembers();
      fetchSeatUsage();
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Member removed successfully (Demo mode)');
      setMembers(members.filter(m => m._id !== memberId));
      setSeatUsage({ ...seatUsage, used: Math.max(0, seatUsage.used - 1) });
    }
  };

  const handleChangeRole = async (memberId, newRole) => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      await axios.put(
        `${API_URL}/workspaces/members/${memberId}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Role updated successfully');
      fetchMembers();
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Role updated successfully (Demo mode)');
      setMembers(members.map(m => 
        m._id === memberId ? { ...m, role: newRole } : m
      ));
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin':
        return faUserShield;
      case 'creator':
        return faUserCircle;
      case 'viewer':
        return faEye;
      default:
        return faUser;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'text-purple-500';
      case 'creator':
        return 'text-blue-500';
      case 'viewer':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  const formatTimeAgo = (date) => {
    if (!date) return 'Never';
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  const filteredMembers = members.filter((member) => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || member.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || member.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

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
          <div className="container mx-auto max-w-6xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                  Workspace Members
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage workspace members and roles
                </p>
              </div>
              <button
                onClick={() => setShowInviteModal(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <FontAwesomeIcon icon={faPlus} />
                <span>Invite Member</span>
              </button>
            </div>

            {/* Seat Usage */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                Seat Usage
              </h2>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 dark:text-gray-400">
                  {seatUsage.used} of {seatUsage.total} seats used
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  {Math.round((seatUsage.used / seatUsage.total) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
                <div
                  className="bg-black dark:bg-white h-2 rounded-full transition-all"
                  style={{ width: `${(seatUsage.used / seatUsage.total) * 100}%` }}
                />
              </div>
            </div>

            {/* Filters */}
            <div className="mb-6 space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 flex-1 max-w-md">
                  <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search members by name or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-field flex-1"
                  />
                </div>
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Admin</option>
                  <option value="creator">Creator</option>
                  <option value="viewer">Viewer</option>
                  <option value="member">Member</option>
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="invited">Invited</option>
                </select>
              </div>
            </div>

            {/* Members List */}
            <div className="card">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-800">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Member</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Role</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Last Active</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center py-8 text-gray-600 dark:text-gray-400">
                          No members found
                        </td>
                      </tr>
                    ) : (
                      filteredMembers.map((member) => (
                        <tr key={member._id} className="border-b border-gray-200 dark:border-gray-800">
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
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
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <FontAwesomeIcon icon={getRoleIcon(member.role)} className={getRoleColor(member.role)} />
                              <select
                                value={member.role}
                                onChange={(e) => handleChangeRole(member._id, e.target.value)}
                                className="text-sm border border-gray-300 dark:border-gray-700 rounded px-2 py-1 bg-white dark:bg-black text-black dark:text-white"
                              >
                                <option value="admin">Admin</option>
                                <option value="creator">Creator</option>
                                <option value="viewer">Viewer</option>
                                <option value="member">Member</option>
                              </select>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded ${
                              member.status === 'active'
                                ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                                : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                            }`}>
                              {member.status === 'active' ? (
                                <span className="flex items-center space-x-1">
                                  <FontAwesomeIcon icon={faCheckCircle} />
                                  <span>Active</span>
                                </span>
                              ) : (
                                <span className="flex items-center space-x-1">
                                  <FontAwesomeIcon icon={faClock} />
                                  <span>Invited</span>
                                </span>
                              )}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                            {formatTimeAgo(member.lastActive)}
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleRemoveMember(member._id)}
                              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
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
};

export default MembersPage;

