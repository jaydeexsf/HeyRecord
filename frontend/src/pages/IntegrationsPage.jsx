import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { generateDummyIntegrations } from '../utils/dummyData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlug, faCheck, faTimes, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const IntegrationsPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [integrations, setIntegrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIntegrations();
  }, []);

  const fetchIntegrations = async () => {
    try {
      // Use dummy data for now
      setIntegrations(generateDummyIntegrations());
    } catch (error) {
      setIntegrations(generateDummyIntegrations());
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (integrationId) => {
    try {
      toast.success(`Connecting to ${integrationId}...`);
      // Simulate connection
      setTimeout(() => {
        setIntegrations(prev => prev.map(integration =>
          integration.id === integrationId
            ? { ...integration, connected: true, connectedAt: new Date().toISOString() }
            : integration
        ));
        toast.success(`${integrationId} connected successfully!`);
      }, 1500);
    } catch (error) {
      toast.error('Failed to connect integration');
    }
  };

  const handleDisconnect = async (integrationId) => {
    if (!window.confirm('Are you sure you want to disconnect this integration?')) {
      return;
    }

    try {
      setIntegrations(prev => prev.map(integration =>
        integration.id === integrationId
          ? { ...integration, connected: false, connectedAt: null }
          : integration
      ));
      toast.success('Integration disconnected');
    } catch (error) {
      toast.error('Failed to disconnect integration');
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
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
                Integrations
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Connect your favorite tools to enhance your workflow
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration) => (
                <div
                  key={integration.id}
                  className={`card ${integration.connected ? 'border-2 border-green-500' : ''}`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{integration.icon}</div>
                    {integration.connected && (
                      <span className="px-3 py-1 text-sm font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 flex items-center space-x-1">
                        <FontAwesomeIcon icon={faCheck} />
                        <span>Connected</span>
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-black dark:text-white mb-2">
                    {integration.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {integration.description}
                  </p>
                  
                  {integration.connected ? (
                    <div className="space-y-3">
                      {integration.connectedAt && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Connected {new Date(integration.connectedAt).toLocaleDateString()}
                        </p>
                      )}
                      <button
                        onClick={() => handleDisconnect(integration.id)}
                        className="btn-outline w-full text-red-500 border-red-500 hover:bg-red-50 dark:hover:bg-red-900 flex items-center justify-center space-x-2"
                      >
                        <FontAwesomeIcon icon={faTimes} />
                        <span>Disconnect</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleConnect(integration.id)}
                      className="btn-primary w-full flex items-center justify-center space-x-2"
                    >
                      <span>Connect</span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 card">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                Request an Integration
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Don't see the integration you need? Let us know and we'll consider adding it.
              </p>
              <button className="btn-outline">
                Request Integration
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default IntegrationsPage;
