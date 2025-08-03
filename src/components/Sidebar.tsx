import './css/Sidebar.css';
import { FiHome, FiUser, FiBriefcase, FiMail, FiSettings } from 'react-icons/fi';

interface SidebarItem {
  icon: JSX.Element;
  text: string;
}

const sidebarData: SidebarItem[] = [
  { icon: <FiHome size={24} />, text: "Home" },
  { icon: <FiUser size={24} />, text: "Profile" },
  { icon: <FiBriefcase size={24} />, text: "Projects" },
  { icon: <FiMail size={24} />, text: "Contact" },
  { icon: <FiSettings size={24} />, text: "Settings" }
];

const Sidebar = (): JSX.Element => {
  return (
    <div className="sidebar bg-gray-800 w-16 flex flex-col justify-between item-center fixed sidebar-height">
      {/* Logo */}
      <div className="flex items-center justify-center py-4">
        <FiHome className="h-8 w-8 text-white" />
      </div>
      {/* Links */}
      <div className="flex flex-col items-center">
        {sidebarData.map((item, index) => (
          <a key={index} href="#" className="text-white p-4 hover:bg-gray-700" title={item.text}>
            {item.icon}
          </a>
        ))}
      </div>
      {/* Footer */}
      <div className="flex items-center justify-center py-4">
        {/* Footer content here */}
      </div>
    </div>
  );
};

export default Sidebar; 