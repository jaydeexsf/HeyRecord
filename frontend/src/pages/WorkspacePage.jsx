import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { generateDummyWorkspaces } from '../utils/dummyData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faPlus, faTrash, faEnvelope, faUser } from '@fortawesome/free-solid-svg-icons';

const WorkspacePage = () => {
  const { user } = useSelector((state) => state.auth);
  const [workspaces, setWorkspaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('member');

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const fetchWorkspaces = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/workspaces`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setWorkspaces(response.data.workspaces);
      }
    } catch (error) {
      // Use dummy data on failure
      setWorkspaces(generateDummyWorkspaces());
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (workspaceId) => {
    if (!newMemberEmail.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${API_URL}/workspaces/${workspaceId}/members`,
        { email: newMemberEmail, role: newMemberRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        toast.success('Member added successfully');
        setNewMemberEmail('');
        setShowAddMember(false);
        fetchWorkspaces();
      }
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Member added successfully (Demo mode)');
      setWorkspaces(prev => prev.map(ws => 
        ws._id === workspaceId
          ? {
              ...ws,
              members: [
                ...ws.members,
                {
                  _id: `user-${Date.now()}`,
                  name: newMemberEmail.split('@')[0],
                  email: newMemberEmail,
                  role: newMemberRole
                }
              ]
            }
          : ws
      ));
      setNewMemberEmail('');
      setShowAddMember(false);
    }
  };

  const handleRemoveMember = async (workspaceId, memberId) => {
    if (!window.confirm('Are you sure you want to remove this member?')) {
      return;
    }

    try {
      toast.success('Member removed successfully (Demo mode)');
      setWorkspaces(prev => prev.map(ws =>
        ws._id === workspaceId
          ? {
              ...ws,
              members: ws.members.filter(m => m._id !== memberId)
            }
          : ws
      ));
    } catch (error) {
      toast.error('Failed to remove member');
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
          <div className="container mx-auto max-w-6xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                  Workspaces
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your workspaces and team members
                </p>
              </div>
              <button className="btn-primary flex items-center space-x-2">
                <FontAwesomeIcon icon={faPlus} />
                <span>New Workspace</span>
              </button>
            </div>

            {workspaces.length === 0 ? (
              <div className="card text-center py-12">
                <FontAwesomeIcon icon={faUsers} className="text-6xl text-gray-400 dark:text-gray-600 mb-4" />
                <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                  No workspaces yet
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Create a workspace to start collaborating with your team
                </p>
                <button className="btn-primary">
                  Create Workspace
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {workspaces.map((workspace) => (
                  <div key={workspace._id} className="card">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-semibold text-black dark:text-white mb-2">
                          {workspace.name}
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Created {new Date(workspace.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => setShowAddMember(!showAddMember)}
                        className="btn-primary flex items-center space-x-2"
                      >
                        <FontAwesomeIcon icon={faPlus} />
                        <span>Add Member</span>
                      </button>
                    </div>

                    {showAddMember && (
                      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                        <h3 className="font-semibold text-black dark:text-white mb-4">
                          Add Team Member
                        </h3>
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
                              className="input-field"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Role
                            </label>
                            <select
                              value={newMemberRole}
                              onChange={(e) => setNewMemberRole(e.target.value)}
                              className="input-field"
                            >
                              <option value="member">Member</option>
                              <option value="admin">Admin</option>
                              <option value="owner">Owner</option>
                            </select>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleAddMember(workspace._id)}
                              className="btn-primary"
                            >
                              Add Member
                            </button>
                            <button
                              onClick={() => setShowAddMember(false)}
                              className="btn-outline"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="font-semibold text-black dark:text-white mb-4">
                        Members ({workspace.members?.length || 0})
                      </h3>
                      <div className="space-y-3">
                        {workspace.members?.map((member) => (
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
                                  onClick={() => handleRemoveMember(workspace._id, member._id)}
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

export default WorkspacePage;
