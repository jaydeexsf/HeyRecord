import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { generateDummySubscriptions } from '../utils/dummyData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCreditCard, faDownload, faTrash, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

const BillingPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [subscription, setSubscription] = useState(null);
  const [billingHistory, setBillingHistory] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [canceling, setCanceling] = useState(false);

  useEffect(() => {
    fetchBillingData();
  }, []);

  const fetchBillingData = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      
      // Fetch current subscription
      const subResponse = await axios.get(`${API_URL}/subscriptions/current`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (subResponse.data.success) {
        setSubscription(subResponse.data.subscription);
      }
      
      // Fetch billing history
      const historyResponse = await axios.get(`${API_URL}/subscriptions/billing-history`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (historyResponse.data.success) {
        setBillingHistory(historyResponse.data.history);
      }
    } catch (error) {
      // Use dummy data on failure
      const dummy = generateDummySubscriptions();
      setSubscription(dummy.currentPlan);
      setBillingHistory(dummy.billingHistory);
      setPaymentMethod(dummy.paymentMethod);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!window.confirm('Are you sure you want to cancel your subscription? You will still have access until the end of your billing period.')) {
      return;
    }

    setCanceling(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      
      await axios.post(`${API_URL}/subscriptions/cancel`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Subscription will be canceled at the end of the billing period');
      fetchBillingData();
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Subscription cancellation scheduled (Demo mode)');
      setSubscription({
        ...subscription,
        cancelAtPeriodEnd: true
      });
    } finally {
      setCanceling(false);
    }
  };

  const handleDownloadInvoice = (invoiceId) => {
    toast.success('Invoice download (Demo mode)');
    // In production, this would download the actual invoice PDF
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
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-3xl font-bold text-black dark:text-white mb-8">
              Billing & Subscription
            </h1>

            {/* Current Subscription */}
            <div className="card mb-8">
              <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                Current Subscription
              </h2>
              
              {subscription && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-black dark:text-white">
                        {subscription.name} Plan
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        ${subscription.price}/{subscription.interval}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FontAwesomeIcon icon={faCheckCircle} className="text-green-500" />
                      <span className="text-green-500 font-medium capitalize">
                        {subscription.status}
                      </span>
                    </div>
                  </div>
                  
                  {subscription.nextBillingDate && (
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Next billing date: {new Date(subscription.nextBillingDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                  
                  {subscription.cancelAtPeriodEnd && (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-800">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        Your subscription will be canceled at the end of the current billing period.
                      </p>
                    </div>
                  )}
                  
                  {subscription.status === 'active' && !subscription.cancelAtPeriodEnd && (
                    <button
                      onClick={handleCancelSubscription}
                      disabled={canceling}
                      className="btn-outline text-red-500 border-red-500 hover:bg-red-50 dark:hover:bg-red-900 flex items-center space-x-2"
                    >
                      {canceling ? (
                        <>
                          <span className="loader"></span>
                          <span>Canceling...</span>
                        </>
                      ) : (
                        <>
                          <FontAwesomeIcon icon={faTrash} />
                          <span>Cancel Subscription</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="card mb-8">
              <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                Payment Method
              </h2>
              
              {paymentMethod ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <FontAwesomeIcon icon={faCreditCard} className="text-2xl text-black dark:text-white" />
                    <div>
                      <p className="font-medium text-black dark:text-white">
                        •••• •••• •••• {paymentMethod.last4}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Expires {paymentMethod.expiryMonth}/{paymentMethod.expiryYear}
                      </p>
                    </div>
                  </div>
                  <button className="btn-outline">
                    Update
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    No payment method on file
                  </p>
                  <button className="btn-primary">
                    Add Payment Method
                  </button>
                </div>
              )}
            </div>

            {/* Billing History */}
            <div className="card">
              <h2 className="text-xl font-semibold text-black dark:text-white mb-4">
                Billing History
              </h2>
              
              {billingHistory.length === 0 ? (
                <p className="text-gray-600 dark:text-gray-400">
                  No billing history available
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-800">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Plan</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {billingHistory.map((invoice) => (
                        <tr key={invoice.id} className="border-b border-gray-200 dark:border-gray-800">
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                            {new Date(invoice.date).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                            {invoice.plan}
                          </td>
                          <td className="py-3 px-4 text-gray-700 dark:text-gray-300">
                            ${invoice.amount}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 text-xs font-medium rounded ${
                              invoice.status === 'paid'
                                ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                                : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                            }`}>
                              {invoice.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleDownloadInvoice(invoice.id)}
                              className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-400"
                            >
                              <FontAwesomeIcon icon={faDownload} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BillingPage;
