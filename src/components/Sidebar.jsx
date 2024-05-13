import './css/Sidebar.css';
import { FiHome, FiUser, FiBriefcase, FiMail, FiSettings } from 'react-icons/fi';

const Sidebar = () => {
  return (
    <div className="sidebar bg-gray-800 w-16 flex flex-col justify-between item-center fixed sidebar-height">
      {/* Logo */}
      <div className="flex items-center justify-center py-4">
        <FiHome className="h-8 w-8 text-white" />
      </div>
      {/* Links */}
      <div className="flex flex-col items-center">
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiHome size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiUser size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiBriefcase size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiMail size={24} />
        </a>
        <a href="#" className="text-white p-4 hover:bg-gray-700">
          <FiSettings size={24} />
        </a>
      </div>
      {/* Footer */}
      <div className="flex items-center justify-center py-4">
        {/* Footer content here */}
      </div>
    </div>
  );
};

export default Sidebar;
