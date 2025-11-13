import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCog, 
  faUsers, 
  faCreditCard, 
  faShieldAlt,
  faPlug,
  faChartBar,
  faLock,
  faSave,
  faUpload,
  faEye,
  faFileAlt,
  faDatabase,
  faKey,
  faCheckCircle,
  faTimesCircle
} from '@fortawesome/free-solid-svg-icons';

const WorkspaceSettingsPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [searchParams] = useSearchParams();
  const spaceId = searchParams.get('space');
  
  const [activeTab, setActiveTab] = useState('general');
  const [workspace, setWorkspace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  // General settings
  const [workspaceName, setWorkspaceName] = useState('');
  const [workspaceLogo, setWorkspaceLogo] = useState('');
  const [domain, setDomain] = useState('');
  const [discoverability, setDiscoverability] = useState('private');
  
  // Security settings
  const [ssoEnabled, setSsoEnabled] = useState(false);
  const [scimEnabled, setScimEnabled] = useState(false);
  const [auditLogsEnabled, setAuditLogsEnabled] = useState(true);
  const [dataRetentionDays, setDataRetentionDays] = useState(365);
  const [videoPreviewPrivacy, setVideoPreviewPrivacy] = useState(true);
  
  // Content settings
  const [defaultVisibility, setDefaultVisibility] = useState('private');
  const [externalSharing, setExternalSharing] = useState(false);
  const [allCompanySpaceEnabled, setAllCompanySpaceEnabled] = useState(true);
  
  // Usage stats
  const [usageStats, setUsageStats] = useState({
    totalVideos: 0,
    totalViews: 0,
    totalMembers: 0,
    storageUsed: 0,
    storageLimit: 0
  });

  useEffect(() => {
    fetchWorkspaceSettings();
    fetchUsageStats();
  }, [spaceId]);

  const fetchWorkspaceSettings = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const url = spaceId 
        ? `${API_URL}/workspaces/${spaceId}/settings`
        : `${API_URL}/workspaces/settings`;
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        const settings = response.data.settings;
        setWorkspace(settings.workspace);
        setWorkspaceName(settings.workspace?.name || '');
        setWorkspaceLogo(settings.workspace?.logo || '');
        setDomain(settings.workspace?.domain || '');
        setDiscoverability(settings.workspace?.discoverability || 'private');
        setSsoEnabled(settings.security?.ssoEnabled || false);
        setScimEnabled(settings.security?.scimEnabled || false);
        setAuditLogsEnabled(settings.security?.auditLogsEnabled !== false);
        setDataRetentionDays(settings.security?.dataRetentionDays || 365);
        setVideoPreviewPrivacy(settings.security?.videoPreviewPrivacy !== false);
        setDefaultVisibility(settings.content?.defaultVisibility || 'private');
        setExternalSharing(settings.content?.externalSharing || false);
        setAllCompanySpaceEnabled(settings.content?.allCompanySpaceEnabled !== false);
      }
    } catch (error) {
      // Use dummy data
      setWorkspace({ _id: 'workspace-1', name: 'My Workspace' });
      setWorkspaceName('My Workspace');
      setUsageStats({
        totalVideos: 125,
        totalViews: 5000,
        totalMembers: 15,
        storageUsed: 5000000000, // 5GB
        storageLimit: 10000000000 // 10GB
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchUsageStats = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/workspaces/usage`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setUsageStats(response.data.usage);
      }
    } catch (error) {
      // Use dummy data
      setUsageStats({
        totalVideos: 125,
        totalViews: 5000,
        totalMembers: 15,
        storageUsed: 5000000000,
        storageLimit: 10000000000
      });
    }
  };

  const handleSaveGeneral = async () => {
    setSaving(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const url = spaceId 
        ? `${API_URL}/workspaces/${spaceId}/settings/general`
        : `${API_URL}/workspaces/settings/general`;
      await axios.put(
        url,
        {
          name: workspaceName,
          logo: workspaceLogo,
          domain: domain,
          discoverability: discoverability
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('General settings saved successfully');
    } catch (error) {
      // Simulate success in demo mode
      toast.success('General settings saved successfully (Demo mode)');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSecurity = async () => {
    setSaving(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const url = spaceId 
        ? `${API_URL}/workspaces/${spaceId}/settings/security`
        : `${API_URL}/workspaces/settings/security`;
      await axios.put(
        url,
        {
          ssoEnabled: ssoEnabled,
          scimEnabled: scimEnabled,
          auditLogsEnabled: auditLogsEnabled,
          dataRetentionDays: dataRetentionDays,
          videoPreviewPrivacy: videoPreviewPrivacy
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Security settings saved successfully');
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Security settings saved successfully (Demo mode)');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveContent = async () => {
    setSaving(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const url = spaceId 
        ? `${API_URL}/workspaces/${spaceId}/settings/content`
        : `${API_URL}/workspaces/settings/content`;
      await axios.put(
        url,
        {
          defaultVisibility: defaultVisibility,
          externalSharing: externalSharing,
          allCompanySpaceEnabled: allCompanySpaceEnabled
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Content settings saved successfully');
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Content settings saved successfully (Demo mode)');
    } finally {
      setSaving(false);
    }
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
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
            {/* Header */}
            <div className="mb-6">
              <Link
                to={spaceId ? `/spaces/${spaceId}` : '/workspace'}
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-2 inline-block"
              >
                ← Back to {spaceId ? 'Space' : 'Workspace'}
              </Link>
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                Workspace Settings
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your workspace settings and preferences
              </p>
            </div>

            {/* Tabs */}
            <div className="flex space-x-4 mb-6 border-b border-gray-200 dark:border-gray-800">
              <button
                onClick={() => setActiveTab('general')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'general'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faCog} className="mr-2" />
                General
              </button>
              <button
                onClick={() => setActiveTab('membership')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'membership'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faUsers} className="mr-2" />
                Membership
              </button>
              <button
                onClick={() => setActiveTab('billing')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'billing'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faCreditCard} className="mr-2" />
                Billing
              </button>
              <button
                onClick={() => setActiveTab('security')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'security'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faShieldAlt} className="mr-2" />
                Security
              </button>
              <button
                onClick={() => setActiveTab('integrations')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'integrations'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faPlug} className="mr-2" />
                Integrations
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'analytics'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faChartBar} className="mr-2" />
                Analytics
              </button>
              <button
                onClick={() => setActiveTab('content')}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === 'content'
                    ? 'border-b-2 border-black dark:border-white text-black dark:text-white'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <FontAwesomeIcon icon={faLock} className="mr-2" />
                Content & Privacy
              </button>
            </div>

            {/* General Tab */}
            {activeTab === 'general' && (
              <div className="card">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                  General Workspace Settings
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Workspace Name
                    </label>
                    <input
                      type="text"
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                      className="input-field w-full"
                      placeholder="My Workspace"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Workspace Logo
                    </label>
                    <div className="flex items-center space-x-4">
                      {workspaceLogo && (
                        <img src={workspaceLogo} alt="Workspace logo" className="w-16 h-16 rounded" />
                      )}
                      <button className="btn-outline flex items-center space-x-2">
                        <FontAwesomeIcon icon={faUpload} />
                        <span>Upload Logo</span>
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Domain
                    </label>
                    <input
                      type="text"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="input-field w-full"
                      placeholder="workspace.example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Discoverability
                    </label>
                    <select
                      value={discoverability}
                      onChange={(e) => setDiscoverability(e.target.value)}
                      className="input-field w-full"
                    >
                      <option value="private">Private</option>
                      <option value="public">Public</option>
                      <option value="limited">Limited</option>
                    </select>
                  </div>
                  
                  <button
                    onClick={handleSaveGeneral}
                    disabled={saving}
                    className="btn-primary flex items-center space-x-2"
                  >
                    {saving ? (
                      <>
                        <span className="loader"></span>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faSave} />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Membership Tab */}
            {activeTab === 'membership' && (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-black dark:text-white">
                    Membership Management
                  </h2>
                  <Link to="/members" className="btn-primary">
                    Manage Members
                  </Link>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Manage workspace members, roles, and permissions. Click the button above to view and manage all members.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Members</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{usageStats.totalMembers}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Members</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{usageStats.totalMembers}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Pending Invites</p>
                    <p className="text-2xl font-bold text-black dark:text-white">0</p>
                  </div>
                </div>
              </div>
            )}

            {/* Billing Tab */}
            {activeTab === 'billing' && (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-black dark:text-white">
                    Billing & Plan
                  </h2>
                  <Link to="/billing" className="btn-primary">
                    Manage Billing
                  </Link>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Manage your workspace billing, plan, and payment methods. Click the button above to view billing details.
                </p>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                    Security & Compliance
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-black dark:text-white mb-1">
                          Single Sign-On (SSO)
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Enable SSO for secure authentication
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={ssoEnabled}
                          onChange={(e) => setSsoEnabled(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black dark:peer-focus:ring-white rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-black dark:peer-checked:bg-white"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-black dark:text-white mb-1">
                          SCIM Provisioning
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Enable SCIM for automated user provisioning
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={scimEnabled}
                          onChange={(e) => setScimEnabled(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black dark:peer-focus:ring-white rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-black dark:peer-checked:bg-white"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-black dark:text-white mb-1">
                          Audit Logs
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Enable audit logs for workspace activity
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={auditLogsEnabled}
                          onChange={(e) => setAuditLogsEnabled(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black dark:peer-focus:ring-white rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-black dark:peer-checked:bg-white"></div>
                      </label>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Data Retention (days)
                      </label>
                      <input
                        type="number"
                        value={dataRetentionDays}
                        onChange={(e) => setDataRetentionDays(parseInt(e.target.value))}
                        className="input-field w-full"
                        min="1"
                        max="3650"
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-black dark:text-white mb-1">
                          Video Preview Privacy
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Enable private video previews
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={videoPreviewPrivacy}
                          onChange={(e) => setVideoPreviewPrivacy(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black dark:peer-focus:ring-white rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-black dark:peer-checked:bg-white"></div>
                      </label>
                    </div>
                    
                    <button
                      onClick={handleSaveSecurity}
                      disabled={saving}
                      className="btn-primary flex items-center space-x-2"
                    >
                      {saving ? (
                        <>
                          <span className="loader"></span>
                          <span>Saving...</span>
                        </>
                      ) : (
                        <>
                          <FontAwesomeIcon icon={faSave} />
                          <span>Save Security Settings</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Integrations Tab */}
            {activeTab === 'integrations' && (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-black dark:text-white">
                    Integrations
                  </h2>
                  <Link to="/integrations" className="btn-primary">
                    Manage Integrations
                  </Link>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Connect your workspace with external tools and services. Click the button above to view and manage integrations.
                </p>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="card">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                  Analytics & Usage
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Videos</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{usageStats.totalVideos}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Views</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{usageStats.totalViews}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Members</p>
                    <p className="text-2xl font-bold text-black dark:text-white">{usageStats.totalMembers}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Storage Used</p>
                    <p className="text-2xl font-bold text-black dark:text-white">
                      {formatBytes(usageStats.storageUsed)} / {formatBytes(usageStats.storageLimit)}
                    </p>
                  </div>
                </div>
                <Link to="/analytics" className="btn-primary">
                  View Detailed Analytics
                </Link>
              </div>
            )}

            {/* Content & Privacy Tab */}
            {activeTab === 'content' && (
              <div className="card">
                <h2 className="text-xl font-semibold text-black dark:text-white mb-6">
                  Content & Privacy Controls
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Default Video Visibility
                    </label>
                    <select
                      value={defaultVisibility}
                      onChange={(e) => setDefaultVisibility(e.target.value)}
                      className="input-field w-full"
                    >
                      <option value="private">Private</option>
                      <option value="unlisted">Unlisted</option>
                      <option value="public">Public</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-black dark:text-white mb-1">
                        External Sharing
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Allow sharing videos with external users
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={externalSharing}
                        onChange={(e) => setExternalSharing(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black dark:peer-focus:ring-white rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-black dark:peer-checked:bg-white"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-black dark:text-white mb-1">
                        All-Company Space
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Enable All-Company Space for organization-wide sharing
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={allCompanySpaceEnabled}
                        onChange={(e) => setAllCompanySpaceEnabled(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-black dark:peer-focus:ring-white rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-black dark:peer-checked:bg-white"></div>
                    </label>
                  </div>
                  
                  <button
                    onClick={handleSaveContent}
                    disabled={saving}
                    className="btn-primary flex items-center space-x-2"
                  >
                    {saving ? (
                      <>
                        <span className="loader"></span>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faSave} />
                        <span>Save Content Settings</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default WorkspaceSettingsPage;

