import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome,
  faVideo, 
  faFolder,
  faUsers,
  faBell,
  faChartBar,
  faPlug,
  faCreditCard,
  faCog,
  faQuestionCircle,
  faUser
} from '@fortawesome/free-solid-svg-icons';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: faHome, label: 'Home', path: '/home' },
    { icon: faVideo, label: 'Library', path: '/library' },
    { icon: faFolder, label: 'Spaces', path: '/spaces' },
    { icon: faBell, label: 'Notifications', path: '/notifications' },
    { icon: faChartBar, label: 'Analytics', path: '/analytics' },
    { icon: faUsers, label: 'Workspace', path: '/workspace' },
    { icon: faPlug, label: 'Integrations', path: '/integrations' },
    { icon: faCreditCard, label: 'Billing', path: '/billing' },
    { icon: faUser, label: 'Profile', path: '/profile' },
    { icon: faCog, label: 'Settings', path: '/settings' },
    { icon: faQuestionCircle, label: 'Help', path: '/help' }
  ];

  return (
    <aside className="w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-black h-full">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-black dark:text-white mb-4">
          Dashboard
        </h2>
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 transition-colors ${
                  isActive
                    ? 'bg-black dark:bg-white text-white dark:text-black'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900'
                }`}
              >
                <FontAwesomeIcon icon={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
