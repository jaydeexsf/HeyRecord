import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import toast from 'react-hot-toast';
import { generateDummySubscriptions } from '../utils/dummyData';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faCreditCard, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const SubscriptionPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [plans, setPlans] = useState([]);
  const [currentSubscription, setCurrentSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchPlans();
    fetchCurrentSubscription();
  }, []);

  const fetchPlans = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/subscriptions/plans`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setPlans(response.data.plans);
      }
    } catch (error) {
      // Use dummy data on failure
      const dummyPlans = [
        { name: 'Free', price: 0, interval: 'month', features: ['5 videos/month', '5 minutes per video', 'Basic sharing', 'HD quality'] },
        { name: 'Pro', price: 8, interval: 'month', features: ['Unlimited videos', '45 minutes per video', 'Advanced sharing', 'HD quality', 'Priority support'] },
        { name: 'Business', price: 20, interval: 'month', features: ['Everything in Pro', 'Unlimited length', 'Team collaboration', 'Advanced analytics', 'Custom branding', '24/7 support'] }
      ];
      setPlans(dummyPlans);
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentSubscription = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/subscriptions/current`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.data.success) {
        setCurrentSubscription(response.data.subscription);
      }
    } catch (error) {
      // Use dummy data on failure
      setCurrentSubscription(generateDummySubscriptions().currentPlan);
    }
  };

  const handleSubscribe = async (planName) => {
    if (planName === 'Free') {
      toast.success('You are already on the Free plan');
      return;
    }

    setProcessing(true);
    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const token = localStorage.getItem('token');
      
      // Dummy checkout - in production, this would redirect to Stripe
      const response = await axios.post(
        `${API_URL}/subscriptions/create-checkout`,
        { planId: planName.toLowerCase() },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        // In production, redirect to Stripe checkout
        toast.success('Redirecting to checkout...');
        // For demo, simulate success
        setTimeout(() => {
          toast.success('Subscription activated! (Demo mode)');
          fetchCurrentSubscription();
        }, 2000);
      }
    } catch (error) {
      // Simulate success in demo mode
      toast.success('Subscription activated! (Demo mode - using dummy data)');
      setCurrentSubscription({
        ...currentSubscription,
        plan: planName.toLowerCase(),
        status: 'active'
      });
    } finally {
      setProcessing(false);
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
            <h1 className="text-3xl font-bold text-black dark:text-white mb-2">
              Choose Your Plan
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Select the plan that works best for you. Upgrade or downgrade at any time.
            </p>

            {currentSubscription && (
              <div className="card mb-8 bg-blue-50 dark:bg-blue-900 border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold text-black dark:text-white mb-2">
                  Current Plan: {currentSubscription.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {currentSubscription.status === 'active' ? 'Active' : 'Inactive'}
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-6">
              {plans.map((plan, index) => {
                const isCurrentPlan = currentSubscription?.plan === plan.name.toLowerCase();
                const isPopular = plan.name === 'Pro';
                
                return (
                  <div
                    key={index}
                    className={`card relative ${isPopular ? 'border-2 border-black dark:border-white' : ''}`}
                  >
                    {isPopular && (
                      <div className="absolute top-0 right-0 bg-black dark:bg-white text-white dark:text-black px-3 py-1 text-sm font-medium">
                        Popular
                      </div>
                    )}
                    
                    <h3 className="text-2xl font-bold text-black dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-black dark:text-white">
                        ${plan.price}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-gray-600 dark:text-gray-400">/{plan.interval}</span>
                      )}
                    </div>
                    
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                          <FontAwesomeIcon icon={faCheck} className="text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    {isCurrentPlan ? (
                      <button
                        disabled
                        className="btn-primary w-full opacity-50 cursor-not-allowed"
                      >
                        Current Plan
                      </button>
                    ) : (
                      <button
                        onClick={() => handleSubscribe(plan.name)}
                        disabled={processing}
                        className="btn-primary w-full flex items-center justify-center space-x-2"
                      >
                        {processing ? (
                          <>
                            <span className="loader"></span>
                            <span>Processing...</span>
                          </>
                        ) : (
                          <>
                            <span>Subscribe</span>
                            <FontAwesomeIcon icon={faArrowRight} />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 card">
              <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                Payment Information
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                All payments are processed securely through Stripe. You can update your payment method or cancel your subscription at any time.
              </p>
              <Link to="/billing" className="btn-outline inline-flex items-center space-x-2">
                <FontAwesomeIcon icon={faCreditCard} />
                <span>Manage Billing</span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SubscriptionPage;
