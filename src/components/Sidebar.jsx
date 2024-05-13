
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaCog, FaRegBuilding } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div className="flex flex-col items-center justify-between h-full p-4 bg-gray-800 text-white">
      <div>
        <div className="mb-10">
          <FaRegBuilding size={50} />
        </div>
        <nav>
          <ul>
            <li className="mb-6 hover:text-gray-300">
              <FaHome size={24} className="inline-block mr-2" />
              Home
            </li>
            <li className="mb-6 hover:text-gray-300">
              <FaUser size={24} className="inline-block mr-2" />
              Profile
            </li>
            <li className="mb-6 hover:text-gray-300">
              <FaProjectDiagram size={24} className="inline-block mr-2" />
              Projects
            </li>
            <li className="mb-6 hover:text-gray-300">
              <FaEnvelope size={24} className="inline-block mr-2" />
              Contact
            </li>
            <li className="mb-6 hover:text-gray-300">
              <FaCog size={24} className="inline-block mr-2" />
              Settings
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;